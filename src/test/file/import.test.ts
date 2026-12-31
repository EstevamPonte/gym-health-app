import { expect, test, describe, beforeEach } from "vitest";
import coordinator from "../coordinator";

const BENCH_PRESS = {
  name: "Supino",
  repetition: "3x10",
  weight: 40.5,
  rest: "60s",
  comments: "",
};
const SQUAT = { ...BENCH_PRESS, name: "Agachamento", weight: 80 };
const DEADLIFT = { ...BENCH_PRESS, name: "Levantamento terra", weight: 100 };

let cookie: string;
let userId: string;

function importFiles(body: unknown, sessionCookie = cookie) {
  return coordinator.sendRequest("/importFiles", {
    method: "POST",
    cookie: sessionCookie,
    body,
  });
}

async function getJson(path: string) {
  const response = await coordinator.sendRequest(path, { cookie });

  return response.json();
}

function fileWithExercise(exercise: unknown) {
  return { files: [{ name: "Treino A", exercises: [exercise] }] };
}

beforeEach(async () => {
  await coordinator.dropAndCreateSchema();

  const loggedUser = await coordinator.createLoggedUser();
  cookie = loggedUser.cookie;
  userId = loggedUser.user.id;
});

describe("Import files", () => {
  test("saves the files and keeps the order of the exercises", async () => {
    const exercises = [SQUAT, BENCH_PRESS, DEADLIFT];
    const response = await importFiles({
      files: [
        { name: "Treino A", exercises },
        { name: "Treino B", exercises: [] },
      ],
    });
    const [fileA, fileB] = await response.json();

    expect(response.status).toBe(200);
    expect(fileA).toMatchObject({ name: "Treino A", exercises });
    expect(fileB).toMatchObject({ name: "Treino B", exercises: [] });

    const savedFiles = await getJson("/listFile");

    expect(savedFiles).toHaveLength(2);
    expect(savedFiles).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: fileA.id, user_reference: userId }),
        expect.objectContaining({ id: fileB.id, user_reference: userId }),
      ]),
    );
    expect(await getJson(`/listExercise/${fileA.id}`)).toMatchObject(exercises);
    expect(await getJson(`/listExercise/${fileB.id}`)).toEqual([]);
  });

  test("rejects a request without a session", async () => {
    const response = await importFiles(fileWithExercise(SQUAT), "");

    expect(response.status).toBe(401);
  });

  test.each([
    ["no files", {}, "files"],
    ["an empty list of files", { files: [] }, "files"],
    ["a file without exercises", { files: [{ name: "A" }] }, "files[0].exercises"],
    [
      "a missing field",
      fileWithExercise({ ...SQUAT, rest: undefined }),
      "files[0].exercises[0].rest",
    ],
    [
      "a wrong type",
      fileWithExercise({ ...SQUAT, weight: "80" }),
      "files[0].exercises[0].weight",
    ],
    [
      "a null field",
      fileWithExercise({ ...SQUAT, comments: null }),
      "files[0].exercises[0].comments",
    ],
    [
      "an unknown field",
      fileWithExercise({ ...SQUAT, id: "1" }),
      "files[0].exercises[0]",
    ],
  ])("rejects %s", async (_description, body, invalidPath) => {
    const response = await importFiles(body);
    const { error } = await response.json();

    expect(response.status).toBe(400);
    expect(error).toContain(`${invalidPath}: `);
    expect(await getJson("/listFile")).toEqual([]);
  });

  test("saves nothing when the database rejects one exercise", async () => {
    // O Postgres não aceita o caractere nulo em textos.
    const rejectedExercise = { ...SQUAT, name: "\u0000" };
    const response = await importFiles({
      files: [
        { name: "Treino A", exercises: [SQUAT] },
        { name: "Treino B", exercises: [rejectedExercise] },
      ],
    });

    expect(response.status).toBe(400);
    expect(await getJson("/listFile")).toEqual([]);
  });
});
