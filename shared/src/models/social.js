import mongoose from "mongoose";
import { REVIEW_STATUS } from "../constants.js";
import { appendOnly, baseSchemaOptions, idField, registration } from "./helpers.js";

const { Schema } = mongoose;

const reviewLinkSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    projectId: { type: String, required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true, index: true },
    revokedAt: { type: Date, default: null },
    approvalStatus: { type: String, enum: Object.values(REVIEW_STATUS), default: REVIEW_STATUS.PENDING },
    viewCount: { type: Number, default: 0 },
    lastViewedAt: { type: Date, default: null },
    allowDownload: { type: Boolean, default: false },
    createdBy: { type: String, default: null },
    decisionNote: { type: String, default: null, maxlength: 1000 },
    decidedBy: { type: String, default: null, maxlength: 80 },
    decidedAt: { type: Date, default: null },
  },
  baseSchemaOptions
);
reviewLinkSchema.index({ projectId: 1, revokedAt: 1, createdAt: -1 });

const commentSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    projectId: { type: String, required: true, index: true },
    reviewLinkId: { type: String, required: true, index: true },
    timestampMs: { type: Number, required: true, min: 0 },
    authorName: { type: String, required: true, maxlength: 80 },
    authorEmail: { type: String, default: "", maxlength: 254 },
    body: { type: String, required: true, maxlength: 1000 },
    resolved: { type: Boolean, default: false },
  },
  baseSchemaOptions
);
commentSchema.index({ reviewLinkId: 1, createdAt: -1 });

const notificationSchema = new Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    workspaceId: { type: String, default: null, index: true },
    type: { type: String, required: true, maxlength: 60 },
    title: { type: String, required: true, maxlength: 120 },
    body: { type: String, default: "", maxlength: 500 },
    link: { type: String, default: null, maxlength: 300 },
    readAt: { type: Date, default: null },
    emailSentAt: { type: Date, default: null },
  },
  baseSchemaOptions
);
notificationSchema.index({ userId: 1, readAt: 1, createdAt: -1 });

const ticketReplySchema = new Schema(
  {
    _id: idField,
    authorId: { type: String, default: null },
    authorRole: { type: String, default: "user" },
    body: { type: String, required: true, maxlength: 4000 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false, versionKey: false }
);

const ticketSchema = new Schema(
  {
    _id: idField,
    userId: { type: String, default: null, index: true },
    workspaceId: { type: String, default: null, index: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    name: { type: String, required: true, maxlength: 80 },
    subject: { type: String, required: true, maxlength: 120 },
    message: { type: String, required: true, maxlength: 4000 },
    category: { type: String, default: "other", enum: ["billing", "captions", "upload", "account", "other"] },
    status: { type: String, enum: ["open", "pending", "resolved", "closed"], default: "open", index: true },
    priority: { type: String, enum: ["low", "normal", "high"], default: "normal" },
    replies: { type: [ticketReplySchema], default: [] },
  },
  baseSchemaOptions
);
ticketSchema.index({ status: 1, createdAt: -1 });

const announcementSchema = new Schema(
  {
    _id: idField,
    title: { type: String, required: true, maxlength: 120 },
    body: { type: String, required: true, maxlength: 2000 },
    level: { type: String, enum: ["info", "warning", "success"], default: "info" },
    active: { type: Boolean, default: true, index: true },
    startsAt: { type: Date, default: null },
    endsAt: { type: Date, default: null },
    createdBy: { type: String, default: null },
  },
  baseSchemaOptions
);

const flagSchema = new Schema(
  {
    _id: idField,
    key: { type: String, required: true, unique: true },
    enabled: { type: Boolean, default: false },
    description: { type: String, default: "", maxlength: 200 },
    updatedBy: { type: String, default: null },
  },
  baseSchemaOptions
);

const emailLogSchema = new Schema(
  {
    _id: idField,
    to: { type: String, required: true, index: true },
    subject: { type: String, required: true, maxlength: 200 },
    template: { type: String, required: true, maxlength: 80 },
    provider: { type: String, required: true },
    status: { type: String, enum: ["sent", "failed", "queued"], default: "queued", index: true },
    error: { type: String, default: null },
    messageId: { type: String, default: null },
  },
  baseSchemaOptions
);
emailLogSchema.index({ createdAt: -1 });

const activitySchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    userId: { type: String, default: null },
    type: { type: String, required: true, maxlength: 60 },
    message: { type: String, required: true, maxlength: 300 },
    entityType: { type: String, default: null },
    entityId: { type: String, default: null },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false, minimize: false, timestamps: { createdAt: false, updatedAt: false } }
);
activitySchema.index({ workspaceId: 1, createdAt: -1 });
appendOnly(activitySchema, "activity");

export const ReviewLink = registration("ReviewLink", reviewLinkSchema, "review_links");
export const Comment = registration("Comment", commentSchema, "comments");
export const Notification = registration("Notification", notificationSchema, "notifications");
export const Ticket = registration("Ticket", ticketSchema, "tickets");
export const Announcement = registration("Announcement", announcementSchema, "announcements");
export const FeatureFlag = registration("FeatureFlag", flagSchema, "feature_flags");
export const EmailLog = registration("EmailLog", emailLogSchema, "emails");
export const Activity = registration("Activity", activitySchema, "activity");
