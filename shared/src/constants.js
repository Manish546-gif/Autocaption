export const ROLES = Object.freeze({
  SUPER_ADMIN: "super_admin",
  SUPPORT_ADMIN: "support_admin",
  EDITOR: "editor",
  CLIENT: "client",
});

export const ROLE_LIST = Object.values(ROLES);
export const ADMIN_ROLES = [ROLES.SUPER_ADMIN, ROLES.SUPPORT_ADMIN];

export const PERMISSIONS = Object.freeze({
  super_admin: ["*"],
  support_admin: [
    "admin.overview.read",
    "admin.users.read",
    "admin.users.suspend",
    "admin.jobs.read",
    "admin.jobs.retry",
    "admin.jobs.cancel",
    "admin.gifts.create",
    "admin.tickets.read",
    "admin.tickets.reply",
  ],
  editor: [
    "workspace.own",
    "projects.own",
    "clients.own",
    "billing.own",
    "gifts.send",
    "gifts.redeem",
    "referrals.own",
  ],
  client: ["review.token"],
});

export function can(role, permission) {
  const permissions = PERMISSIONS[role] || [];
  return permissions.includes("*") || permissions.includes(permission);
}

export const PROJECT_STATUS = Object.freeze({
  DRAFT: "draft",
  UPLOADING: "uploading",
  QUEUED: "queued",
  TRANSCRIBING: "transcribing",
  PREPARING: "preparing",
  READY: "ready",
  FAILED: "failed",
  ARCHIVED: "archived",
});

export const JOB_STATUS = Object.freeze({
  QUEUED: "queued",
  PROCESSING: "processing",
  READY: "ready",
  FAILED: "failed",
  CANCELLED: "cancelled",
});

export const JOB_TYPES = Object.freeze({
  TRANSCRIBE: "transcribe",
  EXPORT: "export",
  CLEANUP: "cleanup",
});

export const EXPORT_FORMATS = Object.freeze({
  MP4: "mp4",
  OVERLAY: "overlay",
  SRT: "srt",
});

export const EXPORT_STATUS = Object.freeze({
  QUEUED: "queued",
  PROCESSING: "processing",
  READY: "ready",
  FAILED: "failed",
  CANCELLED: "cancelled",
});

export const LANGUAGES = Object.freeze([
  { id: "hinglish", label: "Hinglish (Hindi + English)", sttCode: "hi" },
  { id: "hindi", label: "Hindi", sttCode: "hi" },
  { id: "english-in", label: "English (India)", sttCode: "en" },
  { id: "english-us", label: "English (US)", sttCode: "en" },
  { id: "tamil", label: "Tamil", sttCode: "ta" },
  { id: "telugu", label: "Telugu", sttCode: "te" },
  { id: "bengali", label: "Bengali", sttCode: "bn" },
  { id: "marathi", label: "Marathi", sttCode: "mr" },
]);

export const CAPTION_SCRIPTS = Object.freeze([
  { id: "roman", label: "Roman / Hinglish", description: "Hindi written in Latin letters" },
  { id: "native", label: "Native script", description: "Devanagari or the detected script" },
  { id: "english", label: "English", description: "Translate captions to English" },
]);

export const TOKEN_KINDS = Object.freeze({
  WELCOME: "welcome",
  PURCHASE: "purchase",
  GIFT_SENT: "gift_sent",
  GIFT_RECEIVED: "gift_received",
  REFERRAL: "referral",
  ADMIN_ADJUSTMENT: "admin_adjustment",
  RESERVE: "reserve",
  CHARGE: "charge",
  RELEASE: "release",
  REFUND: "refund",
  COUPON_BONUS: "coupon_bonus",
});

export const GIFT_STATUS = Object.freeze({
  SENT: "sent",
  REDEEMED: "redeemed",
  EXPIRED: "expired",
  REVOKED: "revoked",
});

export const ORDER_STATUS = Object.freeze({
  CREATED: "created",
  PAID: "paid",
  FAILED: "failed",
  REFUNDED: "refunded",
  CANCELLED: "cancelled",
});

export const REVIEW_STATUS = Object.freeze({
  PENDING: "pending",
  APPROVED: "approved",
  CHANGES_REQUESTED: "changes_requested",
});

export const LIMITS = Object.freeze({
  MAX_UPLOAD_BYTES: 1024 * 1024 * 1024,
  // Video duration is not capped: the 1 GB file size is the only upload limit
  // and long edits are billed by their real length. Timeline positions are
  // bounded by a generous sanity ceiling (24 hours), not by a 5 minute cap.
  MAX_TIMELINE_MS: 24 * 60 * 60 * 1000,
  MIN_PASSWORD_LENGTH: 8,
  MAX_PROJECT_TITLE: 120,
  MAX_CLIENT_NAME: 80,
  MAX_COMMENT: 1000,
  MAX_TRANSCRIPT_WORDS: 2500,
  REVIEW_LINK_DAYS: 7,
  MAX_EXPORT_WIDTH: 1920,
  DEFAULT_RETENTION_DAYS: 30,
  WELCOME_SECONDS: 20 * 60,
  SUPPORT_GIFT_LIMIT_SECONDS: 60 * 60,
  REFERRAL_REWARD_SECONDS: 30 * 60,
  MAX_EFFECT_SCENE_COUNT: 6,
});

export const ACCEPTED_UPLOAD_MIMES = Object.freeze([
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "video/x-m4v",
]);

export const ACCEPTED_EXTENSIONS = Object.freeze([".mp4", ".mov", ".webm", ".m4v"]);

export const RESOLUTIONS = Object.freeze({
  "1080p": { width: 1080, height: 1920, label: "1080 × 1920 (9:16)" },
  "1080p-landscape": { width: 1920, height: 1080, label: "1920 × 1080 (16:9)" },
  "1080p-square": { width: 1080, height: 1080, label: "1080 × 1080 (1:1)" },
  "720p": { width: 720, height: 1280, label: "720 × 1280 (9:16)" },
  "4k": { width: 2160, height: 3840, label: "2160 × 3840 (4K)" },
});

export const FILTER_OPTIONS = Object.freeze([
  { id: "recent", label: "Last edited" },
  { id: "created", label: "Newest first" },
  { id: "title", label: "Title A–Z" },
]);

export const SUPPORTED_CURRENCIES = Object.freeze(["INR"]);

export const EXPORT_FORMAT_META = Object.freeze({
  mp4: {
    label: "MP4 video",
    description: "Captioned video, ready to publish",
    tag: "H.264",
    overlaySafe: false,
  },
  overlay: {
    label: "Transparent overlay",
    description: "ProRes 4444 for compositing in Premiere or Resolve",
    tag: "PRORES 4444",
    overlaySafe: true,
  },
  srt: {
    label: "SRT subtitles",
    description: "Timed text for any video platform",
    tag: ".SRT",
    overlaySafe: true,
  },
});
