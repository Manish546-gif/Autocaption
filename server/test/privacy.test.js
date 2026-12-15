import { describe, it, expect } from "vitest";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";

setupTestDb();

async function createProject(agent, name = "Private reel") {
  const response = await csrf(agent.post("/api/projects")).send({
    title: name,
    language: "hinglish",
    script: "roman",
    templateId: "editorial",
  });
  expect(response.status).toBe(201);
  return response.body.project;
}

describe("tenant isolation", () => {
  it("never lets one editor read or mutate another editor's project", async () => {
    const alice = client();
    const bob = client();
    await registerUser(alice, { email: "alice@example.com", name: "Alice" });
    await registerUser(bob, { email: "bob@example.com", name: "Bob" });
    const project = await createProject(alice);

    const list = await bob.get("/api/projects");
    expect(list.status).toBe(200);
    expect(list.body.items).toHaveLength(0);

    const read = await bob.get(`/api/projects/${project.id}`);
    expect(read.status).toBe(404);

    const patch = await csrf(bob.patch(`/api/projects/${project.id}`)).send({ title: "Hacked" });
    expect(patch.status).toBe(404);

    const transcript = await csrf(bob.put(`/api/projects/${project.id}/transcript`)).send({
      captions: [
        {
          id: "c1",
          startMs: 0,
          endMs: 1000,
          words: [{ id: "w1", text: "stolen", startMs: 0, endMs: 1000 }],
        },
      ],
    });
    expect(transcript.status).toBe(404);

    const share = await csrf(bob.post(`/api/projects/${project.id}/share`)).send({ expiresInDays: 7 });
    expect(share.status).toBe(404);

    const remove = await csrf(bob.delete(`/api/projects/${project.id}`));
    expect(remove.status).toBe(404);

    const ownerRead = await alice.get(`/api/projects/${project.id}`);
    expect(ownerRead.status).toBe(200);
    expect(ownerRead.body.project.title).toBe("Private reel");
  });

  it("scopes upload sessions to the signed-in uploader", async () => {
    const alice = client();
    const bob = client();
    await registerUser(alice, { email: "upload-a@example.com" });
    await registerUser(bob, { email: "upload-b@example.com" });
    const session = await csrf(alice.post("/api/uploads/session")).send({
      filename: "reel.mp4",
      mime: "video/mp4",
      sizeBytes: 1024,
    });
    expect(session.status).toBe(201);

    const read = await bob.get(`/api/uploads/${session.body.uploadId}`);
    expect(read.status).toBe(404);

    const complete = await csrf(bob.post(`/api/uploads/${session.body.uploadId}/complete`)).send({});
    expect(complete.status).toBe(404);
  });

  it("scopes clients and brand styles by workspace", async () => {
    const alice = client();
    const bob = client();
    await registerUser(alice, { email: "client-a@example.com" });
    await registerUser(bob, { email: "client-b@example.com" });
    const created = await csrf(alice.post("/api/clients")).send({ name: "Agency A" });
    expect(created.status).toBe(201);

    const read = await bob.get(`/api/clients/${created.body.client.id}`);
    expect(read.status).toBe(404);

    const list = await bob.get("/api/clients");
    expect(list.body.items).toHaveLength(0);

    const style = await csrf(bob.post("/api/styles")).send({
      name: "Stolen style",
      clientId: created.body.client.id,
      templateId: "editorial",
    });
    expect(style.status).toBe(404);
  });

  it("keeps token balances per workspace", async () => {
    const alice = client();
    const bob = client();
    await registerUser(alice, { email: "tokens-a@example.com" });
    await registerUser(bob, { email: "tokens-b@example.com" });
    const aliceTokens = await alice.get("/api/tokens");
    const bobTokens = await bob.get("/api/tokens");
    expect(aliceTokens.body.balanceSeconds).toBe(1200);
    expect(bobTokens.body.balanceSeconds).toBe(1200);
    expect(aliceTokens.body.workspaceId).toBeUndefined();
  });
});
