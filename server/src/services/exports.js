import crypto from "node:crypto";
import { ExportRecord, Job, Transcript, Video, Project } from "@subscript/shared/models";
import { EXPORT_FORMATS, EXPORT_STATUS, JOB_TYPES, JOB_STATUS, RESOLUTIONS } from "@subscript/shared/constants";
import { captionsToSrt, normalizeCaptions } from "@subscript/shared";
import { isEffectStyleOverlaySafe } from "@subscript/shared/effects/presets";
import { assertProject } from "./access.js";
import { badRequest, notFound } from "../errors.js";
import { dispatchJob } from "./queue-dispatch.js";
import { storage } from "./storage.js";
import { logActivity } from "./audit.js";

const CACHE_WINDOW_MS = 24 * 60 * 60 * 1000;

function styleRequiresVideo(style, baseStyle = style) {
  return !isEffectStyleOverlaySafe(style, baseStyle);
}

function transcriptRequiresVideo(captions, style) {
  return captions.some((caption) => (
    styleRequiresVideo(caption.styleOverride, style) ||
    caption.words.some((word) => styleRequiresVideo(word.styleOverride, style))
  ));
}

function cacheKeyFor({ project, transcript, format, resolution, quality, fps }) {
  return crypto
    .createHash("sha256")
    .update(
      JSON.stringify({
        projectId: project._id || project.id,
        transcriptVersion: transcript?.version || 0,
        style: project.style,
        format,
        resolution,
        quality,
        fps,
      })
    )
    .digest("hex")
    .slice(0, 32);
}

export async function createExport(user, workspace, projectId, input) {
  const { project } = await assertProject(user, projectId);
  const transcript = await Transcript.findOne({ projectId: project._id }).lean();
  if (!transcript || !transcript.captions?.length) {
    throw badRequest("Transcribe the project before exporting", undefined, "TRANSCRIPT_REQUIRED");
  }
  const format = input.format;
  const resolution = input.resolution || "1080p";
  if (!Object.values(EXPORT_FORMATS).includes(format)) throw badRequest("Unknown export format");
  if (
    format === EXPORT_FORMATS.OVERLAY &&
    (styleRequiresVideo(project.style) || transcriptRequiresVideo(transcript.captions, project.style))
  ) {
    throw badRequest(
      "The selected effect requires its source video and cannot be exported as a transparent overlay.",
      undefined,
      "OVERLAY_UNSUPPORTED"
    );
  }
  if (format === EXPORT_FORMATS.SRT) {
    return createSrtExport({ user, workspace, project, transcript });
  }
  const resolutionMeta = RESOLUTIONS[resolution];
  if (!resolutionMeta) throw badRequest("Unknown resolution", undefined, "RESOLUTION_INVALID");

  const fps = input.fps || 30;
  const cacheKey = cacheKeyFor({ project, transcript, format, resolution, quality: input.quality, fps });
  const cached = await ExportRecord.findOne({
    projectId: project._id || project.id,
    cacheKey,
    status: EXPORT_STATUS.READY,
    completedAt: { $gt: new Date(Date.now() - CACHE_WINDOW_MS) },
  }).lean();
  if (cached) {
    return { export: serializeExport(cached), cached: true };
  }

  const exportRecord = await ExportRecord.create({
    workspaceId: workspace._id || workspace.id,
    projectId: project._id || project.id,
    format,
    resolution,
    quality: input.quality || "standard",
    fps,
    status: EXPORT_STATUS.QUEUED,
    cacheKey,
    createdBy: user._id,
    progress: 1,
  });
  const job = await Job.create({
    workspaceId: workspace._id || workspace.id,
    projectId: project._id || project.id,
    type: JOB_TYPES.EXPORT,
    status: JOB_STATUS.QUEUED,
    stage: "queued",
    progress: 1,
    payload: { exportId: exportRecord._id },
    createdBy: user._id,
  });
  exportRecord.jobId = job._id;
  await exportRecord.save();
  await dispatchJob(job);
  await logActivity({
    workspaceId: workspace._id || workspace.id,
    userId: user._id || user.id,
    type: "export.queued",
    message: `Queued ${format === EXPORT_FORMATS.OVERLAY ? "transparent overlay" : "MP4"} export`,
    entityType: "project",
    entityId: project._id || project.id,
  });
  return { export: serializeExport(exportRecord), cached: false, jobId: job._id };
}

