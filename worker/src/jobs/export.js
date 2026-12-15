import fsp from "node:fs/promises";
import path from "node:path";
import { ExportRecord, Project, Workspace } from "@subscript/shared/models";
import { EXPORT_FORMATS, EXPORT_STATUS } from "@subscript/shared/constants";
import { tempDir } from "../config.js";
import { storage } from "../lib/storage.js";
import { assertNotCancelled, completeJob, failJob, setJobStage } from "../lib/jobs.js";
import { buildExportInput } from "../lib/export-input.js";
import { renderCaptionVideo } from "../renderer/render.js";
import { notifyUser } from "../lib/notify.js";

export async function runExportJob(job) {
  const exportId = job.payload?.exportId;
  let record = null;
  try {
    if (!exportId) {
      const error = new Error("Export job has no exportId");
      error.code = "EXPORT_ID_MISSING";
      throw error;
    }
    record = await ExportRecord.findById(exportId);
    if (!record) {
      const error = new Error("Export record not found");
      error.code = "EXPORT_NOT_FOUND";
      throw error;
    }
    if (record.status === EXPORT_STATUS.READY) {
      await completeJob(job._id);
      return { ok: true, alreadyDone: true };
    }
    await ExportRecord.updateOne(
      { _id: exportId },
      { $set: { status: EXPORT_STATUS.PROCESSING, progress: 2, error: { code: null, message: null } } }
    );
    await assertNotCancelled(job._id);
    await setJobStage(job._id, "preparing", 4);

    const input = await buildExportInput(exportId);
    const overlay = input.render.format === EXPORT_FORMATS.OVERLAY;
    const extension = overlay ? "mov" : input.render.format === EXPORT_FORMATS.SRT ? "srt" : "mp4";
    const outputLocation = path.join(tempDir, `${exportId}.${extension}`);
    await fsp.mkdir(tempDir, { recursive: true });

    if (input.render.format === EXPORT_FORMATS.SRT) {
      const { captionsToSrt, normalizeCaptions } = await import("@subscript/shared/captions");
      const srt = captionsToSrt(normalizeCaptions(input.render.captions));
      await fsp.writeFile(outputLocation, srt, "utf8");
      await setJobStage(job._id, "encoding", 60);
    } else {
      let lastUpdate = 0;
      let lastProgress = 0;
      await setJobStage(job._id, overlay ? "renderingOverlay" : "rendering", 6);
      await renderCaptionVideo({
        render: input.render,
        outputLocation,
        onProgress: (progress) => {
          const now = Date.now();
          if (now - lastUpdate < 1200 && progress - lastProgress < 0.02 && progress < 0.99) return;
          lastUpdate = now;
          lastProgress = progress;
          const mapped = 6 + progress * 88;
          ExportRecord.updateOne(
            { _id: exportId, status: EXPORT_STATUS.PROCESSING },
            { $set: { progress: Math.max(2, Math.min(99, Math.round(mapped))) } }
          ).catch(() => null);
          setJobStage(job._id, overlay ? "renderingOverlay" : "rendering", mapped).catch(() => null);
        },
      });
    }

    await assertNotCancelled(job._id);
    await setJobStage(job._id, "uploading", 95);
    const key = `exports/${input.project._id}/${exportId}.${extension}`;
    const saved = await storage.saveFile(key, outputLocation);
    await ExportRecord.updateOne(
      { _id: exportId },
      {
        $set: {
          status: EXPORT_STATUS.READY,
          storageKey: key,
          sizeBytes: saved.sizeBytes,
          progress: 100,
          completedAt: new Date(),
          error: { code: null, message: null },
        },
      }
    );
    await completeJob(job._id, { stage: "ready", progress: 100 });
    await fsp.rm(outputLocation, { force: true }).catch(() => null);

    const ownerId = await ownerOf(record.workspaceId);
    await notifyUser({
      userId: ownerId,
      workspaceId: record.workspaceId,
      type: "export.ready",
      title: "Export ready",
      body: `${labelFor(input.render.format)} for ${input.project.title}`,
      link: `/app/projects/${input.project._id}/export`,
    }).catch((error) => console.error("[export] notification failed", error.message));

    return { ok: true, key, sizeBytes: saved.sizeBytes };
  } catch (error) {
    const result = await failJob(job, error);
    if (result.cancelled) {
      if (record) {
        await ExportRecord.updateOne(
          { _id: record._id },
          { $set: { status: EXPORT_STATUS.CANCELLED, error: { code: "JOB_CANCELLED", message: "Cancelled" } } }
        );
      }
      return { ok: false, cancelled: true };
    }
    if (result.requeued) {
      if (record) {
        await ExportRecord.updateOne(
          { _id: record._id },
          { $set: { status: EXPORT_STATUS.QUEUED, progress: 0, error: { code: error.code || "EXPORT_FAILED", message: error.message } } }
        );
      }
      console.warn(`[export] retry ${job._id}: ${error.message}`);
      return { ok: false, requeued: true };
    }
    if (record) {
      await ExportRecord.updateOne(
        { _id: record._id },
        {
          $set: {
            status: EXPORT_STATUS.FAILED,
            error: { code: error.code || "EXPORT_FAILED", message: String(error.message).slice(0, 400) },
          },
        }
      );
      if (record.status !== EXPORT_STATUS.CANCELLED) {
        const project = await Project.findById(record.projectId).select("title").lean();
        const ownerId = await ownerOf(record.workspaceId);
        await notifyUser({
          userId: ownerId,
          workspaceId: record.workspaceId,
          type: "export.failed",
          title: "Export failed",
          body: `We could not render ${project?.title || "this project"}. Try again or use a smaller resolution.`,
          link: `/app/projects/${record.projectId}/export`,
        }).catch(() => null);
      }
    }
    console.error(`[export] failed ${job._id}: ${error.message}`);
    return { ok: false, error: error.message };
  }
}

function labelFor(format) {
  if (format === EXPORT_FORMATS.OVERLAY) return "Transparent overlay";
  if (format === EXPORT_FORMATS.SRT) return "SRT subtitles";
  return "MP4 video";
}

async function ownerOf(workspaceId) {
  const workspace = await Workspace.findById(workspaceId).select("ownerId").lean();
  return workspace?.ownerId || null;
}
