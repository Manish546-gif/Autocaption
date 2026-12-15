import fsp from "node:fs/promises";
import path from "node:path";
import {
  Client,
  Project,
  Transcript,
  UploadSession,
  Video,
} from "@subscript/shared/models";
import { PROJECT_STATUS, TOKEN_KINDS } from "@subscript/shared/constants";
import { averageConfidence, captionsDuration } from "@subscript/shared";
import { createSpeechToText } from "@subscript/shared/backend/stt";
import { config, tempDir } from "../config.js";
import { storage } from "../lib/storage.js";
import { assertNotCancelled, completeJob, failJob, setJobStage } from "../lib/jobs.js";
import { buildTranscriptCaptions } from "../lib/post-process.js";
import { probeVideo, renderThumbnail, extractAudio } from "../lib/media.js";
import { chargeReservation, releaseReservation } from "../lib/ledger.js";
import { notifyUser } from "../lib/notify.js";

function jobError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

async function updateProject(projectId, patch) {
  await Project.updateOne({ _id: projectId }, { $set: patch });
}

async function loadContext(job) {
  const project = await Project.findOne({ _id: job.projectId, deletedAt: null });
  if (!project) throw jobError("PROJECT_NOT_FOUND", "Project not found");
  const video = await Video.findOne({ projectId: project._id, deletedAt: null, status: { $ne: "deleted" } })
    .sort({ createdAt: -1 });
  if (!video) throw jobError("VIDEO_MISSING", "The source video is missing");
  if (!(await storage.exists(video.storageKey))) {
    throw jobError("VIDEO_MISSING", "The source video was removed by retention");
  }
  if (project.clientId) {
    const client = await Client.findOne({ _id: project.clientId, workspaceId: project.workspaceId, deletedAt: null }).lean();
    return { project, video, client };
  }
  return { project, video, client: null };
}

