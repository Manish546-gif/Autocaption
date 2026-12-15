import { z } from "zod";
import { EFFECT_LAYER_SCHEMA } from "./effects/presets.js";
import { LIMITS, EXPORT_FORMATS, LANGUAGES, CAPTION_SCRIPTS, ADMIN_ROLES } from "./constants.js";
import { CAPTION_RENDERERS } from "./templates.js";

export const idSchema = z.string().trim().min(3).max(80);
export const emailSchema = z.preprocess(
  (value) => (typeof value === "string" ? value.trim().toLowerCase() : value),
  z.email().max(254)
);
export const passwordSchema = z
  .string()
  .min(LIMITS.MIN_PASSWORD_LENGTH, `Use at least ${LIMITS.MIN_PASSWORD_LENGTH} characters`)
  .max(128);
export const nameSchema = z.string().trim().min(1).max(80);
export const freeText = (max) => z.string().trim().max(max);

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().trim().max(120).optional(),
  sort: z.string().trim().max(40).optional(),
});

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  acceptedTerms: z.literal(true, { error: "Accept the terms to continue" }),
  referralCode: z.string().trim().max(24).optional(),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
});

export const googleSchema = z.object({
  credential: z.string().min(10).max(8192),
});

export const forgotPasswordSchema = z.object({ email: emailSchema });

export const resetPasswordSchema = z.object({
  token: z.string().min(16).max(256),
  password: passwordSchema,
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  password: passwordSchema,
});

export const profileUpdateSchema = z.object({
  name: nameSchema.optional(),
  studioName: z.string().trim().max(80).optional(),
  timezone: z.string().trim().max(60).optional(),
  notificationPrefs: z
    .object({
      emailJobReady: z.boolean().optional(),
      emailReview: z.boolean().optional(),
      emailBilling: z.boolean().optional(),
      emailMarketing: z.boolean().optional(),
    })
    .optional(),
});

export const deleteAccountSchema = z.object({
  password: z.string().min(1).max(128),
  confirm: z.literal("DELETE", { error: "Type DELETE to confirm" }),
});

export const workspaceUpdateSchema = z.object({
  name: z.string().trim().min(1).max(80).optional(),
  settings: z
    .object({
      defaultLanguage: z.string().trim().max(30).optional(),
      defaultScript: z.enum(["roman", "native", "english"]).optional(),
      captionFontFamily: z.string().trim().max(60).optional(),
      retentionNotice: z.boolean().optional(),
    })
    .optional(),
});

export const clientCreateSchema = z.object({
  name: nameSchema,
  email: z.union([emailSchema, z.literal("")]).optional(),
  company: z.string().trim().max(80).optional(),
  notes: freeText(1000).optional(),
});

export const clientUpdateSchema = clientCreateSchema.partial().extend({
  archived: z.boolean().optional(),
});

export const customWordsSchema = z.object({
  words: z.array(z.string().trim().min(2).max(60)).max(100),
});

export const languageIds = LANGUAGES.map((language) => language.id);
export const scriptIds = CAPTION_SCRIPTS.map((script) => script.id);

export const projectCreateSchema = z.object({
  title: z.string().trim().min(1).max(LIMITS.MAX_PROJECT_TITLE),
  clientId: z.union([idSchema, z.literal(""), z.null()]).optional(),
  language: z.enum(languageIds).default("hinglish"),
  script: z.enum(scriptIds).default("roman"),
  templateId: z.string().trim().max(40).default("editorial"),
  context: freeText(600).optional(),
  uploadId: z.union([idSchema, z.null()]).optional(),
});

export const projectUpdateSchema = z.object({
  title: z.string().trim().min(1).max(LIMITS.MAX_PROJECT_TITLE).optional(),
  clientId: z.union([idSchema, z.literal(""), z.null()]).optional(),
  templateId: z.string().trim().max(40).optional(),
  language: z.enum(languageIds).optional(),
  script: z.enum(scriptIds).optional(),
  status: z.enum(["archived", "ready"]).optional(),
});

