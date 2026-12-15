import { describe, expect, it } from "vitest";
import { Project, Transcript } from "@subscript/shared/models";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";

setupTestDb();

describe("atomic editor save", () => {
  it("saves captions, style and project editor data under one optimistic version", async () => {
    const agent = client();
    await registerUser(agent, { email: "editor-save@example.com" });
    const created = await csrf(agent.post("/api/projects")).send({
      title: "Editor save",
      language: "hinglish",
      script: "roman",
      templateId: "editorial",
    });
    expect(created.status).toBe(201);
    const projectId = created.body.project.id;
    const detail = await agent.get(`/api/projects/${projectId}`);

    const payload = {
      captions: [{
        id: "caption-1",
        startMs: 0,
        endMs: 1000,
        lineOverrides: { "0": { fontSize: 64 } },
        words: [{
          id: "word-1",
          text: "Atomic",
          startMs: 0,
          endMs: 800,
          chunkWordsPerLine: 3,
          layoutId: "center",
        }],
      }],
      style: { ...detail.body.style, fontSize: 62 },
      overlays: [{
        id: "overlay-1",
        type: "text",
        text: "Title",
        startMs: 200,
        endMs: 900,
        x: 50,
        y: 25,
        scale: 1,
        rotation: 0,
        transition: "fade",
        colorMap: {},
        volume: 1,
        style: {},
        license: "",
        emoji: "",
      }],
      layoutRanges: [{ id: "range-1", startMs: 0, endMs: 1000, layoutId: "center" }],
      version: 0,
    };
    const saved = await csrf(agent.put(`/api/projects/${projectId}/editor`)).send(payload);
    expect(saved.status).toBe(200);
    expect(saved.body.version).toBe(1);

    const storedProject = await Project.findById(projectId).lean();
    const storedTranscript = await Transcript.findOne({ projectId }).lean();
    expect(storedProject.editorVersion).toBe(1);
    expect(storedProject.style.fontSize).toBe(62);
    expect(storedProject.overlays).toHaveLength(1);
    expect(storedProject.layoutRanges).toHaveLength(1);
    expect(storedTranscript.captions[0].lineOverrides["0"].fontSize).toBe(64);
    expect(storedTranscript.captions[0].words[0].chunkWordsPerLine).toBe(3);

    const stale = await csrf(agent.put(`/api/projects/${projectId}/editor`)).send({
      ...payload,
      style: { ...payload.style, fontSize: 70 },
    });
    expect(stale.status).toBe(409);
    expect(stale.body.error.code).toBe("EDITOR_CONFLICT");
    const unchangedProject = await Project.findById(projectId).lean();
    expect(unchangedProject.style.fontSize).toBe(62);
    expect(unchangedProject.editorVersion).toBe(1);
  });
});