export async function runTranscribeJob(job) {
  let project = null;
  let video = null;
  let audioPath = null;
  try {
    const context = await loadContext(job);
    project = context.project;
    video = context.video;
    const client = context.client;

    await assertNotCancelled(job._id);
    await updateProject(project._id, { status: PROJECT_STATUS.TRANSCRIBING, failure: null });
    await setJobStage(job._id, "inspecting", 6);

    const source = await storage.renderSource(video.storageKey);
    const probe = await probeVideo(source);
    if (!probe.durationMs) throw jobError("VIDEO_UNREADABLE", "Could not read the video duration");

    await Video.updateOne(
      { _id: video._id },
      { $set: { durationMs: probe.durationMs, width: probe.width, height: probe.height } }
    );
    await updateProject(project._id, { durationMs: probe.durationMs });

    await assertNotCancelled(job._id);
    await setJobStage(job._id, "thumbnail", 14);
    try {
      const thumbPath = path.join(tempDir, `${project._id}.jpg`);
      await fsp.mkdir(tempDir, { recursive: true });
      await renderThumbnail({
        input: source,
        output: thumbPath,
        atMs: Math.min(1500, Math.max(250, Math.round(probe.durationMs * 0.1))),
      });
      const thumbKey = `thumbnails/${project.workspaceId}/${project._id}.jpg`;
      await storage.saveFile(thumbKey, thumbPath);
      await updateProject(project._id, { thumbnailKey: thumbKey });
    } catch (error) {
      console.warn("[transcribe] thumbnail failed", error.message);
    }

    await assertNotCancelled(job._id);
    await setJobStage(job._id, "transcribing", 25);
    const stt = createSpeechToText(config);
    if (stt.name === "assemblyai") {
      if (probe.hasAudio === false) {
        throw jobError("VIDEO_NO_AUDIO", "This video has no audio track, so there is nothing to transcribe");
      }
      audioPath = path.join(tempDir, `stt-${project._id}-${Date.now()}.mp3`);
      await setJobStage(job._id, "transcribing", 28);
      const audio = await extractAudio({ input: source, output: audioPath });
      console.info(`[transcribe] extracted ${Math.round(audio.sizeBytes / 1024)} KB of audio for ${project._id}`);
      await setJobStage(job._id, "transcribing", 34);
    }

    const transcription = await stt.transcribe({
      audioPath,
      audioUrl: undefined,
      language: project.language,
      durationMs: probe.durationMs,
      filename: video.originalName,
      customWords: client?.customWords || [],
      context: project.context || "",
    });
    if (!transcription.words?.length) throw jobError("STT_EMPTY", "No speech was detected in this video");

    await assertNotCancelled(job._id);
    await setJobStage(job._id, "preparing", 82);
    const captions = buildTranscriptCaptions({
      words: transcription.words,
      script: project.script,
      customWords: client?.customWords || [],
      templateId: project.templateId,
    });
    if (!captions.length) throw jobError("CAPTIONS_EMPTY", "Captions could not be built from the transcript");

    const wordCount = captions.reduce((sum, caption) => sum + caption.words.length, 0);
    const existing = await Transcript.findOne({ projectId: project._id }).select("version").lean();
    const version = Number(existing?.version || 0) + 1;
    const transcript = await Transcript.findOneAndUpdate(
      { projectId: project._id },
      {
        $set: {
          workspaceId: project.workspaceId,
          language: project.language,
          script: project.script,
          captions,
          version,
          wordCount,
          captionCount: captions.length,
          provider: transcription.provider || stt.name,
          averageConfidence: averageConfidence(captions),
          updatedBy: null,
        },
      },
      { upsert: true, returnDocument: "after" }
    );

    await Project.updateOne(
      { _id: project._id },
      {
        $set: {
          status: PROJECT_STATUS.READY,
          durationMs: Math.max(probe.durationMs, captionsDuration(captions)),
          wordCount,
          transcriptVersion: transcript.version,
          failure: null,
          lastEditedAt: new Date(),
        },
      }
    );
    await Video.updateOne({ _id: video._id }, { $set: { status: "ready" } });
    if (job.payload?.uploadId) {
      await UploadSession.updateOne(
        { _id: job.payload.uploadId },
        { $set: { durationMs: probe.durationMs, width: probe.width, height: probe.height } }
      );
    }

    await chargeReservation(job._id, { reason: "Transcription completed" });
    await completeJob(job._id, { stage: "ready", progress: 100 });

    const minutes = job.payload?.seconds ? job.payload.seconds / 60 : Math.ceil(probe.durationMs / 60000);
    const link = `/app/projects/${project._id}/edit`;
    await notifyUser({
      userId: await ownerOf(project.workspaceId),
      workspaceId: project.workspaceId,
      type: "job.ready",
      title: `Captions ready — ${project.title}`,
      body: `${wordCount} words in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`,
      link,
      email: {
        subject: `Captions ready — ${project.title}`,
        template: "job_ready",
        html: `<p>Your captions for <strong>${escapeHtml(project.title)}</strong> are ready.</p><p><a href="${config.publicSiteUrl}${link}">Open the editor</a></p>`,
        text: `Captions ready for ${project.title}: ${config.publicSiteUrl}${link}`,
      },
      emailPreference: "emailJobReady",
    });
    return { ok: true, wordCount, captions: captions.length };
  } catch (error) {
    const result = await failJob(job, error);
    if (result.requeued) {
      if (project) await updateProject(project._id, { status: PROJECT_STATUS.QUEUED, failure: { code: error.code || "JOB_FAILED", message: error.message } });
      console.warn(`[transcribe] retry ${job._id} in ${result.delay}ms: ${error.message}`);
      return { ok: false, requeued: true };
    }
    if (project) {
      await updateProject(project._id, {
        status: PROJECT_STATUS.FAILED,
        failure: { code: error.code || "TRANSCRIPTION_FAILED", message: String(error.message).slice(0, 300) },
      });
    }
    if (video) await Video.updateOne({ _id: video._id }, { $set: { status: "failed" } }).catch(() => null);
    await releaseReservation(job._id, {
      reason: `Transcription failed: ${String(error.message).slice(0, 200)}`,
      kind: TOKEN_KINDS.RELEASE,
    }).catch((releaseError) => console.error("[transcribe] release failed", releaseError.message));
    if (project && result.code !== "JOB_CANCELLED") {
      try {
        const ownerId = await ownerOf(project.workspaceId);
        await notifyUser({
          userId: ownerId,
          workspaceId: project.workspaceId,
          type: "job.failed",
          title: `Captioning could not finish — ${project.title}`,
          body: "Reserved minutes were released back to your balance.",
          link: `/app/projects/${project._id}/processing`,
          email: {
            subject: `Captioning could not finish — ${project.title}`,
            template: "job_failed",
            html: `<p>We could not finish captions for <strong>${escapeHtml(project.title)}</strong>. Reserved minutes were released.</p><p><a href="${config.publicSiteUrl}/app/projects/${project._id}/processing">Retry</a></p>`,
            text: `Captioning failed. Minutes released. Retry: ${config.publicSiteUrl}/app/projects/${project._id}/processing`,
          },
          emailPreference: "emailJobFailed",
        });
      } catch (notifyError) {
        console.error("[transcribe] failure notice failed", notifyError.message);
      }
    }
    console.error(`[transcribe] failed ${job._id}: ${error.message}`);
    return { ok: false, requeued: false, error: error.message };
  } finally {
    if (audioPath) {
      await fsp.rm(audioPath, { force: true }).catch(() => null);
    }
  }
}

async function ownerOf(workspaceId) {
  const { Workspace } = await import("@subscript/shared/models");
  const workspace = await Workspace.findById(workspaceId).select("ownerId").lean();
  return workspace?.ownerId || null;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
