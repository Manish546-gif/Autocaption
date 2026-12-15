import mongoose from "mongoose";
import { ROLES, ROLE_LIST, PERMISSIONS, ADMIN_ROLES } from "../constants.js";
import { appendOnly, baseSchemaOptions, idField, registration, softDeleteFields } from "./helpers.js";

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    _id: idField,
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    passwordHash: { type: String, select: false },
    googleSub: { type: String, unique: true, sparse: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    role: { type: String, enum: ROLE_LIST, default: ROLES.EDITOR, index: true },
    status: { type: String, enum: ["active", "suspended", "deleted"], default: "active", index: true },
    emailVerified: { type: Boolean, default: false },
    acceptedTermsAt: { type: Date, default: null },
    tokenVersion: { type: Number, default: 0 },
    referralCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
    referredBy: { type: String, default: null, index: true },
    suspendedReason: { type: String, default: null },
    lastLoginAt: { type: Date, default: null },
    ...softDeleteFields(),
  },
  baseSchemaOptions
);

userSchema.index({ role: 1, status: 1, createdAt: -1 });

const profileSchema = new Schema(
  {
    _id: idField,
    userId: { type: String, required: true, unique: true },
    studioName: { type: String, trim: true, maxlength: 80, default: "" },
    avatarUrl: { type: String, default: null },
    timezone: { type: String, default: "Asia/Kolkata", maxlength: 60 },
    currency: { type: String, default: "INR", enum: ["INR"] },
    notificationPrefs: {
      emailJobReady: { type: Boolean, default: true },
      emailReview: { type: Boolean, default: true },
      emailBilling: { type: Boolean, default: true },
      emailMarketing: { type: Boolean, default: false },
    },
    ...softDeleteFields(),
  },
  baseSchemaOptions
);

const sessionSchema = new Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    refreshTokenHash: { type: String, required: true, unique: true },
    userAgent: { type: String, default: "", maxlength: 300 },
    ipHash: { type: String, default: null },
    expiresAt: { type: Date, required: true },
    revokedAt: { type: Date, default: null },
    lastUsedAt: { type: Date, default: Date.now },
  },
  baseSchemaOptions
);
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const passwordResetSchema = new Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  baseSchemaOptions
);
passwordResetSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const roleSchema = new Schema(
  {
    _id: idField,
    key: { type: String, required: true, unique: true, enum: ROLE_LIST },
    name: { type: String, required: true },
    permissions: { type: [String], default: [] },
    description: { type: String, default: "" },
  },
  baseSchemaOptions
);

const auditLogSchema = new Schema(
  {
    _id: idField,
    actorId: { type: String, default: null, index: true },
    actorRole: { type: String, default: null },
    action: { type: String, required: true, maxlength: 80, index: true },
    entityType: { type: String, required: true, maxlength: 60, index: true },
    entityId: { type: String, default: null, index: true },
    reason: { type: String, default: null, maxlength: 500 },
    metadata: { type: Schema.Types.Mixed, default: {} },
    ipHash: { type: String, default: null },
    userAgent: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false, minimize: false, timestamps: { createdAt: false, updatedAt: false } }
);
auditLogSchema.index({ createdAt: -1 });
appendOnly(auditLogSchema, "audit_logs");

export const User = registration("User", userSchema, "users");
export const Profile = registration("Profile", profileSchema, "profiles");
export const Session = registration("Session", sessionSchema, "sessions");
export const PasswordReset = registration("PasswordReset", passwordResetSchema, "password_resets");
export const Role = registration("Role", roleSchema, "roles");
export const AuditLog = registration("AuditLog", auditLogSchema, "audit_logs");

export const ROLE_SEED = ROLE_LIST.map((key) => ({
  key,
  name: key.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase()),
  permissions: PERMISSIONS[key],
  description: ADMIN_ROLES.includes(key) ? "Administrative role" : "Product role",
}));
