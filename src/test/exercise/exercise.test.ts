import { randomUUID } from "node:crypto";
import { expect, test, describe, beforeAll } from "vitest";
import coordinator from "../coordinator";

const EXERCISE = {
  name: "Supino",
  repetition: "3x10",
  weight: 40.5,
  rest: "60s",
  comments: "Descer devagar",
};

let cookie: string;
let fileId: string;

async function listExercises() {
  const response = await coordinator.sendRequest(`/listExercise/${fileId}`, {
    cookie,
  });

  return response.json();
}

beforeAll(async () => {
  await coordinator.dropAndCreateSchema();
  ({ cookie } = await coordinator.createLoggedUser());

  const response = await coordinator.sendRequest("/createFile", {
    method: "POST",
    cookie,
    body: { name: "Treino A" },
  });
  fileId = (await response.json()).id;
});

describe("Exercise", () => {
  test("is created, updated and deleted", async () => {
    const createResponse = await coordinator.sendRequest("/createExercise", {
      method: "POST",
      cookie,
      body: { ...EXERCISE, fileId },
    });
    const { id } = await createResponse.json();

    expect(createResponse.status).toBe(200);
    expect(await listExercises()).toMatchObject([
      { ...EXERCISE, id, file_reference: fileId },
    ]);

    await coordinator.sendRequest("/updateExercise", {
      method: "PUT",
      cookie,
      body: { ...EXERCISE, id, file_reference: fileId, weight: 50 },
    });

    expect(await listExercises()).toMatchObject([{ id, weight: 50 }]);

    const deleteResponse = await coordinator.sendRequest(
      `/deleteExercise/${id}`,
      { method: "DELETE", cookie },
    );

    expect(await deleteResponse.json()).toEqual({ deletedID: id });
    expect(await listExercises()).toEqual([]);
  });

  test("cannot be created in a file that does not exist", async () => {
    const response = await coordinator.sendRequest("/createExercise", {
      method: "POST",
      cookie,
      body: { ...EXERCISE, fileId: randomUUID() },
    });

    expect(response.status).toBe(400);
    expect((await response.json()).error).toBe("A ficha não existe");
  });

  test("cannot be deleted when it does not exist", async () => {
    const response = await coordinator.sendRequest(
      `/deleteExercise/${randomUUID()}`,
      { method: "DELETE", cookie },
    );

    expect(response.status).toBe(400);
    expect((await response.json()).error).toBe("O exercicio não existe");
  });
});
