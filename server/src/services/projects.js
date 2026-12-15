import {
  Client,
  Job,
  Project,
  Transcript,
  Video,
  ExportRecord,
  ReviewLink,
  Comment,
} from "@subscript/shared/models";
import { PROJECT_STATUS, JOB_TYPES, JOB_STATUS } from "@subscript/shared/constants";
import { resolveStyle, normalizeCaptions, averageConfidence, estimateTokenMinutes, captionsDuration } from "@subscript/shared";
import { assertProject } from "./access.js";
import { withTransaction } from "@subscript/shared/db";
import { assertUploadComplete } from "./uploads.js";
import { badRequest, conflict, notFound } from "../errors.js";
import { reserveForJob, getBalanceSeconds } from "./ledger.js";
import { dispatchJob } from "./queue-dispatch.js";
import { storage } from "./storage.js";
import { logActivity } from "./audit.js";
import { config } from "../config.js";

export function serializeProject(project, { client = null, thumbnailUrl = null } = {}) {
  if (!project) return null;
  return {
    id: project._id,
    title: project.title,
    status: project.status,
    language: project.language,
    script: project.script,
    templateId: project.templateId,
    editorVersion: project.editorVersion || 0,
    overlays: project.overlays || [],
    layoutRanges: project.layoutRanges || [],
    durationMs: project.durationMs,
    wordCount: project.wordCount || 0,
    clientId: project.clientId || null,
    clientName: client?.name || null,
    thumbnailUrl,
    failure: project.failure || null,
    lastEditedAt: project.lastEditedAt,
    createdAt: project.createdAt,
  };
}

export async function listProjects(user, { workspace, page = 1, limit = 24, q = "", clientId, status, sort = "recent" }) {
  const query = { workspaceId: workspace._id, deletedAt: null };
  if (clientId) query.clientId = clientId;
  if (status && Object.values(PROJECT_STATUS).includes(status)) query.status = status;
  if (q) query.title = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  const sortMap = {
    recent: { lastEditedAt: -1 },
    created: { createdAt: -1 },
    title: { title: 1 },
  };
  const [items, total] = await Promise.all([
    Project.find(query)
      .sort(sortMap[sort] || sortMap.recent)
      .skip((page - 1) * limit)
      .limit(Math.min(100, limit))
      .lean(),
    Project.countDocuments(query),
  ]);
  const clientIds = [...new Set(items.map((item) => item.clientId).filter(Boolean))];
  const clients = clientIds.length ? await Client.find({ _id: { $in: clientIds } }).lean() : [];
  const clientMap = new Map(clients.map((client) => [client._id, client]));
  const enriched = await Promise.all(
    items.map(async (project) => {
      let thumbnailUrl = null;
      if (project.thumbnailKey) {
        thumbnailUrl = await storage.signedUrl(project.thumbnailKey, 3600).catch(() => null);
      }
      return serializeProject(project, {
        client: clientMap.get(project.clientId) || null,
        thumbnailUrl,
      });
    })
  );
  return { items: enriched, total, page, limit };
}

