import { describe, expect, it } from "vitest";
import {
  Project,
  UploadSession,
  Video,
  Workspace,
} from "@subscript/shared/models";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";
import { reserveForJob, releaseReservation } from "../src/services/ledger.js";

setupTestDb();

describe("project creation from completed uploads", () => {
  it("reuses the upload's project and video after a token-reservation failure", async () => {
    const agent = client();
    const registration = await registerUser(agent, { email: "upload-retry@example.com" });
    const workspace = await Workspace.findOne({ ownerId: registration.user.id });
    const blockerJobId = "00000000-0000-4000-8000-000000000101";
    await reserveForJob({
      workspaceId: workspace._id,
      jobId: blockerJobId,
      seconds: 1200,
    });

    const sessionResponse = await csrf(agent.post("/api/uploads/session")).send({
      filename: "retry.mp4",
      mime: "video/mp4",
      sizeBytes: 1024,
    });
    expect(sessionResponse.status).toBe(201);
    const uploadId = String(sessionResponse.body.uploadId);
    const storageKey = `uploads/${workspace._id}/${uploadId}.mp4`;
    await UploadSession.updateOne(
      { _id: uploadId },
      {
        $set: {
          status: "complete",
          storageKey,
          durationMs: 300000,
          width: 1280,
          height: 720,
          completedAt: new Date(),
        },
      }
    );

    const projectInput = {
      title: "Retry upload",
      uploadId,
      language: "hinglish",
      script: "roman",
      templateId: "editorial",
    };
    const firstAttempt = await csrf(agent.post("/api/projects")).send(projectInput);
    expect(firstAttempt.status).toBe(402);
    expect(firstAttempt.body.error.code).toBe("TOKENS_INSUFFICIENT");

    const originalProject = await Project.findOne({ uploadId }).lean();
    expect(originalProject).toBeTruthy();
    expect(await Video.countDocuments({ uploadId })).toBe(1);

    const duplicateProject = await Project.create({
      workspaceId: workspace._id,
      title: "Orphaned retry project",
      uploadId,
    });
    await UploadSession.updateOne(
      { _id: uploadId },
      { $set: { projectId: duplicateProject._id } }
    );

    const secondAttempt = await csrf(agent.post("/api/projects")).send(projectInput);
    expect(secondAttempt.status).toBe(402);
    expect(secondAttempt.body.error.code).toBe("TOKENS_INSUFFICIENT");
    expect(await Video.countDocuments({ uploadId })).toBe(1);
    expect(await Project.countDocuments({ uploadId })).toBe(2);
    const repairedSession = await UploadSession.findById(uploadId).lean();
    expect(String(repairedSession.projectId)).toBe(String(originalProject._id));

    await releaseReservation(blockerJobId, { reason: "Restore test balance" });
    const successfulRetry = await csrf(agent.post("/api/projects")).send(projectInput);
    expect(successfulRetry.status).toBe(201);
    expect(String(successfulRetry.body.project.id)).toBe(String(originalProject._id));
    expect(await Video.countDocuments({ uploadId })).toBe(1);
    expect(await Project.countDocuments({ uploadId })).toBe(2);
  });
});
