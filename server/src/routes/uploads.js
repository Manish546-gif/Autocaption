import path from "node:path";
import { AsyncLocalStorage } from "node:async_hooks";
import { Router } from "express";
import { Server } from "@tus/server";
import { FileStore } from "@tus/file-store";
import { uploadSessionSchema } from "@subscript/shared";
import { UploadSession } from "@subscript/shared/models";
import { requireAuth, uploadLimiter } from "../security.js";
import { validate, body } from "../middleware/validate.js";
import { getWorkspaceContext } from "../services/access.js";
import { createUploadSession, finalizeTusUpload, getUploadSession } from "../services/uploads.js";
import { completeUpload } from "../services/projects.js";
import { forbidden, notFound } from "../errors.js";
import { config } from "../config.js";

const router = Router();
router.use(requireAuth);

router.post("/uploads/session", uploadLimiter, validate(uploadSessionSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.status(201).json(await createUploadSession({ user: req.user, workspace, input: body(req) }));
});

router.get("/uploads/:id", async (req, res) => {
  res.json({ upload: await getUploadSession({ user: req.user, uploadId: req.params.id }) });
});

router.post("/uploads/:id/complete", async (req, res) => {
  res.json(await completeUpload(req.user, req.params.id));
});

const tusDirectory = path.join(config.dataDir, "tus");
const tusStore = new FileStore({ directory: tusDirectory });
// @tus/server 2.x passes a WHATWG Request to hooks, so the Express request
// (and its authenticated user) is carried through AsyncLocalStorage instead.
const tusAuth = new AsyncLocalStorage();

function tusHeader(req, name) {
  return req?.headers?.get?.(name) ?? "";
}

function tusUser() {
  return tusAuth.getStore()?.user || null;
}

function tusError(status, code, message) {
  const error = new Error(message);
  error.status_code = status;
  error.body = JSON.stringify({ error: { code, message } });
  return error;
}

async function sessionForTus(uploadId) {
  if (!uploadId) return null;
  const session = await UploadSession.findById(uploadId).lean();
  if (!session) throw tusError(404, "UPLOAD_NOT_FOUND", "Upload session not found");
  const user = tusUser();
  if (!user || String(session.userId) !== String(user._id)) {
    throw tusError(403, "FORBIDDEN", "This upload belongs to another account");
  }
  if (session.expiresAt.getTime() < Date.now()) {
    throw tusError(410, "UPLOAD_EXPIRED", "Upload session expired");
  }
  return session;
}

const tusServer = new Server({
  path: "/api/uploads/tus",
  datastore: tusStore,
  maxSize: Math.min(config.maxUploadBytes, 1024 * 1024 * 1024),
  allowedOrigins: [config.clientOrigin, config.publicSiteUrl].filter(Boolean),
  namingFunction: (_req, metadata) => {
    const uploadId = metadata?.uploadId;
    if (!uploadId) throw tusError(400, "UPLOAD_ID_REQUIRED", "uploadId metadata is required");
    return uploadId;
  },
  onIncomingRequest: async (req, uploadId) => {
    if (["POST", "OPTIONS"].includes(req.method)) return;
    if (tusHeader(req, "x-requested-with") !== "subscript") throw tusError(403, "FORBIDDEN", "Missing CSRF header");
    await sessionForTus(uploadId);
  },
  onUploadCreate: async (req, upload) => {
    if (tusHeader(req, "x-requested-with") !== "subscript") throw tusError(403, "FORBIDDEN", "Missing CSRF header");
    const uploadId = upload.metadata?.uploadId;
    const session = await sessionForTus(uploadId);
    if (!session) throw tusError(400, "UPLOAD_ID_REQUIRED", "uploadId metadata is required");
    if (Number(upload.size) !== Number(session.sizeBytes)) {
      throw tusError(400, "UPLOAD_SIZE", "Upload size does not match the declared file");
    }
    if (session.status === "complete") throw tusError(409, "UPLOAD_DONE", "This upload already finished");
    if (!session.projectId && upload.metadata?.projectId) {
      const projectId = String(upload.metadata.projectId);
      const { Project } = await import("@subscript/shared/models");
      const project = await Project.findOne({ _id: projectId, workspaceId: session.workspaceId, deletedAt: null }).lean();
      if (!project) throw tusError(404, "PROJECT_NOT_FOUND", "Project not found");
      await UploadSession.updateOne({ _id: session._id }, { $set: { projectId } });
    }
    await UploadSession.updateOne(
      { _id: session._id, status: "pending" },
      { $set: { status: "uploading", startedAt: new Date() } }
    );
    return { metadata: { ...upload.metadata, uploadId: String(session._id) } };
  },
  onUploadFinish: async (_req, upload) => {
    const session = await UploadSession.findById(upload.metadata?.uploadId);
    if (!session) throw tusError(404, "UPLOAD_NOT_FOUND", "Upload session not found");
    try {
      await finalizeTusUpload({ session, tusFilePath: path.join(tusDirectory, String(upload.id)) });
    } catch (error) {
      await UploadSession.updateOne(
        { _id: session._id },
        { $set: { status: "failed", error: String(error.message || error).slice(0, 400) } }
      );
      throw tusError(Number(error.status) || 400, error.code || "UPLOAD_FAILED", error.message || "Upload failed");
    }
    return {};
  },
});

export function tusHandler(req, res) {
  if (!req.user) {
    res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Sign in to upload" } });
    return;
  }
  return tusAuth.run({ user: req.user }, () => tusServer.handle(req, res));
}

router.use(async (error, req, res, next) => {
  if (error?.status_code) {
    return res.status(error.status_code).type("application/json").send(error.body);
  }
  next(error);
});

export default router;

export async function requireUploadOwner(req, _res, next) {
  try {
    const upload = await UploadSession.findById(req.params.id).lean();
    if (!upload) throw notFound("Upload not found", "UPLOAD_NOT_FOUND");
    if (String(upload.userId) !== String(req.user._id)) throw forbidden();
    req.upload = upload;
    next();
  } catch (error) {
    next(error);
  }
}
