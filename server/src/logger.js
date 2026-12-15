import { config } from "./config.js";

/**
 * Structured logging.
 *
 * In production every line is a single JSON object so a log aggregator can
 * index `level`, `event`, `requestId` and the rest without a parser. In
 * development the same payload is printed in a compact, human-readable form.
 */
function write(level, event, fields = {}) {
  const payload = {
    time: new Date().toISOString(),
    level,
    event,
    ...fields,
  };
  if (config.isProduction) {
    const line = JSON.stringify(payload);
    if (level === "error") process.stderr.write(`${line}\n`);
    else process.stdout.write(`${line}\n`);
    return;
  }
  const extra = Object.entries(fields)
    .filter(([key]) => key !== "error")
    .map(([key, value]) => `${key}=${typeof value === "object" ? JSON.stringify(value) : value}`)
    .join(" ");
  const suffix = extra ? ` ${extra}` : "";
  const line = `[${payload.time}] ${level.toUpperCase().padEnd(5)} ${event}${suffix}`;
  if (level === "error") process.stderr.write(`${line}\n`);
  else process.stdout.write(`${line}\n`);
}

export const logger = {
  info: (event, fields) => write("info", event, fields),
  warn: (event, fields) => write("warn", event, fields),
  error: (event, fields) => write("error", event, fields),
};

/**
 * Express middleware that logs one line per completed request.
 */
export function requestLogger(req, res, next) {
  const startedAt = process.hrtime.bigint();
  res.on("finish", () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
    write(res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info", "http.request", {
      requestId: req.id || null,
      method: req.method,
      path: req.originalUrl?.split("?")[0] || req.path,
      status: res.statusCode,
      durationMs: Math.round(durationMs * 100) / 100,
      userId: req.user?.id || req.user?._id || null,
    });
  });
  next();
}
