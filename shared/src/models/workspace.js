import mongoose from "mongoose";
import { baseSchemaOptions, idField, registration, softDeleteFields } from "./helpers.js";

const { Schema } = mongoose;

const workspaceSchema = new Schema(
  {
    _id: idField,
    ownerId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    plan: { type: String, enum: ["trial", "starter", "studio"], default: "trial" },
    // incremented by the token ledger service inside a transaction; this is the
    // write conflict point that serialises ledger mutations per workspace.
    ledgerVersion: { type: Number, default: 0 },
    settings: {
      defaultLanguage: { type: String, default: "hinglish" },
      defaultScript: { type: String, enum: ["roman", "native", "english"], default: "roman" },
      captionFontFamily: { type: String, default: "Inter Tight" },
      retentionNotice: { type: Boolean, default: true },
    },
    trialGrantedAt: { type: Date, default: null },
    ...softDeleteFields(),
  },
  baseSchemaOptions
);

const clientSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, default: "", lowercase: true, trim: true, maxlength: 254 },
    company: { type: String, default: "", trim: true, maxlength: 80 },
    notes: { type: String, default: "", maxlength: 1000 },
    customWords: { type: [String], default: [] },
    brandStyleId: { type: String, default: null },
    archived: { type: Boolean, default: false },
    projectCount: { type: Number, default: 0 },
    ...softDeleteFields(),
  },
  baseSchemaOptions
);
clientSchema.index({ workspaceId: 1, name: 1 });
clientSchema.index({ workspaceId: 1, archived: 1, createdAt: -1 });

const settingSchema = new Schema(
  {
    _id: idField,
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, default: null },
    description: { type: String, default: "" },
    updatedBy: { type: String, default: null },
  },
  baseSchemaOptions
);

export const Workspace = registration("Workspace", workspaceSchema, "workspaces");
export const Client = registration("Client", clientSchema, "clients");
export const Setting = registration("Setting", settingSchema, "settings");

export const DEFAULT_SETTINGS = Object.freeze({
  supportGiftLimitSeconds: 60 * 60,
  referralRewardSeconds: 30 * 60,
  videoRetentionDays: 30,
  reviewLinkDays: 7,
  welcomeSeconds: 20 * 60,
});
