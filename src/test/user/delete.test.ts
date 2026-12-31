import { expect, test, describe, beforeAll } from "vitest";
import coordinator from "../coordinator";

const HOMONYMOUS_USER = {
  name: "estevam",
  password: "654321",
  email: "homonimo@example.com",
};

let cookie: string;

beforeAll(async () => {
  await coordinator.dropAndCreateSchema();
  ({ cookie } = await coordinator.createLoggedUser());
  await coordinator.sendRequest("/user", {
    method: "POST",
    body: HOMONYMOUS_USER,
  });
});

describe("User DELETE", () => {
  test("deletes the user and their session", async () => {
    const deleteResponse = await coordinator.sendRequest(
      "/deleteuser?username=estevam&password=123456",
      { method: "DELETE", cookie },
    );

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
