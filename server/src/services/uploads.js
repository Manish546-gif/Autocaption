import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { ACCEPTED_EXTENSIONS, ACCEPTED_UPLOAD_MIMES, LIMITS } from "@subscript/shared/constants";
import { UploadSession } from "@subscript/shared/models";
import { config } from "../config.js";
import { badRequest, conflict, notFound } from "../errors.js";
import { storage } from "./storage.js";

export function validateUploadMeta({ filename, mime, sizeBytes }) {
  const ext = path.extname(String(filename || "")).toLowerCase();
  if (!ACCEPTED_EXTENSIONS.includes(ext)) {
    throw badRequest(`Use ${ACCEPTED_EXTENSIONS.join(", ")} files`, undefined, "UPLOAD_TYPE");
  }
  if (!ACCEPTED_UPLOAD_MIMES.includes(mime)) {
    throw badRequest("That file type is not supported", undefined, "UPLOAD_MIME");
  }
  if (!Number.isInteger(sizeBytes) || sizeBytes < 1) throw badRequest("File is empty", undefined, "UPLOAD_EMPTY");
  if (sizeBytes > Math.min(config.maxUploadBytes, LIMITS.MAX_UPLOAD_BYTES)) {
    throw badRequest("Files must be 1 GB or smaller", undefined, "UPLOAD_TOO_LARGE");
  }
  return { ext, mime };
}

export async function createUploadSession({ user, workspace, input }) {
  const { ext, mime } = validateUploadMeta(input);
  if (input.projectId) {
    const { Project } = await import("@subscript/shared/models");
    const project = await Project.findOne({ _id: input.projectId, workspaceId: workspace._id, deletedAt: null });
    if (!project) throw notFound("Project not found", "PROJECT_NOT_FOUND");
  }
  const session = await UploadSession.create({
    userId: user._id,
    workspaceId: workspace._id,
    projectId: input.projectId || null,
    filename: path.basename(input.filename),
    mime,
    sizeBytes: input.sizeBytes,
    expiresAt: new Date(Date.now() + 6 * 60 * 60 * 1000),
    storageKey: null,
  });
  return {
    uploadId: session._id,
    tusEndpoint: "/api/uploads/tus",
    expiresAt: session.expiresAt,
    maxBytes: Math.min(config.maxUploadBytes, LIMITS.MAX_UPLOAD_BYTES),
    accepted: ACCEPTED_EXTENSIONS,
    ext,
  };
}

async function readMagic(filePath) {
  const handle = await fsp.open(filePath, "r");
  try {
    const buffer = Buffer.alloc(16);
    const { bytesRead } = await handle.read(buffer, 0, 16, 0);
    return buffer.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

export function assertVideoMagic(bytes, mime) {
  const isIsoBmff = bytes.length >= 8 && bytes.subarray(4, 8).toString("ascii") === "ftyp";
  const isWebm = bytes.length >= 4 && bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3;
  if (mime === "video/webm" && !isWebm) throw badRequest("File contents are not WebM", undefined, "UPLOAD_MAGIC");
  if (mime !== "video/webm" && !isIsoBmff) throw badRequest("File contents are not MP4/MOV", undefined, "UPLOAD_MAGIC");
  return true;
}

export async function probeVideo(filePath) {
  const ffprobe = (await import("ffprobe-static")).default;
  const executable = ffprobe?.path || ffprobe;
  return new Promise((resolve, reject) => {
    const child = spawn(executable, [
      "-v",
      "error",
      "-print_format",
      "json",
      "-show_format",
      "-show_streams",
      filePath,
    ]);
    let output = "";
    let errorOutput = "";
    child.stdout.on("data", (chunk) => {
      output += chunk;
    });
    child.stderr.on("data", (chunk) => {
      errorOutput += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(`ffprobe failed: ${errorOutput.slice(0, 300)}`));
      try {
        const parsed = JSON.parse(output);
        const videoStream = (parsed.streams || []).find((stream) => stream.codec_type === "video");
        const durationSeconds = Number(parsed.format?.duration || videoStream?.duration || 0);
        resolve({
          durationMs: Math.round(durationSeconds * 1000),
          width: Number(videoStream?.width || 0),
          height: Number(videoStream?.height || 0),
          codec: videoStream?.codec_name || null,
        });
      } catch (error) {
        reject(error);
      }
    });
  });
}

/**
 * Called by the tus `onUploadFinish` hook. Validates the bytes server-side,
 * then moves the finished upload into private storage.
 *
 * There is no duration ceiling: a long video is accepted and billed by its
 * actual length. The only duration requirement is that the file decodes and
 * reports a usable length (at least 300 ms).
 */
export async function finalizeTusUpload({ session, tusFilePath }) {
  if (session.status === "complete") return session;
  if (!fs.existsSync(tusFilePath)) {
    throw badRequest("Uploaded file is missing", undefined, "UPLOAD_MISSING");
  }
  const stat = await fsp.stat(tusFilePath);
  if (stat.size !== session.sizeBytes) {
    throw badRequest("Uploaded size does not match the declared size", undefined, "UPLOAD_SIZE");
  }
  const bytes = await readMagic(tusFilePath);
  assertVideoMagic(bytes, session.mime);
  const probe = await probeVideo(tusFilePath);
  if (!probe.durationMs || probe.durationMs < 300) {
    throw badRequest("Could not read a video duration", undefined, "UPLOAD_DURATION");
  }
  const ext = path.extname(session.filename).toLowerCase() || ".mp4";
  const key = `uploads/${session.workspaceId}/${session._id}${ext}`;
  await storage.saveFile(key, tusFilePath);
  session.storageKey = key;
  session.status = "complete";
  session.completedAt = new Date();
  session.durationMs = probe.durationMs;
  session.width = probe.width;
  session.height = probe.height;
  await session.save();
  return session;
}

export async function getUploadSession({ user, uploadId }) {
  const session = await UploadSession.findOne({ _id: uploadId, userId: user._id }).lean();
  if (!session) throw notFound("Upload not found", "UPLOAD_NOT_FOUND");
  return session;
}

export async function markUploadFailed(uploadId, message) {
  await UploadSession.updateOne(
    { _id: uploadId, status: { $in: ["pending", "uploading"] } },
    { $set: { status: "failed", error: String(message).slice(0, 500) } }
  );
}

export async function assertUploadComplete(session) {
  if (session.status === "failed") throw badRequest(session.error || "Upload failed", undefined, "UPLOAD_FAILED");
  if (session.status === "expired") throw conflict("Upload expired. Start a new upload.", "UPLOAD_EXPIRED");
  if (session.status !== "complete") throw conflict("Upload is still in progress", "UPLOAD_INCOMPLETE");
  return session;
}
