import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { User, Session } from "@subscript/shared/models";
import { config, cookieNames } from "./config.js";
import { AppError, forbidden, unauthorized } from "./errors.js";

export const hashToken = (value) => crypto.createHash("sha256").update(String(value)).digest("hex");

export function signAccessToken(user) {
  return jwt.sign(
    { sub: user._id, role: user.role, ver: Number(user.tokenVersion || 0) },
    config.sessionSecret,
    { expiresIn: config.accessTokenTtlSeconds, issuer: "subscript", audience: "subscript-web" }
  );
}

export function verifyAccessToken(token) {
  try {
    return jwt.verify(token, config.sessionSecret, { issuer: "subscript", audience: "subscript-web" });
  } catch {
    return null;
  }
}

export function setAuthCookies(res, { accessToken, refreshToken }) {
  const base = {
    httpOnly: true,
    secure: config.isProduction,
    sameSite: "lax",
    path: "/",
  };
  res.cookie(cookieNames.access, accessToken, {
    ...base,
    maxAge: config.accessTokenTtlSeconds * 1000,
  });
  res.cookie(cookieNames.refresh, refreshToken, {
    ...base,
    maxAge: config.refreshTokenTtlDays * 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookies(res) {
  const base = { httpOnly: true, secure: config.isProduction, sameSite: "lax", path: "/" };
  res.clearCookie(cookieNames.access, base);
  res.clearCookie(cookieNames.refresh, base);
}

export async function createSession(user, req, res) {
  const refreshToken = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + config.refreshTokenTtlDays * 24 * 60 * 60 * 1000);
  const session = await Session.create({
    userId: user._id,
    refreshTokenHash: hashToken(refreshToken),
    userAgent: String(req.get("user-agent") || "").slice(0, 300),
    ipHash: req.ip ? hashToken(req.ip).slice(0, 32) : null,
    expiresAt,
  });
  const accessToken = signAccessToken(user);
  setAuthCookies(res, { accessToken, refreshToken });
  return session;
}

export async function expireAllSessions(userId) {
  await Session.updateMany({ userId, revokedAt: null }, { $set: { revokedAt: new Date() } });
}

export const authOptional = async function authOptional(req, _res, next) {
  try {
    const token = req.cookies?.[cookieNames.access];
    if (token) {
      const payload = verifyAccessToken(token);
      if (payload) {
        const user = await User.findById(payload.sub).lean();
        if (
          user &&
          user.status === "active" &&
          !user.deletedAt &&
          Number(user.tokenVersion || 0) === Number(payload.ver || 0)
        ) {
          req.user = user;
        }
      }
    }
    next();
  } catch (error) {
    next(error);
  }
};

export function requireAuth(req, _res, next) {
  if (!req.user) return next(unauthorized());
  next();
}

const ROLE_ORDER = ["editor", "support_admin", "super_admin"];

export function requireRole(...roles) {
  return function roleGuard(req, _res, next) {
    if (!req.user) return next(unauthorized());
    if (!roles.includes(req.user.role)) return next(forbidden());
    next();
  };
}

export function requireAdmin(req, _res, next) {
  if (!req.user) return next(unauthorized());
  if (!["support_admin", "super_admin"].includes(req.user.role)) return next(forbidden());
  next();
}

export function requireSuperAdmin(req, _res, next) {
  if (!req.user) return next(unauthorized());
  if (req.user.role !== "super_admin") return next(forbidden("Super admin access required"));
  next();
}

export function roleAtLeast(role, required) {
  return ROLE_ORDER.indexOf(role) >= ROLE_ORDER.indexOf(required);
}

export function assertSameOrigin(req) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return;
  if (req.path.startsWith("/api/uploads/tus")) return;
  if (req.path === "/api/payments/webhook") return;
  const origin = req.get("origin");
  const allowed = new Set([config.clientOrigin, config.publicSiteUrl].filter(Boolean));
  if (origin && !allowed.has(origin)) {
    throw forbidden("Cross-origin request blocked");
  }
  const requestedWith = req.get("x-requested-with");
  if (requestedWith !== "subscript") {
    throw forbidden("Missing CSRF header");
  }
}

const limiterMessage = (message) => ({
  error: { code: "RATE_LIMITED", message },
});

/**
 * Production limits are fixed. In the test environment they are lifted, but a
 * test can opt into a small limit through the matching environment variable so
 * the limiter itself can be exercised.
 */
function rateLimitFor(name, productionLimit) {
  if (!config.isTest) return productionLimit;
  const raw = Number(process.env[name]);
  return Number.isFinite(raw) && raw > 0 ? raw : 10000;
}

export const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: rateLimitFor("RATE_LIMIT_AUTH_PER_MINUTE", 12),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: limiterMessage("Too many sign-in attempts. Wait a minute and try again."),
});

export const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: rateLimitFor("RATE_LIMIT_REGISTER_PER_HOUR", 20),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: limiterMessage("Too many accounts created from this address."),
});

export const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: rateLimitFor("RATE_LIMIT_UPLOAD_PER_HOUR", 30),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: limiterMessage("Upload limit reached. Try again later."),
});

export const redeemLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: rateLimitFor("RATE_LIMIT_REDEEM_PER_MINUTE", 8),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: limiterMessage("Too many redemption attempts."),
});

export const reviewLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: rateLimitFor("RATE_LIMIT_REVIEW_PER_MINUTE", 40),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: limiterMessage("Too many review requests."),
});

export const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: rateLimitFor("RATE_LIMIT_CONTACT_PER_HOUR", 5),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: limiterMessage("Too many messages. Try again later."),
});

export function assertWorkspace(user, workspaceId) {
  if (!user || user.role === "client") throw forbidden();
  if (!workspaceId) throw new AppError(400, "WORKSPACE_REQUIRED", "Workspace is required");
  return workspaceId;
}