export async function createProject(user, workspace, input) {
  if (input.clientId) {
    const client = await Client.findOne({ _id: input.clientId, workspaceId: workspace._id, deletedAt: null }).lean();
    if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
  }
  let upload = null;
  if (input.uploadId) {
    const { UploadSession } = await import("@subscript/shared/models");
    upload = await UploadSession.findOne({ _id: input.uploadId, userId: user._id, workspaceId: workspace._id }).lean();
    if (!upload) throw notFound("Upload not found", "UPLOAD_NOT_FOUND");
    if (upload.expiresAt.getTime() < Date.now()) throw badRequest("Upload expired. Start again.", undefined, "UPLOAD_EXPIRED");
  }
  const style = resolveStyle(input.templateId || "editorial", { templateId: input.templateId || "editorial" });

  if (upload) {
    const existingVideo = await Video.findOne({
      uploadId: upload._id,
      workspaceId: workspace._id,
    }).sort({ createdAt: 1 });
    let existingProject = existingVideo
      ? await Project.findOne({
          _id: existingVideo.projectId,
          workspaceId: workspace._id,
          deletedAt: null,
        })
      : upload.projectId
        ? await Project.findOne({
            _id: upload.projectId,
            workspaceId: workspace._id,
            deletedAt: null,
          })
        : await Project.findOne({
            uploadId: String(upload._id),
            workspaceId: workspace._id,
            deletedAt: null,
          }).sort({ createdAt: 1 });

    if (existingVideo && !existingProject) {
      throw conflict("This upload is linked to a project that is no longer available.", "UPLOAD_PROJECT_MISSING");
    }
    if (upload.projectId && !existingVideo && !existingProject) {
      throw conflict("This upload is already attached to a project that is no longer available.", "UPLOAD_PROJECT_MISSING");
    }
    if (existingProject) {
      const { UploadSession } = await import("@subscript/shared/models");
      if (String(upload.projectId) !== String(existingProject._id)) {
        await UploadSession.updateOne(
          { _id: upload._id, userId: user._id, workspaceId: workspace._id },
          { $set: { projectId: existingProject._id } }
        );
      }

      const existingJob = await Job.findOne({
        projectId: existingProject._id,
        type: JOB_TYPES.TRANSCRIBE,
        status: { $in: [JOB_STATUS.QUEUED, JOB_STATUS.PROCESSING, JOB_STATUS.READY] },
      });
      if (!existingJob) {
        existingProject.title = input.title;
        existingProject.language = input.language || existingProject.language;
        existingProject.script = input.script || existingProject.script;
        existingProject.templateId = style.templateId;
        existingProject.style = style;
        existingProject.context = input.context ?? existingProject.context;
        existingProject.clientId = input.clientId ?? existingProject.clientId;
        existingProject.lastEditedAt = new Date();
        await existingProject.save();
      }

      if (upload.status === "complete") {
        await startUploadedProject({
          user,
          project: existingProject,
          upload: { ...upload, projectId: existingProject._id },
        });
      }
      return existingProject;
    }
  }

  const project = await Project.create({
    workspaceId: workspace._id,
    clientId: input.clientId || null,
    title: input.title,
    language: input.language,
    script: input.script,
    templateId: style.templateId,
    style,
    context: input.context || "",
    status: PROJECT_STATUS.DRAFT,
    uploadId: upload?._id || null,
    lastEditedAt: new Date(),
  });
  if (upload) {
    const { UploadSession } = await import("@subscript/shared/models");
    await UploadSession.updateOne(
      { _id: upload._id, userId: user._id },
      { $set: { projectId: project._id } }
    );
    if (upload.status === "complete") {
      await startUploadedProject({
        user,
        project,
        upload: { ...upload, projectId: project._id },
      });
    }
  }
  await logActivity({
    workspaceId: workspace._id,
    userId: user._id,
    type: "project.created",
    message: `Created “${project.title}”`,
    entityType: "project",
    entityId: project._id,
  });
  return project;
}

