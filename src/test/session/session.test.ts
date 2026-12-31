import { expect, test, describe, beforeAll } from "vitest";
import coordinator from "../coordinator";

let cookie: string;

beforeAll(async () => {
  await coordinator.dropAndCreateSchema();
  ({ cookie } = await coordinator.createLoggedUser());
});

describe("Protected routes", () => {
  test("accept a valid session", async () => {
    const response = await coordinator.sendRequest("/listFile", { cookie });

    expect(response.status).toBe(200);
  });

  test.each([
    ["no cookie", undefined],
    ["a cookie that is not the session", "theme=dark"],
    ["an unknown session", "session_id=unknown"],
  ])("reject a request with %s", async (_description, invalidCookie) => {
    const response = await coordinator.sendRequest("/listFile", {
      cookie: invalidCookie,
    });

    expect(response.status).toBe(401);
  });
});

describe("Logout", () => {
  test("clears the session cookie", async () => {
    const response = await coordinator.sendRequest("/logout", {
      method: "DELETE",
      cookie,
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: "Deslogou" });
    expect(response.headers.get("set-cookie")).toContain("session_id=invalid");
  });
});
