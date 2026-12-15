import mongoose from "mongoose";
import { PROJECT_STATUS } from "../constants.js";
import { CAPTION_RENDERERS, DEFAULT_STYLE } from "../templates.js";
import { baseSchemaOptions, idField, registration, softDeleteFields } from "./helpers.js";

const { Schema } = mongoose;

const styleSubSchema = new Schema(
  {
    templateId: { type: String, default: "editorial" },
    renderer: { type: String, enum: CAPTION_RENDERERS, default: DEFAULT_STYLE.renderer },
    fontFamily: { type: String, default: "Inter Tight" },
    customFontName: { type: String, default: "" },
    customFontFamily: { type: String, default: "" },
    customFontData: { type: String, default: "" },
    fontWeight: { type: Number, default: 600 },
    fontSize: { type: Number, default: 58 },
    textColor: { type: String, default: "#FFFFFF" },
    activeColor: { type: String, default: "#FFFFFF" },
    activeTextColor: { type: String, default: "#222222" },
    boxColor: { type: String, default: "#FFFFFF" },
    boxEnabled: { type: Boolean, default: true },
    uppercase: { type: Boolean, default: false },
    italic: { type: Boolean, default: false },
    letterSpacing: { type: Number, default: -0.01 },
    lineHeight: { type: Number, default: 1.05 },
    wordsPerLine: { type: Number, default: 5 },
    maxLines: { type: Number, default: 2 },
    maxWidth: { type: Number, default: 0.8 },
    aspectRatio: { type: String, default: "portrait" },
    position: { type: String, default: "bottom" },
    offset: { type: Number, default: 0.14 },
    positionX: { type: Number, default: 0 },
    positionY: { type: Number, default: 0 },
    rotation: { type: Number, default: 0 },
    scale: { type: Number, default: 1 },
    skewX: { type: Number, default: 0 },
    tiltX: { type: Number, default: 0 },
    tiltY: { type: Number, default: 0 },
    align: { type: String, default: "center" },
    background: { type: String, default: "none" },
    backgroundColor: { type: String, default: "#FFFFFF" },
    backgroundOpacity: { type: Number, default: 0.9 },
    canvasBackground: { type: String, enum: ["original", "green", "blue", "black", "transparent"], default: "original" },
    strokeWidth: { type: Number, default: 0 },
    strokeColor: { type: String, default: "#111111" },
    strokeLayers: { type: Schema.Types.Mixed, default: () => [] },
    shadow: { type: Boolean, default: true },
    textOpacity: { type: Number, default: 1 },
    blendMode: { type: String, default: "normal" },
    effectId: { type: String, default: "boxHighlight" },
    effectSettings: { type: Schema.Types.Mixed, default: () => ({ ...DEFAULT_STYLE.effectSettings }) },
    presetId: { type: String, default: null },
    presetSeed: { type: Number, default: 0 },
    effectLayers: { type: Schema.Types.Mixed, default: null },
    sceneEffects: { type: Schema.Types.Mixed, default: () => ({ ...DEFAULT_STYLE.sceneEffects }) },
    emphasisWords: { type: [String], default: [] },
    safeArea: { type: String, default: "none" },
  },
  { _id: false }
);

const projectSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    clientId: { type: String, default: null, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    status: {
      type: String,
      enum: Object.values(PROJECT_STATUS),
      default: PROJECT_STATUS.DRAFT,
      index: true,
    },
    language: { type: String, default: "hinglish" },
    script: { type: String, enum: ["roman", "native", "english"], default: "roman" },
    templateId: { type: String, default: "editorial" },
    style: { type: styleSubSchema, default: () => ({ ...DEFAULT_STYLE }) },
    context: { type: String, default: "", maxlength: 600 },
    uploadId: { type: String, default: null },
    durationMs: { type: Number, default: 0 },
    thumbnailKey: { type: String, default: null },
    lastEditedAt: { type: Date, default: Date.now },
    transcriptVersion: { type: Number, default: 0 },
    editorVersion: { type: Number, default: 0 },
    overlays: { type: [Schema.Types.Mixed], default: [] },
    layoutRanges: { type: [Schema.Types.Mixed], default: [] },
    wordCount: { type: Number, default: 0 },
    failure: { type: Schema.Types.Mixed, default: null },
    archivedAt: { type: Date, default: null },
    ...softDeleteFields(),
  },
  baseSchemaOptions
);
projectSchema.index({ workspaceId: 1, deletedAt: 1, lastEditedAt: -1 });
projectSchema.index({ workspaceId: 1, status: 1, lastEditedAt: -1 });
projectSchema.index({ workspaceId: 1, clientId: 1, deletedAt: 1 });

const videoSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    projectId: { type: String, required: true, index: true },
    uploadId: { type: String, default: null, index: true },
    storageKey: { type: String, required: true, unique: true },
    originalName: { type: String, required: true, maxlength: 200 },
    mime: { type: String, required: true, maxlength: 100 },
    sizeBytes: { type: Number, required: true },
    durationMs: { type: Number, default: 0 },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    status: { type: String, enum: ["uploading", "processing", "ready", "failed", "deleted"], default: "uploading", index: true },
    retentionDeleteAt: { type: Date, default: null, index: true },
    deletedAt: { type: Date, default: null },
  },
  baseSchemaOptions
);
videoSchema.index({ workspaceId: 1, projectId: 1 });

const transcriptSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    projectId: { type: String, required: true, unique: true },
    language: { type: String, default: "hinglish" },
    script: { type: String, enum: ["roman", "native", "english"], default: "roman" },
    captions: { type: [Schema.Types.Mixed], default: [] },
    version: { type: Number, default: 0 },
    wordCount: { type: Number, default: 0 },
    captionCount: { type: Number, default: 0 },
    provider: { type: String, default: "mock" },
    averageConfidence: { type: Number, default: 0 },
    updatedBy: { type: String, default: null },
  },
  baseSchemaOptions
);

const templateSchema = new Schema(
  {
    _id: idField,
    key: { type: String, required: true, unique: true },
    name: { type: String, required: true, maxlength: 60 },
    description: { type: String, default: "", maxlength: 200 },
    category: { type: String, default: "Editorial", maxlength: 40 },
    defaults: { type: Schema.Types.Mixed, default: {} },
    effects: { type: [String], default: [] },
    active: { type: Boolean, default: true },
    sort: { type: Number, default: 0 },
    builtin: { type: Boolean, default: false },
  },
  baseSchemaOptions
);
templateSchema.index({ active: 1, sort: 1 });

const styleSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    clientId: { type: String, default: null, index: true },
    name: { type: String, required: true, maxlength: 80 },
    templateId: { type: String, default: "editorial" },
    settings: { type: Schema.Types.Mixed, default: {} },
    isBrandStyle: { type: Boolean, default: false },
    createdBy: { type: String, default: null },
  },
  baseSchemaOptions
);
styleSchema.index({ workspaceId: 1, clientId: 1, name: 1 });

export const Project = registration("Project", projectSchema, "projects");
export const Video = registration("Video", videoSchema, "videos");
export const Transcript = registration("Transcript", transcriptSchema, "transcripts");
export const Template = registration("Template", templateSchema, "templates");
export const Style = registration("Style", styleSchema, "styles");