export async function getProjectDetail(user, projectId) {
  const { project, workspace } = await assertProject(user, projectId);
  const [video, transcript, client, exports, reviewLinks] = await Promise.all([
    Video.findOne({ projectId: project._id, deletedAt: null }).sort({ createdAt: -1 }).lean(),
    Transcript.findOne({ projectId: project._id }).lean(),
    project.clientId ? Client.findOne({ _id: project.clientId }).lean() : null,
    ExportRecord.find({ projectId: project._id, status: "ready" }).sort({ createdAt: -1 }).limit(10).lean(),
    ReviewLink.find({ projectId: project._id, revokedAt: null }).sort({ createdAt: -1 }).lean(),
  ]);
  let videoUrl = null;
  let thumbnailUrl = null;
  if (video) videoUrl = await storage.signedUrl(video.storageKey, 3600);
  if (project.thumbnailKey) thumbnailUrl = await storage.signedUrl(project.thumbnailKey, 3600).catch(() => null);
  return {
    project: serializeProject(project, { client, thumbnailUrl }),
    style: project.style,
    context: project.context,
    video: video
      ? {
          id: video._id,
          url: videoUrl,
          durationMs: video.durationMs,
          width: video.width,
          height: video.height,
          sizeBytes: video.sizeBytes,
          mime: video.mime,
          retentionDeleteAt: video.retentionDeleteAt,
        }
      : null,
    transcript: transcript
      ? {
          captions: transcript.captions,
          version: transcript.version,
          language: transcript.language,
          script: transcript.script,
          wordCount: transcript.wordCount,
          captionCount: transcript.captionCount,
          averageConfidence: transcript.averageConfidence,
          provider: transcript.provider,
          updatedAt: transcript.updatedAt,
        }
      : null,
    exports: exports.map((item) => ({
      id: item._id,
      format: item.format,
      resolution: item.resolution,
      status: item.status,
      sizeBytes: item.sizeBytes,
      completedAt: item.completedAt,
      cached: true,
    })),
    reviewLinks: reviewLinks.map((link) => ({
      id: link._id,
      approvalStatus: link.approvalStatus,
      expiresAt: link.expiresAt,
      viewCount: link.viewCount,
      createdAt: link.createdAt,
    })),
    workspace: { id: workspace._id, name: workspace.name },
  };
}

export async function updateProject(user, projectId, input) {
  const { project, workspace } = await assertProject(user, projectId);
  const update = {};
  if (input.title !== undefined) update.title = input.title;
  if (input.clientId !== undefined) {
    if (input.clientId) {
      const client = await Client.findOne({ _id: input.clientId, workspaceId: workspace._id, deletedAt: null }).lean();
      if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
      update.clientId = input.clientId;
    } else {
      update.clientId = null;
    }
  }
  if (input.language !== undefined) update.language = input.language;
  if (input.script !== undefined) update.script = input.script;
  if (input.templateId !== undefined) {
    const style = resolveStyle(input.templateId, { ...project.style, templateId: input.templateId });
    update.templateId = input.templateId;
    update.style = style;
  }
  if (input.status === "archived") {
    update.status = PROJECT_STATUS.ARCHIVED;
    update.archivedAt = new Date();
  } else if (input.status === "ready") {
    update.status = PROJECT_STATUS.READY;
    update.archivedAt = null;
  }
  update.lastEditedAt = new Date();
  const updated = await Project.findOneAndUpdate(
    { _id: project._id, workspaceId: workspace._id },
    { $set: update },
    { returnDocument: "after" }
  ).lean();
  return serializeProject(updated);
}

export async function deleteProject(user, projectId) {
  const { project, workspace } = await assertProject(user, projectId);
  const videos = await Video.find({ projectId: project._id, deletedAt: null }).lean();
  await Promise.all(videos.map((video) => storage.remove(video.storageKey).catch(() => null)));
  const exports = await ExportRecord.find({ projectId: project._id }).lean();
  await Promise.all(
    exports.filter((item) => item.storageKey).map((item) => storage.remove(item.storageKey).catch(() => null))
  );
  if (project.thumbnailKey) await storage.remove(project.thumbnailKey).catch(() => null);
  await Promise.all([
    Project.updateOne({ _id: project._id }, { $set: { deletedAt: new Date(), status: PROJECT_STATUS.ARCHIVED } }),
    Video.updateMany({ projectId: project._id }, { $set: { deletedAt: new Date(), status: "deleted" } }),
    Transcript.deleteOne({ projectId: project._id }),
    ExportRecord.deleteMany({ projectId: project._id }),
    ReviewLink.updateMany({ projectId: project._id }, { $set: { revokedAt: new Date() } }),
    Comment.deleteMany({ projectId: project._id }),
  ]);
  await logActivity({
    workspaceId: workspace._id,
    userId: user._id,
    type: "project.deleted",
    message: `Deleted “${project.title}”`,
    entityType: "project",
    entityId: project._id,
  });
  return { ok: true };
}