export const effectSettingsSchema = z.object({
  intensity: z.number().min(0).max(3).default(1),
  speed: z.number().min(0.2).max(3).default(1),
});

export const sceneEffectsSchema = z.object({
  progressBar: z.boolean().default(false),
  shapes: z.boolean().default(false),
  stickers: z.boolean().default(false),
  lottie: z.boolean().default(false),
  zoomOnKeyword: z.boolean().default(false),
  textBehindSpeaker: z.boolean().default(false),
  transition: z.enum(["none", "fade", "slide", "wipe"]).default("fade"),
});

export const styleSchema = z.object({
  templateId: z.string().trim().max(40),
  renderer: z.enum(CAPTION_RENDERERS).default("native"),
  whitestairTheme: z.record(z.string(), z.unknown()).nullable().default(null),
  fontFamily: z.string().trim().min(1).max(80),
  customFontName: z.string().trim().max(120).default(""),
  customFontFamily: z.string().trim().max(80).default(""),
  customFontData: z
    .string()
    .max(2_800_000)
    .refine(
      (value) => !value || /^data:[^;,]*;base64,(d09GMg|d09GRg|T1RUTw|AAEAAA|dHJ1ZQ)/.test(value),
      { message: "Upload a WOFF2, WOFF, TTF or OTF font" }
    )
    .default(""),
  fontWeight: z.number().int().min(300).max(900),
  fontSize: z.number().min(24).max(120),
  textColor: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6}|transparent)$/i),
  activeColor: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6}|transparent)$/i),
  activeTextColor: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6}|transparent)$/i),
  boxColor: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6}|transparent)$/i),
  boxEnabled: z.boolean(),
  uppercase: z.boolean(),
  italic: z.boolean(),
  letterSpacing: z.number().min(-0.08).max(0.2),
  lineHeight: z.number().min(0.8).max(1.8),
  wordsPerLine: z.number().int().min(1).max(10),
  maxLines: z.number().int().min(1).max(4),
  maxWidth: z.number().min(0.4).max(1),
  aspectRatio: z.enum(["portrait", "landscape", "square"]),
  position: z.enum(["top", "center", "bottom"]),
  offset: z.number().min(0).max(0.45),
  positionX: z.number().min(-40).max(40),
  positionY: z.number().min(-40).max(40),
  rotation: z.number().min(-180).max(180),
  scale: z.number().min(0.25).max(2.5),
  skewX: z.number().min(-45).max(45),
  tiltX: z.number().min(-80).max(80),
  tiltY: z.number().min(-80).max(80),
  align: z.enum(["left", "center", "right"]),
  background: z.enum(["none", "band", "full"]),
  backgroundColor: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i),
  backgroundOpacity: z.number().min(0).max(1),
  canvasBackground: z.enum(["original", "green", "blue", "black", "transparent"]).default("original"),
  strokeWidth: z.number().min(0).max(12),
  strokeColor: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i),
  strokeLayers: z.array(z.object({
    width: z.number().min(0).max(12),
    color: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i),
  })).max(4),
  shadow: z.boolean(),
  textOpacity: z.number().min(0).max(1),
  blendMode: z.enum(["normal", "screen", "multiply", "overlay", "difference", "lighten"]),
  effectId: z.string().trim().max(40),
  effectSettings: effectSettingsSchema,
  presetId: z.union([z.string().trim().max(60), z.null()]).default(null),
  presetSeed: z.number().int().min(0).max(2147483647).default(0),
  effectLayers: z.array(EFFECT_LAYER_SCHEMA).max(8).nullable().default(null),
  sceneEffects: sceneEffectsSchema,
  emphasisWords: z.array(z.string().trim().max(60)).max(30),
  safeArea: z.enum(["none", "tiktok", "reels", "shorts"]),
});

