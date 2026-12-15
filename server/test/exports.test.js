import { describe, it, expect } from "vitest";
import { getEffectPreset } from "@subscript/shared/effects/presets";
import { Transcript } from "@subscript/shared/models";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";

setupTestDb();

async function createProject(agent) {
  const response = await csrf(agent.post("/api/projects")).send({
    title: "Effect export test",
    language: "hinglish",
    script: "roman",
    templateId: "editorial",
  });
  expect(response.status).toBe(201);
  return response.body.project;
}

async function createOneWordTranscript(projectId, workspaceId, styleOverride) {
  return Transcript.create({
    projectId,
    workspaceId,
    captions: [{
      id: "caption-1",
      startMs: 0,
      endMs: 1000,
      words: [{
        id: "word-1",
        text: "Hello",
        startMs: 0,
        endMs: 900,
        ...(styleOverride ? { styleOverride } : {}),
      }],
    }],
  });
}

describe("effect export format constraints", () => {
  it("rejects transparent overlays when the project recipe needs its source video", async () => {
    const agent = client();
    await registerUser(agent, { email: "overlay-project@example.com" });
    const project = await createProject(agent);
    const detail = await agent.get(`/api/projects/${project.id}`);
    const preset = getEffectPreset("slam");
    const styleUpdate = await csrf(agent.patch(`/api/projects/${project.id}/style`)).send({
      ...detail.body.style,
      presetId: preset.id,
      effectLayers: preset.layers,
    });
    expect(styleUpdate.status).toBe(200);
    await createOneWordTranscript(project.id, detail.body.workspace.id);

    const response = await csrf(agent.post(`/api/projects/${project.id}/exports`)).send({
      format: "overlay",
      resolution: "720p",
      quality: "draft",
    });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("OVERLAY_UNSUPPORTED");
  });

  it("rejects a video-dependent preset applied to an individual word", async () => {
    const agent = client();
    await registerUser(agent, { email: "overlay-word@example.com" });
    const project = await createProject(agent);
    const detail = await agent.get(`/api/projects/${project.id}`);
    const preset = getEffectPreset("fire-trail");
    await createOneWordTranscript(project.id, detail.body.workspace.id, {
      presetId: preset.id,
      effectLayers: preset.layers,
    });

    const response = await csrf(agent.post(`/api/projects/${project.id}/exports`)).send({
      format: "overlay",
      resolution: "720p",
      quality: "draft",
    });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("OVERLAY_UNSUPPORTED");
  });
});
