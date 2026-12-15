import mongoose from "mongoose";
import { JOB_STATUS, JOB_TYPES, EXPORT_FORMATS, EXPORT_STATUS } from "../constants.js";
import { baseSchemaOptions, idField, registration } from "./helpers.js";

const { Schema } = mongoose;

const jobSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    projectId: { type: String, default: null, index: true },
    type: { type: String, enum: Object.values(JOB_TYPES), required: true, index: true },
    status: { type: String, enum: Object.values(JOB_STATUS), default: JOB_STATUS.QUEUED, index: true },
    stage: { type: String, default: "queued", maxlength: 60 },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    error: {
      code: { type: String, default: null },
      message: { type: String, default: null },
      detail: { type: String, default: null },
    },
    attempts: { type: Number, default: 0 },
    maxAttempts: { type: Number, default: 3 },
    priority: { type: Number, default: 0 },
    payload: { type: Schema.Types.Mixed, default: {} },
    reservationId: { type: String, default: null, index: true },
    runAfter: { type: Date, default: Date.now },
    lockedBy: { type: String, default: null },
    lockedAt: { type: Date, default: null },
    queuedAt: { type: Date, default: Date.now },
    startedAt: { type: Date, default: null },
    completedAt: { type: Date, default: null },
    createdBy: { type: String, default: null },
    adminNote: { type: String, default: null },
  },
  baseSchemaOptions
);
jobSchema.index({ status: 1, runAfter: 1, priority: -1, queuedAt: 1 });
jobSchema.index({ workspaceId: 1, createdAt: -1 });
jobSchema.index({ projectId: 1, type: 1, createdAt: -1 });

const uploadSessionSchema = new Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    workspaceId: { type: String, required: true, index: true },
    projectId: { type: String, default: null, index: true },
    filename: { type: String, required: true, maxlength: 200 },
    mime: { type: String, required: true, maxlength: 100 },
    sizeBytes: { type: Number, required: true },
    tusId: { type: String, default: null, index: true },
    status: {
      type: String,
      enum: ["pending", "uploading", "complete", "failed", "expired"],
      default: "pending",
      index: true,
    },
    storageKey: { type: String, default: null },
    bytesReceived: { type: Number, default: 0 },
    durationMs: { type: Number, default: 0 },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true, index: true },
    completedAt: { type: Date, default: null },
    error: { type: String, default: null },
  },
  baseSchemaOptions
);
uploadSessionSchema.index({ workspaceId: 1, createdAt: -1 });

const exportSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    projectId: { type: String, required: true, index: true },
    format: { type: String, enum: Object.values(EXPORT_FORMATS), required: true },
    resolution: { type: String, default: "1080p" },
    quality: { type: String, enum: ["draft", "standard", "high"], default: "standard" },
    fps: { type: Number, enum: [24, 30, 60], default: 30 },
    status: { type: String, enum: Object.values(EXPORT_STATUS), default: EXPORT_STATUS.QUEUED, index: true },
    storageKey: { type: String, default: null },
    sizeBytes: { type: Number, default: 0 },
    cacheKey: { type: String, default: null },
    jobId: { type: String, default: null, index: true },
    createdBy: { type: String, default: null },
    progress: { type: Number, default: 0 },
    error: { code: { type: String, default: null }, message: { type: String, default: null } },
    completedAt: { type: Date, default: null },
    downloadCount: { type: Number, default: 0 },
  },
  baseSchemaOptions
);
exportSchema.index({ workspaceId: 1, projectId: 1, createdAt: -1 });
exportSchema.index({ projectId: 1, format: 1, resolution: 1, status: 1 });

export const Job = registration("Job", jobSchema, "jobs");
export const UploadSession = registration("UploadSession", uploadSessionSchema, "upload_sessions");
export const ExportRecord = registration("Export", exportSchema, "exports");