const scopedStyleOverrideSchema = styleSchema.pick({
  fontFamily: true,
  fontWeight: true,
  fontSize: true,
  textColor: true,
  activeColor: true,
  activeTextColor: true,
  boxColor: true,
  boxEnabled: true,
  uppercase: true,
  italic: true,
  letterSpacing: true,
  lineHeight: true,
  maxWidth: true,
  aspectRatio: true,
  position: true,
  offset: true,
  positionX: true,
  positionY: true,
  rotation: true,
  scale: true,
  skewX: true,
  tiltX: true,
  tiltY: true,
  align: true,
  background: true,
  backgroundColor: true,
  backgroundOpacity: true,
  strokeWidth: true,
  strokeColor: true,
  strokeLayers: true,
  shadow: true,
  textOpacity: true,
  blendMode: true,
  effectId: true,
  effectSettings: true,
  presetId: true,
  presetSeed: true,
  effectLayers: true,
  sceneEffects: true,
  emphasisWords: true,
  safeArea: true,
}).partial();

export const wordSchema = z.object({
  id: z.string().trim().max(80),
  text: z.string().max(120),
  startMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
  endMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
  confidence: z.number().min(0).max(1).optional(),
  edited: z.boolean().optional(),
  emphasis: z.boolean().optional(),
  templateId: z.string().trim().max(40).optional(),
  chunkWordsPerLine: z.number().int().min(1).max(10).optional(),
  layoutId: z.string().trim().max(40).optional(),
  chunkStyleOverride: scopedStyleOverrideSchema.optional(),
  styleOverride: scopedStyleOverrideSchema.optional(),
});

export const captionSchema = z.object({
  id: z.string().trim().max(80),
  startMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
  endMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
  templateId: z.string().trim().max(40).optional(),
  words: z.array(wordSchema).min(1).max(40),
  styleOverride: scopedStyleOverrideSchema.optional(),
  lineOverrides: z.record(z.string(), scopedStyleOverrideSchema).default({}),
});

export const overlaySchema = z.object({
  id: z.string().trim().min(1).max(80),
  type: z.enum(["text", "emoji", "sound"]),
  text: z.string().trim().max(500).default(""),
  emoji: z.string().trim().max(32).default(""),
  assetUrl: z.string().url().max(2048).optional(),
  license: z.string().trim().max(300).default(""),
  startMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
  endMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
  x: z.number().min(0).max(100).default(50),
  y: z.number().min(0).max(100).default(50),
  scale: z.number().min(0.1).max(5).default(1),
  rotation: z.number().min(-180).max(180).default(0),
  transition: z.enum(["none", "fade", "slide", "wipe"]).default("fade"),
  colorMap: z.record(z.string(), z.string().max(32)).default({}),
  volume: z.number().min(0).max(1).default(1),
  style: scopedStyleOverrideSchema.default({}),
}).refine((overlay) => overlay.endMs > overlay.startMs, {
  message: "Overlay end time must be after its start time",
  path: ["endMs"],
});

export const captionsSchema = z
  .array(captionSchema)
  .max(4000)
  .refine(
    (captions) =>
      captions.every((caption) =>
        caption.words.every((word) => word.endMs >= word.startMs)
      ),
    { message: "Word timings must end after they start" }
  );

export const transcriptUpdateSchema = z.object({
  captions: captionsSchema,
  version: z.number().int().min(0).optional(),
  language: z.enum(languageIds).optional(),
  script: z.enum(scriptIds).optional(),
});

export const editorUpdateSchema = z.object({
  captions: captionsSchema,
  style: styleSchema,
  overlays: z.array(overlaySchema).max(100).default([]),
  layoutRanges: z.array(z.object({
    id: z.string().trim().min(1).max(80),
    startMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
    endMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
    layoutId: z.string().trim().min(1).max(40),
  })).max(500).default([]),
  version: z.number().int().min(0),
  language: z.enum(languageIds).optional(),
  script: z.enum(scriptIds).optional(),
});

const customEditorPresetSchema = z.object({
  id: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(60),
  style: styleSchema.partial(),
  savedAt: z.string().trim().max(40).optional(),
});