async function createSrtExport({ user, workspace, project, transcript }) {
  const exportRecord = await ExportRecord.create({
    workspaceId: workspace._id || workspace.id,
    projectId: project._id || project.id,
    format: EXPORT_FORMATS.SRT,
    resolution: "source",
    quality: "standard",
    status: EXPORT_STATUS.PROCESSING,
    createdBy: user._id,
    progress: 50,
  });
  const srt = captionsToSrt(normalizeCaptions(transcript.captions));
  const key = `exports/${project._id}/${exportRecord._id}.srt`;
  const saved = await storage.saveBuffer(key, Buffer.from(srt, "utf8"));
  exportRecord.storageKey = key;
  exportRecord.sizeBytes = saved.sizeBytes;
  exportRecord.status = EXPORT_STATUS.READY;
  exportRecord.progress = 100;
  exportRecord.completedAt = new Date();
  await exportRecord.save();
  await logActivity({
    workspaceId: workspace._id || workspace.id,
    userId: user._id || user.id,
    type: "export.ready",
    message: "Exported SRT subtitles",
    entityType: "project",
    entityId: project._id || project.id,
  });
  return { export: serializeExport(exportRecord), cached: false };
}

export function serializeExport(record) {
  return {
    id: record._id || record.id,
    projectId: record.projectId,
    format: record.format,
    resolution: record.resolution,
    quality: record.quality,
    fps: record.fps || 30,
    status: record.status,
    sizeBytes: record.sizeBytes,
    progress: record.progress,
    error: record.error?.message ? record.error : null,
    completedAt: record.completedAt,
    createdAt: record.createdAt,
  };
}

export async function listExports(user, projectId) {
  const { project } = await assertProject(user, projectId);
  const items = await ExportRecord.find({ projectId: project._id }).sort({ createdAt: -1 }).limit(50).lean();
  return items.map(serializeExport);
}

export async function getExport(user, exportId) {
  const record = await ExportRecord.findById(exportId).lean();
  if (!record) throw notFound("Export not found", "EXPORT_NOT_FOUND");
  await assertProject(user, record.projectId);
  return serializeExport(record);
}

export async function downloadExport(user, exportId) {
  const record = await ExportRecord.findById(exportId).lean();
  if (!record) throw notFound("Export not found", "EXPORT_NOT_FOUND");
  await assertProject(user, record.projectId);
  if (record.status !== EXPORT_STATUS.READY || !record.storageKey) {
    throw badRequest("This export is not ready yet", undefined, "EXPORT_NOT_READY");
  }
  const url = await storage.signedUrl(record.storageKey, 900);
  const extension = record.format === EXPORT_FORMATS.SRT ? "srt" : record.format === EXPORT_FORMATS.OVERLAY ? "mov" : "mp4";
  await ExportRecord.updateOne({ _id: record._id }, { $inc: { downloadCount: 1 } });
  return { url, filename: `subscript-${record.projectId.slice(0, 8)}.${extension}`, expiresInSeconds: 900 };
}

export async function exportRenderInput(exportId) {
  const record = await ExportRecord.findById(exportId).lean();
  if (!record) throw new Error("Export record not found");
  const [project, transcript, video] = await Promise.all([
    Project.findById(record.projectId).lean(),
    Transcript.findOne({ projectId: record.projectId }).lean(),
    Video.findOne({ projectId: record.projectId, deletedAt: null }).sort({ createdAt: -1 }).lean(),
  ]);
  if (!project || !transcript) throw new Error("Export source is missing");
  if (!video) throw new Error("The source video has been deleted by retention");
  const source = await storage.renderSource(video.storageKey);
  return {
    exportId: record._id || record.id,
    format: record.format,
    resolution: record.resolution,
    quality: record.quality,
    fps: record.fps || 30,
    projectId: project._id || project.id,
    workspaceId: record.workspaceId,
    captions: transcript.captions,
    style: project.style,
    videoSource: source,
    durationMs: video.durationMs,
  };
}

export async function markExportProgress(exportId, progress) {
  await ExportRecord.updateOne(
    { _id: exportId, status: EXPORT_STATUS.PROCESSING },
    { $set: { progress: Math.max(1, Math.min(99, Math.round(progress))) } }
  );
}
