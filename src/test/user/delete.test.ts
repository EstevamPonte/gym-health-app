import { expect, test, describe, beforeAll } from "vitest";
import coordinator from "../coordinator";

const HOMONYMOUS_USER = {
  name: "estevam",
  password: "654321",
  email: "homonimo@example.com",
};

let cookie: string;

function deleteLoggedUser(body: { password?: string }) {
  return coordinator.sendRequest("/deleteuser", {
    method: "DELETE",
    cookie,
    body,
  });
}

beforeAll(async () => {
  await coordinator.dropAndCreateSchema();

  // Criado primeiro para garantir que a busca não é feita pelo nome.
  await coordinator.sendRequest("/user", {
    method: "POST",
    body: HOMONYMOUS_USER,
  });
  ({ cookie } = await coordinator.createLoggedUser());
});

describe("User DELETE", () => {
  test.each([
    ["no password", {}, "Senha precisa ser informada"],
    [
      "the password of another user",
      { password: HOMONYMOUS_USER.password },
      "Senha está incorreto",
    ],
  ])("rejects %s", async (_description, body, expectedError) => {
    const response = await deleteLoggedUser(body);

    expect(response.status).toBe(400);
    expect((await response.json()).error).toBe(expectedError);
  });

  test("deletes the logged user and their session", async () => {
    const deleteResponse = await deleteLoggedUser({ password: "123456" });

    expect(deleteResponse.status).toBe(200);

    const protectedResponse = await coordinator.sendRequest("/listFile", {
      cookie,
    });

    expect(protectedResponse.status).toBe(401);
  });

  test("keeps other users with the same name", async () => {
    const { email, password } = HOMONYMOUS_USER;
    const response = await coordinator.sendRequest("/login", {
      method: "POST",
      body: { email, password },
    });

    expect(response.status).toBe(200);
  });
});