export const editorPreferencesSchema = z.object({
  favorites: z.array(z.string().trim().min(1).max(60)).max(500),
  customPresets: z.array(customEditorPresetSchema).max(100),
});

export const findReplaceSchema = z
  .object({
    find: z.string().min(1).max(120),
    replace: z.string().max(120).default(""),
    caseSensitive: z.boolean().default(false),
    wholeWord: z.boolean().default(false),
  })
  .refine((data) => data.find.trim().length > 0, { message: "Enter text to find" });

export const styleCreateSchema = z.object({
  name: z.string().trim().min(1).max(80),
  clientId: z.union([idSchema, z.null()]).optional(),
  templateId: z.string().trim().max(40),
  settings: styleSchema.partial().optional(),
  isBrandStyle: z.boolean().default(false),
});

export const styleUpdateSchema = styleCreateSchema.partial();

export const uploadSessionSchema = z.object({
  filename: z.string().trim().min(1).max(200),
  mime: z.string().trim().min(3).max(100),
  sizeBytes: z.number().int().min(1).max(LIMITS.MAX_UPLOAD_BYTES),
  projectId: z.union([idSchema, z.null()]).optional(),
});

export const uploadCompleteSchema = z.object({
  durationMs: z.number().int().min(1).optional(),
  width: z.number().int().min(1).max(10000).optional(),
  height: z.number().int().min(1).max(10000).optional(),
});

export const exportCreateSchema = z.object({
  format: z.enum(Object.values(EXPORT_FORMATS)),
  resolution: z.enum(["720p", "1080p", "1080p-landscape", "1080p-square", "4k"]).default("1080p"),
  quality: z.enum(["draft", "standard", "high"]).default("standard"),
  fps: z.union([z.literal(24), z.literal(30), z.literal(60)]).default(30),
});

export const orderCreateSchema = z.object({
  packId: idSchema,
  kind: z.enum(["tokens", "gift"]).default("tokens"),
  couponCode: z.string().trim().max(40).optional(),
});

export const couponValidateSchema = z.object({
  code: z.string().trim().min(2).max(40),
  packId: idSchema,
});

export const giftCreateSchema = z.object({
  packId: idSchema,
  recipientEmail: emailSchema,
  recipientName: z.string().trim().max(80).optional(),
  message: freeText(280).optional(),
  couponCode: z.string().trim().max(40).optional(),
});

export const giftFromBalanceSchema = z.object({
  recipientEmail: emailSchema,
  recipientName: z.string().trim().max(80).optional(),
  minutes: z.number().int().min(1).max(600),
  message: freeText(280).optional(),
});

export const giftRedeemSchema = z.object({
  code: z.string().trim().min(4).max(80),
});

export const adminGiftSchema = z.object({
  recipientEmail: emailSchema.optional(),
  recipientUserIds: z.array(idSchema).max(50).optional(),
  minutes: z.number().int().min(1).max(600),
  reason: z.string().trim().min(3).max(500),
  expiresInDays: z.number().int().min(1).max(365).default(30),
});

export const reviewLinkCreateSchema = z.object({
  expiresInDays: z.number().int().min(1).max(30).default(LIMITS.REVIEW_LINK_DAYS),
  allowDownload: z.boolean().default(false),
});

export const reviewCommentSchema = z.object({
  authorName: z.string().trim().min(1).max(80),
  authorEmail: z.union([emailSchema, z.literal("")]).optional(),
  body: z.string().trim().min(1).max(LIMITS.MAX_COMMENT),
  timestampMs: z.number().int().min(0).max(LIMITS.MAX_TIMELINE_MS),
});

export const reviewDecisionSchema = z.object({
  decision: z.enum(["approved", "changes_requested"]),
  note: freeText(1000).optional(),
  authorName: z.string().trim().max(80).optional(),
});

export const ticketCreateSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: emailSchema,
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(4000),
  category: z.enum(["billing", "captions", "upload", "account", "other"]).default("other"),
});

