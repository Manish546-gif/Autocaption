import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { LIMITS } from "../constants.js";

const MOCK_PROVIDERS = ["mock", "local", "none"];

function bool(value, fallback = false) {
  if (value === undefined || value === null || value === "") return fallback;
  return ["1", "true", "yes", "on"].includes(String(value).toLowerCase());
}

export function loadConfig(env = process.env, { rootDir = process.cwd() } = {}) {
  const nodeEnv = env.NODE_ENV || "development";
  const isProduction = nodeEnv === "production";
  const isTest = nodeEnv === "test";

  const config = {
    nodeEnv,
    isProduction,
    isTest,
    port: Number(env.PORT || 3001),
    clientOrigin: env.CLIENT_ORIGIN || "http://localhost:5173",
    publicSiteUrl: env.PUBLIC_SITE_URL || env.CLIENT_ORIGIN || "http://localhost:5173",
    sessionSecret: env.SESSION_SECRET || "dev-only-insecure-session-secret-change-me-please",
    accessTokenTtlSeconds: Number(env.ACCESS_TOKEN_TTL || 900),
    refreshTokenTtlDays: Number(env.REFRESH_TOKEN_TTL_DAYS || 30),
    mongoUri: env.MONGODB_URI || "",
    mongoDb: env.MONGODB_DB || "subscript",
    autoSeedDemo: bool(env.SEED_DEMO, false),
    queueDriver: env.QUEUE_DRIVER || (isProduction ? "bullmq" : "local"),
    redisUrl: env.REDIS_URL || "",
    storageProvider: env.STORAGE_PROVIDER || (isProduction ? "r2" : "local"),
    dataDir: path.resolve(rootDir, env.DATA_DIR || "./server/.data"),
    // The size cap is a hard limit: an env var may tighten it but never raise
    // it past the published 1 GB ceiling. Video duration is not capped — a
    // long edit is billed by its actual length, not rejected.
    maxUploadBytes: Math.min(
      Number(env.MAX_UPLOAD_BYTES || LIMITS.MAX_UPLOAD_BYTES),
      LIMITS.MAX_UPLOAD_BYTES
    ),
    // How long the API waits for the tus finalisation (ffprobe + storage move)
    // to finish before it tells the browser to retry.
    uploadFinalizeTimeoutMs: Math.max(1_000, Number(env.UPLOAD_FINALIZE_TIMEOUT_MS || 60_000)),
    retentionDays: Number(env.VIDEO_RETENTION_DAYS || 30),
    r2: {
      accountId: env.R2_ACCOUNT_ID || "",
      accessKeyId: env.R2_ACCESS_KEY_ID || "",
      secretAccessKey: env.R2_SECRET_ACCESS_KEY || "",
      bucket: env.R2_BUCKET || "",
      endpoint: env.R2_ENDPOINT || "",
    },
    sttProvider: env.STT_PROVIDER || (isProduction ? "assemblyai" : "mock"),
    assemblyAiKey: env.ASSEMBLYAI_API_KEY || "",
    assemblyAiBase: env.ASSEMBLYAI_API_BASE || "https://api.assemblyai.com",
    assemblyAiSpeechModels: env.ASSEMBLYAI_SPEECH_MODELS || "assemblyai-stt-3-7,universal-2",
    assemblyAiPollMs: Number(env.ASSEMBLYAI_POLL_MS || 2000),
    translationProvider: env.TRANSLATION_PROVIDER || "none",
    translationApiKey: env.TRANSLATION_API_KEY || "",
    translationBaseUrl: env.TRANSLATION_BASE_URL || "https://api.openai.com/v1",
    translationModel: env.TRANSLATION_MODEL || "gpt-4o-mini",
    paymentsProvider: env.PAYMENTS_PROVIDER || (isProduction ? "razorpay" : "mock"),
    razorpay: {
      keyId: env.RAZORPAY_KEY_ID || "",
      keySecret: env.RAZORPAY_KEY_SECRET || "",
      webhookSecret: env.RAZORPAY_WEBHOOK_SECRET || "",
      currency: env.RAZORPAY_CURRENCY || "INR",
    },
    emailProvider: env.EMAIL_PROVIDER || (isProduction ? "resend" : "mock"),
    resendApiKey: env.RESEND_API_KEY || "",
    emailFrom: env.EMAIL_FROM || "SUBSCRIPT <captions@example.com>",
    googleAuthProvider: env.GOOGLE_AUTH_PROVIDER || (isProduction ? "google" : "mock"),
    googleClientId: env.GOOGLE_CLIENT_ID || "",
    googleClientSecret: env.GOOGLE_CLIENT_SECRET || "",
    remotionBrowserExecutable: env.REMOTION_BROWSER_EXECUTABLE || "",
    remotionConcurrency: Number(env.REMOTION_CONCURRENCY || 1),
    workerPollMs: Number(env.WORKER_POLL_MS || 1500),
  };

  // Local dev convenience: keep the pipeline usable until a real key is added.
  // Production still refuses to boot without AssemblyAI credentials below.
  if (!isProduction && config.sttProvider === "assemblyai" && (!config.assemblyAiKey || /^YOUR_/i.test(config.assemblyAiKey))) {
    console.warn("[config] ASSEMBLYAI_API_KEY is not set; falling back to the mock transcription provider in development.");
    config.sttProvider = "mock";
  }

  if (config.isProduction) {
    const problems = [];
    if (!env.MONGODB_URI) problems.push("MONGODB_URI");
    if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 32) problems.push("SESSION_SECRET (32+ chars)");
    if (!env.CLIENT_ORIGIN || !env.PUBLIC_SITE_URL) problems.push("CLIENT_ORIGIN and PUBLIC_SITE_URL");
    if (!config.mongoUri.startsWith("mongodb")) problems.push("MONGODB_URI must be a mongodb:// or mongodb+srv:// URI");
    for (const key of ["storageProvider", "sttProvider", "paymentsProvider", "emailProvider", "googleAuthProvider", "queueDriver"]) {
      if (MOCK_PROVIDERS.includes(config[key])) problems.push(`${key} must be a real provider`);
    }
    if (config.queueDriver !== "bullmq") problems.push("QUEUE_DRIVER must be bullmq");
    if (!config.redisUrl) problems.push("REDIS_URL");
    if (config.storageProvider === "r2" && !(config.r2.bucket && config.r2.endpoint && config.r2.accessKeyId && config.r2.secretAccessKey)) {
      problems.push("R2_BUCKET, R2_ENDPOINT, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY");
    }
    if (config.sttProvider === "assemblyai" && !config.assemblyAiKey) problems.push("ASSEMBLYAI_API_KEY");
    if (config.paymentsProvider === "razorpay" && !(config.razorpay.keyId && config.razorpay.keySecret && config.razorpay.webhookSecret)) {
      problems.push("RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET");
    }
    if (config.emailProvider === "resend" && !config.resendApiKey) problems.push("RESEND_API_KEY");
    if (config.googleAuthProvider === "google" && !config.googleClientId) problems.push("GOOGLE_CLIENT_ID");
    if (problems.length) {
      throw new Error(`Refusing to start in production. Missing or invalid: ${problems.join(", ")}`);
    }
    if (config.sessionSecret.startsWith("dev-only")) {
      throw new Error("Refusing to start in production with the development session secret");
    }
  }

  fs.mkdirSync(config.dataDir, { recursive: true });
  return config;
}

export function signFileUrl({ secret, key, expiresAt }) {
  return crypto.createHmac("sha256", secret).update(`${key}:${expiresAt}`).digest("hex");
}

export function verifyFileSignature({ secret, key, expiresAt, signature }) {
  if (!key || !expiresAt || !signature) return false;
  if (Number(expiresAt) * 1000 < Date.now()) return false;
  const expected = signFileUrl({ secret, key, expiresAt });
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export const PIPELINE_STAGES = Object.freeze([
  "queued",
  "uploading",
  "transcribing",
  "preparing",
  "rendering",
  "ready",
]);
