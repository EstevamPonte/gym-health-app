import { expect, test, describe, beforeAll } from "vitest";
import coordinator from "../coordinator";

const INVALID_CODE_MESSAGE = "Não existe um usuário com esse código";

let cookie: string;
let userId: string;
let codeNumber: number;

beforeAll(async () => {
  await coordinator.dropAndCreateSchema();

  const loggedUser = await coordinator.createLoggedUser();
  cookie = loggedUser.cookie;
  userId = loggedUser.user.id;

  const response = await coordinator.sendRequest("/createCode", { cookie });
  const user = await response.json();
  codeNumber = user.codeReference.codeNumber;
});

describe("Login with code", () => {
  test("accepts the code of the user", async () => {
    const response = await coordinator.sendRequest("/loginWithCode", {
      method: "POST",
      body: { code: codeNumber },
    });
    const user = await response.json();

    expect(response.status).toBe(200);
    expect(user.id).toBe(userId);
    expect(user.code).toBe(true);
    expect(user.token).toBeDefined();
    expect(user.password).toBeUndefined();
  });

  test.each([
    ["an unknown code", { code: 1 }],
    ["no code", {}],
  ])("rejects %s", async (_description, body) => {
    const response = await coordinator.sendRequest("/loginWithCode", {
      method: "POST",
      body,
    });

    expect(response.status).toBe(400);
    expect((await response.json()).error).toBe(INVALID_CODE_MESSAGE);
  });

  test("replaces the previous code when a new one is created", async () => {
    const response = await coordinator.sendRequest("/createCode", { cookie });
    const user = await response.json();

    expect(user.codeReference.codeNumber).not.toBe(codeNumber);
  });
});