export const ticketReplySchema = z.object({
  body: z.string().trim().min(1).max(4000),
});

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: emailSchema,
  message: z.string().trim().min(10).max(3000),
  topic: z.enum(["sales", "support", "partnership", "press"]).default("support"),
});

export const notificationReadSchema = z.object({
  ids: z.array(idSchema).max(100).default([]),
  all: z.boolean().default(false),
});

export const adminUserUpdateSchema = z.object({
  name: nameSchema.optional(),
  status: z.enum(["active", "suspended"]).optional(),
  role: z.enum(["editor", "support_admin", "super_admin"]).optional(),
  reason: z.string().trim().min(3).max(500).optional(),
});

export const adminTokenAdjustSchema = z.object({
  deltaSeconds: z
    .number()
    .int()
    .min(-360000)
    .max(360000)
    .refine((value) => value !== 0, { message: "Enter a non-zero amount" }),
  reason: z.string().trim().min(3).max(500),
});

export const adminJobActionSchema = z.object({
  reason: z.string().trim().max(500).optional(),
});

export const packSchema = z.object({
  minutes: z.number().int().min(1).max(100000),
  pricePaise: z.number().int().min(0).max(100000000),
  badge: z.string().trim().max(40).optional(),
  description: z.string().trim().max(160).optional(),
  kind: z.enum(["tokens", "gift"]).default("tokens"),
  active: z.boolean().default(true),
  sort: z.number().int().min(0).max(1000).default(0),
});

export const couponSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{3,40}$/, "Use letters, numbers, dash or underscore"),
  type: z.enum(["percentage", "fixed"]),
  value: z.number().int().min(1).max(100000000),
  minOrderPaise: z.number().int().min(0).max(100000000).default(0),
  maxDiscountPaise: z.number().int().min(0).max(100000000).optional(),
  maxRedemptions: z.number().int().min(1).max(1000000).default(1000),
  perUserLimit: z.number().int().min(1).max(100).default(1),
  startsAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date().optional(),
  active: z.boolean().default(true),
  description: z.string().trim().max(160).optional(),
});

export const templateSchema = z.object({
  key: z.string().trim().min(2).max(40),
  name: z.string().trim().min(1).max(60),
  description: z.string().trim().max(200).optional(),
  category: z.string().trim().max(40).optional(),
  defaults: z.record(z.string(), z.unknown()).optional(),
  effects: z.array(z.string().trim().max(40)).max(20).optional(),
  active: z.boolean().default(true),
  sort: z.number().int().min(0).max(1000).default(0),
});

export const announcementSchema = z.object({
  title: z.string().trim().min(1).max(120),
  body: z.string().trim().min(1).max(2000),
  level: z.enum(["info", "warning", "success"]).default("info"),
  active: z.boolean().default(true),
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().optional(),
});

export const featureFlagSchema = z.object({
  key: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_.-]{2,60}$/, "Use lowercase letters, numbers, dot, dash or underscore"),
  enabled: z.boolean(),
  description: z.string().trim().max(200).optional(),
});

export const adminOrderRefundSchema = z.object({
  reason: z.string().trim().min(3).max(500),
});

export const adminTicketReplySchema = z.object({
  body: z.string().trim().min(1).max(4000),
  status: z.enum(["open", "pending", "resolved", "closed"]).optional(),
});

export const adminRoleSchema = z.enum(ADMIN_ROLES);

export function formatZodError(error) {
  const issues = error?.issues || [];
  const details = issues.map((issue) => ({
    path: (issue.path || []).join("."),
    message: issue.message,
  }));
  return {
    code: "VALIDATION_ERROR",
    message: details[0]?.message || "Invalid input",
    details,
  };
}

export function parseOrThrow(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) {
    const formatted = formatZodError(result.error);
    const error = new Error(formatted.message);
    error.status = 400;
    error.code = formatted.code;
    error.details = formatted.details;
    throw error;
  }
  return result.data;
}
