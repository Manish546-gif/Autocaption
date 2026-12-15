import { ExportRecord, Project, Transcript, Video } from "@subscript/shared/models";
import { config } from "../config.js";
import { storage } from "./storage.js";

export function localRenderUrl(signedPath, port) {
  return new URL(signedPath, `http://127.0.0.1:${port}`).href;
}

/**
 * Worker-side equivalent of the server's export input assembly. Reading the
 * database directly keeps the worker independent of the API process.
 */
export async function buildExportInput(exportId) {
  const record = await ExportRecord.findById(exportId).lean();
  if (!record) throw Object.assign(new Error("Export record not found"), { code: "EXPORT_NOT_FOUND" });
  const [project, transcript, video] = await Promise.all([
    Project.findById(record.projectId).lean(),
    Transcript.findOne({ projectId: record.projectId }).lean(),
    Video.findOne({ projectId: record.projectId, deletedAt: null, status: { $ne: "deleted" } })
      .sort({ createdAt: -1 })
      .lean(),
  ]);
  if (!project) throw Object.assign(new Error("Project not found"), { code: "PROJECT_NOT_FOUND" });
  if (!transcript || !transcript.captions?.length) {
    throw Object.assign(new Error("Transcript is missing or empty"), { code: "TRANSCRIPT_REQUIRED" });
  }
  if (!video) {
    throw Object.assign(new Error("The source video has been deleted by retention"), { code: "VIDEO_MISSING" });
  }
  const videoSource = storage.provider === "local"
    ? localRenderUrl(await storage.signedUrl(video.storageKey, 6 * 60 * 60), config.port)
    : await storage.renderSource(video.storageKey);
  return {
    record,
    project,
    video,
    render: {
      exportId: record._id || record.id,
      projectId: project._id || project.id,
      workspaceId: record.workspaceId,
      format: record.format,
      resolution: record.resolution,
      quality: record.quality,
      fps: record.fps || 30,
      captions: transcript.captions,
      style: project.style,
      overlays: project.overlays || [],
      layoutRanges: project.layoutRanges || [],
      videoSource,
      durationMs: video.durationMs || project.durationMs || 0,
      overlayMode: record.format === "overlay",
    },
  };
}