export async function queueTranscription({ user, workspace, project, video, uploadId = null }) {
  const existing = await Job.findOne({
    projectId: project._id,
    type: JOB_TYPES.TRANSCRIBE,
    status: { $in: [JOB_STATUS.QUEUED, JOB_STATUS.PROCESSING, JOB_STATUS.READY] },
  }).sort({ createdAt: -1 });
  if (existing) return existing;

  const minutes = estimateTokenMinutes(video.durationMs);
  const seconds = minutes * 60;
  const job = await Job.create({
    workspaceId: workspace._id,
    projectId: project._id,
    type: JOB_TYPES.TRANSCRIBE,
    status: JOB_STATUS.QUEUED,
    stage: "queued",
    progress: 2,
    payload: { uploadId, minutes, seconds },
    createdBy: user._id,
  });
  try {
    const reservation = await reserveForJob({ workspaceId: workspace._id, jobId: job._id, seconds });
    job.reservationId = reservation._id;
    await job.save();
  } catch (error) {
    await Job.deleteOne({ _id: job._id });
    await Project.updateOne(
      { _id: project._id },
      {
        $set: {
          status: PROJECT_STATUS.FAILED,
          failure: { code: error.code || "TRANSCRIPTION_FAILED", message: error.message },
        },
      }
    );
    throw error;
  }
  await Project.updateOne(
    { _id: project._id, workspaceId: workspace._id },
    {
      $set: {
        status: PROJECT_STATUS.QUEUED,
        uploadId: uploadId || project.uploadId || null,
        durationMs: video.durationMs,
        failure: null,
        lastEditedAt: new Date(),
      },
    }
  );
  await Video.updateOne({ _id: video._id }, { $set: { status: "processing" } });
  await dispatchJob(job);
  return job;
}

/** Create the video row and paid job for an upload that has finished transferring. */
async function startUploadedProject({ user, project, upload }) {
  await assertUploadComplete(upload);

  let video = await Video.findOne({ uploadId: upload._id, workspaceId: upload.workspaceId });
  if (video && String(video.projectId) !== String(project._id)) {
    throw conflict("This upload is already attached to another project.", "UPLOAD_ALREADY_ATTACHED");
  }
  if (!video) {
    try {
      video = await Video.create({
        workspaceId: upload.workspaceId,
        projectId: project._id,
        uploadId: upload._id,
        storageKey: upload.storageKey,
        originalName: upload.filename,
        mime: upload.mime,
        sizeBytes: upload.sizeBytes,
        durationMs: upload.durationMs,
        width: upload.width,
        height: upload.height,
        status: "ready",
        retentionDeleteAt: new Date(Date.now() + config.retentionDays * 24 * 3600 * 1000),
      });
    } catch (error) {
      if (error?.code !== 11000) throw error;
      video = await Video.findOne({ uploadId: upload._id, workspaceId: upload.workspaceId });
      if (!video || String(video.projectId) !== String(project._id)) {
        throw conflict("This upload is already attached to another project.", "UPLOAD_ALREADY_ATTACHED");
      }
    }
  }

  const job = await queueTranscription({
    user,
    workspace: { _id: upload.workspaceId },
    project,
    video,
    uploadId: upload._id,
  });
  return { video, job };
}

/**
 * The tus `onUploadFinish` hook runs *after* the PATCH response is sent, so
 * the finalisation (ffprobe + storage move) is usually still in flight when
 * the browser asks for the upload to be completed. Wait for it with a budget
 * that scales with the file size — a long video takes longer to probe and
 * copy — and fail with a clear, retryable error instead of hanging forever.
 */
const FINALIZE_MIN_WAIT_MS = Math.max(1_000, config.uploadFinalizeTimeoutMs);
const FINALIZE_MAX_WAIT_MS = 15 * 60_000;
const FINALIZE_MS_PER_MB = 3_000;

function finalizeWaitBudget(sizeBytes) {
  const megabytes = (Number(sizeBytes) || 0) / (1024 * 1024);
  return Math.min(FINALIZE_MAX_WAIT_MS, Math.max(FINALIZE_MIN_WAIT_MS, megabytes * FINALIZE_MS_PER_MB));
}

