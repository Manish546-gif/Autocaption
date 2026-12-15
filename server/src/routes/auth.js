import { Router } from "express";
import {
  registerSchema,
  loginSchema,
  googleSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  profileUpdateSchema,
  deleteAccountSchema,
} from "@subscript/shared";
import { config, cookieNames } from "../config.js";
import { authLimiter, registerLimiter, requireAuth } from "../security.js";
import { validate, body } from "../middleware/validate.js";
import { publicUser } from "../services/auth.js";
import {
  register,
  login,
  loginWithGoogle,
  requestPasswordReset,
  resetPassword,
  changePassword,
  mePayload,
  refreshSession,
  logoutSession,
  updateProfile,
  deleteAccount,
} from "../services/auth.js";
import { clearAuthCookies } from "../security.js";

const router = Router();

router.get("/google/config", (req, res) => {
  res.json({
    provider: config.googleAuthProvider,
    clientId: config.googleAuthProvider === "google" ? config.googleClientId : null,
    mock: config.googleAuthProvider === "mock",
  });
});

router.post("/register", registerLimiter, validate(registerSchema), async (req, res) => {
  const user = await register({ ...body(req), req, res });
  res.status(201).json(await mePayload(user));
});

router.post("/login", authLimiter, validate(loginSchema), async (req, res) => {
  const user = await login({ ...body(req), req, res });
  res.json(await mePayload(user));
});

router.post("/google", authLimiter, validate(googleSchema), async (req, res) => {
  const user = await loginWithGoogle({ ...body(req), req, res });
  res.json(await mePayload(user));
});

router.post("/refresh", async (req, res) => {
  const user = await refreshSession({ token: req.cookies?.[cookieNames.refresh], req, res });
  res.json({ user: publicUser(user) });
});

router.post("/logout", async (req, res) => {
  await logoutSession({ token: req.cookies?.[cookieNames.refresh] });
  clearAuthCookies(res);
  res.json({ ok: true });
});

router.post("/forgot-password", authLimiter, validate(forgotPasswordSchema), async (req, res) => {
  const result = await requestPasswordReset(body(req));
  res.json({ ok: true, sent: result.sent });
});

router.post("/reset-password", authLimiter, validate(resetPasswordSchema), async (req, res) => {
  await resetPassword(body(req));
  res.json({ ok: true });
});

router.get("/me", async (req, res) => {
  if (!req.user) return res.json({ user: null });
  res.json(await mePayload(req.user));
});

router.patch("/profile", requireAuth, validate(profileUpdateSchema), async (req, res) => {
  res.json(await updateProfile(req.user, body(req)));
});

router.post("/profile/password", requireAuth, validate(changePasswordSchema), async (req, res) => {
  await changePassword({ user: req.user, ...body(req) });
  clearAuthCookies(res);
  res.json({ ok: true, reauthRequired: true });
});

router.post("/profile/delete", requireAuth, validate(deleteAccountSchema), async (req, res) => {
  const result = await deleteAccount(req.user, { ...body(req), res });
  res.json(result);
});

export default router;
