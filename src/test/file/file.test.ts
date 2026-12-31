import { randomUUID } from "node:crypto";
import { expect, test, describe, beforeAll } from "vitest";
import coordinator from "../coordinator";

let cookie: string;
let userId: string;

beforeAll(async () => {
  await coordinator.dropAndCreateSchema();

  const loggedUser = await coordinator.createLoggedUser();
  cookie = loggedUser.cookie;
  userId = loggedUser.user.id;
});

describe("File", () => {
  test("is created, listed and deleted", async () => {
    const createResponse = await coordinator.sendRequest("/createFile", {
      method: "POST",
      cookie,
      body: { name: "Treino A" },
    });
    const file = await createResponse.json();

    expect(createResponse.status).toBe(200);
    expect(file.name).toBe("Treino A");
    expect(file.userReference.password).toBeUndefined();

    const listResponse = await coordinator.sendRequest("/listFile", { cookie });
    const files = await listResponse.json();

    expect(files).toHaveLength(1);
    expect(files[0]).toMatchObject({ id: file.id, user_reference: userId });

    const deleteResponse = await coordinator.sendRequest(
      `/deleteFile/${file.id}`,
      { method: "DELETE", cookie },
    );

    expect(await deleteResponse.json()).toEqual({ deletedID: file.id });
  });

  test("cannot be deleted when it does not exist", async () => {
    const response = await coordinator.sendRequest(
      `/deleteFile/${randomUUID()}`,
      { method: "DELETE", cookie },
    );

    expect(response.status).toBe(400);
    expect((await response.json()).error).toBe("A ficha não existe");
  });
});