export async function completeUpload(user, uploadId) {
  const { UploadSession, Project: ProjectModel } = await import("@subscript/shared/models");
  let session = await UploadSession.findOne({ _id: uploadId, userId: user._id });
  if (!session) throw notFound("Upload not found", "UPLOAD_NOT_FOUND");

  const deadline = Date.now() + finalizeWaitBudget(session.sizeBytes);
  let wait = 400;
  while (session.status !== "complete") {
    if (session.status === "failed") {
      throw badRequest(session.error || "Upload failed", undefined, "UPLOAD_FAILED");
    }
    if (Date.now() >= deadline) {
      throw conflict(
        "The upload is still being processed. Try again in a moment.",
        "UPLOAD_FINALIZING"
      );
    }
    await new Promise((resolve) => setTimeout(resolve, wait));
    wait = Math.min(2_000, Math.round(wait * 1.5));
    session = await UploadSession.findOne({ _id: uploadId, userId: user._id });
    if (!session) throw notFound("Upload not found", "UPLOAD_NOT_FOUND");
  }

  await assertUploadComplete(session);

  // The editor creates the project after the transfer finishes. Finalising the
  // upload first keeps the browser from re-uploading when the user changes a
  // setting such as language or template.
  if (!session.projectId) {
    return {
      uploadId: session._id,
      status: session.status,
      filename: session.filename,
      sizeBytes: session.sizeBytes,
      durationMs: session.durationMs,
      width: session.width,
      height: session.height,
    };
  }

  const project = await ProjectModel.findOne({ _id: session.projectId, workspaceId: session.workspaceId, deletedAt: null });
  if (!project) throw notFound("Project not found", "PROJECT_NOT_FOUND");

  const { job } = await startUploadedProject({ user, project, upload: session });
  return {
    projectId: project._id,
    job: { id: job._id, status: job.status, stage: job.stage, progress: job.progress },
    balanceSeconds: await getBalanceSeconds(session.workspaceId),
  };
}

export async function retryProject(user, projectId) {
  const { project, workspace } = await assertProject(user, projectId);
  const video = await Video.findOne({ projectId: project._id, deletedAt: null, status: { $ne: "deleted" } })
    .sort({ createdAt: -1 })
    .lean();
  if (!video) throw badRequest("Upload a video before retrying", undefined, "VIDEO_MISSING");
  if (!(await storage.exists(video.storageKey))) {
    throw badRequest("The source video was removed by retention. Upload it again.", undefined, "VIDEO_EXPIRED");
  }
  const job = await queueTranscription({ user, workspace, project, video });
  return { projectId: project._id, job: { id: job._id, status: job.status, stage: job.stage, progress: job.progress } };
}

export async function saveStyle(user, projectId, input) {  const { project, workspace } = await assertProject(user, projectId);
  const style = resolveStyle(input.templateId || project.templateId, { ...project.style, ...input });
  await Project.updateOne(
    { _id: project._id, workspaceId: workspace._id },
    {
      $set: { style, templateId: style.templateId, lastEditedAt: new Date() },
      $inc: { editorVersion: 1 },
    }
  );
  return { style };
}

