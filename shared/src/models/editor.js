import mongoose from "mongoose";
import { baseSchemaOptions, idField, registration } from "./helpers.js";

const { Schema } = mongoose;

const editorPreferenceSchema = new Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    workspaceId: { type: String, required: true, index: true },
    favorites: { type: [String], default: [] },
    customPresets: { type: [Schema.Types.Mixed], default: [] },
    localStorageImportedAt: { type: Date, default: null },
  },
  baseSchemaOptions
);
editorPreferenceSchema.index({ workspaceId: 1, userId: 1 }, { unique: true });

export const EditorPreference = registration(
  "EditorPreference",
  editorPreferenceSchema,
  "editorPreferences"
);
