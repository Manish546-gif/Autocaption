import { describe, expect, it } from "vitest";
import { UploadSession, Workspace } from "@subscript/shared/models";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";

setupTestDb();

describe("upload completion", () => {
  it("reports a pending upload as still finalising instead of pretending it is ready", async () => {
    const agent = client();
    const registration = await registerUser(agent, { email: "complete@example.com" });
    const workspace = await Workspace.findOne({ ownerId: registration.user.id });
    expect(workspace).toBeTruthy();

    const sessionResponse = await csrf(agent.post("/api/uploads/session")).send({
      filename: "pending.mp4",
      mime: "video/mp4",
      sizeBytes: 1024,
    });
    expect(sessionResponse.status).toBe(201);
    const uploadId = String(sessionResponse.body.uploadId);

    // The transfer never happened, so the session stays "pending". The API must
    // say so instead of answering 200 with a half-finished upload.
    const response = await csrf(agent.post(`/api/uploads/${uploadId}/complete`));
    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe("UPLOAD_FINALIZING");
    expect(response.body.error.message).toMatch(/still being processed/i);

    // The rejection must not escape the request: the API is still serving.
    const health = await agent.get("/api/health");
    expect(health.status).toBe(200);
    expect(health.body.ok).toBe(true);

    const session = await UploadSession.findById(uploadId).lean();
    expect(session.status).toBe("pending");
  });

  it("accepts a completed upload", async () => {
    const agent = client();
    const registration = await registerUser(agent, { email: "complete-ready@example.com" });
    const workspace = await Workspace.findOne({ ownerId: registration.user.id });

    const sessionResponse = await csrf(agent.post("/api/uploads/session")).send({
      filename: "ready.mp4",
      mime: "video/mp4",
      sizeBytes: 2048,
    });
    const uploadId = String(sessionResponse.body.uploadId);
    await UploadSession.updateOne(
      { _id: uploadId },
      {
        $set: {
          status: "complete",
          storageKey: `uploads/${workspace._id}/${uploadId}.mp4`,
          durationMs: 330_000,
          width: 1920,
          height: 1080,
          completedAt: new Date(),
        },
      }
    );

    const response = await csrf(agent.post(`/api/uploads/${uploadId}/complete`));
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("complete");
    // A long video is not rejected — its real duration is reported.
    expect(response.body.durationMs).toBe(330_000);
  });
});