export async function saveEditorDocument(user, projectId, input) {
  const { project, workspace } = await assertProject(user, projectId);
  const captions = normalizeCaptions(input.captions);
  const style = resolveStyle(input.style.templateId || project.templateId, input.style);
  const metrics = {
    wordCount: captions.reduce((sum, caption) => sum + caption.words.length, 0),
    captionCount: captions.length,
    averageConfidence: averageConfidence(captions),
  };
  let saved;

  await withTransaction(async (session) => {
    const currentProject = await Project.findOne({
      _id: project._id,
      workspaceId: workspace._id,
      deletedAt: null,
    }).session(session);
    if (!currentProject) throw notFound("Project not found", "PROJECT_NOT_FOUND");
    if ((currentProject.editorVersion || 0) !== input.version) {
      throw conflict("This editor changed in another tab. Reload before saving.", "EDITOR_CONFLICT");
    }

    const transcript = await Transcript.findOne({ projectId: project._id }).session(session) ||
      new Transcript({
        workspaceId: workspace._id,
        projectId: project._id,
        language: project.language,
        script: project.script,
      });
    transcript.captions = captions;
    transcript.version += 1;
    transcript.wordCount = metrics.wordCount;
    transcript.captionCount = metrics.captionCount;
    transcript.averageConfidence = metrics.averageConfidence;
    if (input.language) transcript.language = input.language;
    if (input.script) transcript.script = input.script;
    transcript.updatedBy = user._id;
    await transcript.save({ session });

    currentProject.style = style;
    currentProject.templateId = style.templateId;
    currentProject.overlays = input.overlays;
    currentProject.layoutRanges = input.layoutRanges;
    currentProject.editorVersion = (currentProject.editorVersion || 0) + 1;
    currentProject.transcriptVersion = transcript.version;
    currentProject.wordCount = metrics.wordCount;
    currentProject.durationMs = Math.max(
      currentProject.durationMs || 0,
      captionsDuration(captions),
      ...input.overlays.map((overlay) => overlay.endMs)
    );
    currentProject.lastEditedAt = new Date();
    await currentProject.save({ session });
    saved = {
      version: currentProject.editorVersion,
      transcriptVersion: transcript.version,
      ...metrics,
      updatedAt: transcript.updatedAt,
    };
  });

  return saved;
}

export async function saveTranscript(user, projectId, input) {
  const { project, workspace } = await assertProject(user, projectId);
  const transcript = await Transcript.findOne({ projectId: project._id });
  if (!transcript) throw notFound("Transcript not found", "TRANSCRIPT_NOT_FOUND");
  if (input.version !== undefined && Number(input.version) !== transcript.version) {
    throw conflict("This transcript changed in another tab", "TRANSCRIPT_CONFLICT");
  }
  const captions = normalizeCaptions(input.captions);
  transcript.captions = captions;
  transcript.version += 1;
  transcript.wordCount = captions.reduce((sum, caption) => sum + caption.words.length, 0);
  transcript.captionCount = captions.length;
  transcript.averageConfidence = averageConfidence(captions);
  if (input.language) transcript.language = input.language;
  if (input.script) transcript.script = input.script;
  transcript.updatedBy = user._id;
  await transcript.save();
  await Project.updateOne(
    { _id: project._id, workspaceId: workspace._id },
    {
      $set: {
        lastEditedAt: new Date(),
        transcriptVersion: transcript.version,
        wordCount: transcript.wordCount,
        durationMs: Math.max(project.durationMs || 0, captionsDuration(captions)),
      },
      $inc: { editorVersion: 1 },
    }
  );
  return {
    version: transcript.version,
    wordCount: transcript.wordCount,
    captionCount: transcript.captionCount,
    averageConfidence: transcript.averageConfidence,
    updatedAt: transcript.updatedAt,
  };
}

export async function projectProcessingState(user, projectId) {
  const { project } = await assertProject(user, projectId);
  const [job, video] = await Promise.all([
    Job.findOne({ projectId: project._id, type: JOB_TYPES.TRANSCRIBE }).sort({ createdAt: -1 }).lean(),
    Video.findOne({ projectId: project._id, deletedAt: null }).sort({ createdAt: -1 }).lean(),
  ]);
  const thumbnailUrl = project.thumbnailKey
    ? await storage.signedUrl(project.thumbnailKey, 3600).catch(() => null)
    : null;
  return {
    project: serializeProject(project, { thumbnailUrl }),
    job: job
      ? {
          id: job._id,
          status: job.status,
          stage: job.stage,
          progress: job.progress,
          error: job.error,
          attempts: job.attempts,
        }
      : null,
    video: video ? { durationMs: video.durationMs, retentionDeleteAt: video.retentionDeleteAt } : null,
  };
}
