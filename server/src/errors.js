import { logger } from "./logger.js";

export class AppError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.expected = true;
  }
}

export const badRequest = (message, details, code = "BAD_REQUEST") =>
  new AppError(400, code, message, details);
export const unauthorized = (message = "Sign in to continue", code = "UNAUTHORIZED") =>
  new AppError(401, code, message);
export const forbidden = (message = "You do not have access to this resource", code = "FORBIDDEN") =>
  new AppError(403, code, message);
export const notFound = (message = "Not found", code = "NOT_FOUND") => new AppError(404, code, message);
export const conflict = (message, code = "CONFLICT") => new AppError(409, code, message);
export const paymentRequired = (message, code = "TOKENS_INSUFFICIENT") =>
  new AppError(402, code, message);
export const tooMany = (message = "Too many requests. Try again shortly.") =>
  new AppError(429, "RATE_LIMITED", message);
export const serverError = (message = "Something went wrong") =>
  new AppError(500, "INTERNAL_ERROR", message);

export function asyncHandler(fn) {
  return function wrapped(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export function notFoundHandler(req, res) {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: `No route for ${req.method} ${req.path}` },
  });
}

export function errorHandler(error, req, res, _next) {
  const status = Number(error.status) || 500;
  const code = error.code || (status === 500 ? "INTERNAL_ERROR" : "REQUEST_FAILED");
  const isProduction = process.env.NODE_ENV === "production";
  if (status >= 500) {
    logger.error("http.error", {
      requestId: req.id || null,
      method: req.method,
      path: req.originalUrl?.split("?")[0] || req.path,
      status,
      code,
      message: error.message,
      stack: error.stack,
    });
  }
  if (res.headersSent) return;
  res.status(status).json({
    error: {
      code,
      message:
        status >= 500 && isProduction
          ? "Something went wrong on our side. Try again."
          : error.message || "Request failed",
      ...(error.details ? { details: error.details } : {}),
      ...(!isProduction && status >= 500 && error.stack ? { stack: error.stack.split("\n").slice(0, 4) } : {}),
    },
  });
}
