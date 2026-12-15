import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { withTransaction } from "@subscript/shared/db";
import { Profile, Session, User, Workspace, PasswordReset, Referral } from "@subscript/shared/models";
import { ROLES } from "@subscript/shared/constants";
import { config } from "../config.js";
import { AppError, badRequest, unauthorized } from "../errors.js";
import { hashToken } from "../security.js";
import { googleProvider } from "../providers/google.js";
import { creditWelcome } from "./ledger.js";
import { notifyUser } from "./notify.js";
import { emailTemplates, sendEmail } from "./email.js";
import { getWorkspaceContext } from "./access.js";
import { unreadCount } from "./notify.js";

const BCRYPT_ROUNDS = 12;

export const hashPassword = (plain) => bcrypt.hash(plain, BCRYPT_ROUNDS);
export const verifyPassword = (plain, hash) => (hash ? bcrypt.compare(plain, hash) : Promise.resolve(false));

export function publicUser(user) {
  if (!user) return null;
  return {
    id: String(user._id || user.id),
    email: user.email,
    name: user.name,
    role: user.role,
    status: user.status,
    emailVerified: Boolean(user.emailVerified),
    referralCode: user.referralCode,
    createdAt: user.createdAt,
    lastLoginAt: user.lastLoginAt,
  };
}

export function referralCodeFor(name) {
  const base = String(name || "EDITOR")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6)
    .padEnd(3, "X");
  return `${base}${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

async function uniqueReferralCode(name) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const code = referralCodeFor(name);
    const exists = await User.exists({ referralCode: code });
    if (!exists) return code;
  }
  throw new AppError(500, "REFERRAL_CODE_FAILED", "Could not allocate a referral code");
}

async function createIdentity({ name, email, passwordHash = null, googleSub = null, emailVerified = false, acceptedTermsAt = null, referralCode = null, _req = null }) {
  const code = await uniqueReferralCode(name);
  let referrer = null;
  if (referralCode) {
    referrer = await User.findOne({ referralCode: String(referralCode).trim().toUpperCase(), status: "active", deletedAt: null });
    if (referrer && referrer.email === email) {
      throw badRequest("You cannot use your own referral code", undefined, "REFERRAL_SELF");
    }
    if (!referrer) throw badRequest("Referral code not found", undefined, "REFERRAL_INVALID");
  }

  let created;
  await withTransaction(async (session) => {
    const [user] = await User.create(
      [
        {
          name,
          email,
          passwordHash,
          ...(googleSub ? { googleSub } : {}),
          emailVerified,
          acceptedTermsAt: acceptedTermsAt || new Date(),
          referralCode: code,
          referredBy: referrer?._id || null,
          role: ROLES.EDITOR,
        },
      ],
      { session }
    );
    await Profile.create([{ userId: user._id, studioName: "" }], { session });
    await Workspace.create([{ ownerId: user._id, name: `${name.split(" ")[0] || "Your"} studio` }], { session });
    if (referrer) {
      await Referral.create(
        [
          {
            referrerUserId: referrer._id,
            referredUserId: user._id,
            code: referrer.referralCode,
            status: "pending",
          },
        ],
        { session }
      );
    }
    created = user;
  });

  const workspace = await Workspace.findOne({ ownerId: created._id });
  await creditWelcome(workspace._id);
  await notifyUser({
    userId: created._id,
    workspaceId: workspace._id,
    type: "welcome",
    title: "Welcome to SUBSCRIPT",
    body: "20 free minutes are in your balance. Upload your first reel to begin.",
    link: "/app/new",
    email: emailTemplates.welcome({ name, siteUrl: config.publicSiteUrl }),
  });
  return { user: created, workspace, referrer };
}

export async function register({ name, email, password, referralCode, req, res }) {
  const existing = await User.findOne({ email });
  if (existing) throw badRequest("An account with this email already exists", undefined, "EMAIL_IN_USE");
  const passwordHash = await hashPassword(password);
  const { user } = await createIdentity({
    name,
    email,
    passwordHash,
    acceptedTermsAt: new Date(),
    referralCode,
    req,
  });
  const { createSession } = await import("../security.js");
  await createSession(user, req, res);
  await claimPendingGifts(user);
  return user;
}

export async function login({ email, password, req, res }) {
  const user = await User.findOne({ email, deletedAt: null }).select("+passwordHash");
  if (!user || !user.passwordHash) throw unauthorized("Email or password is incorrect", "INVALID_CREDENTIALS");
  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) throw unauthorized("Email or password is incorrect", "INVALID_CREDENTIALS");
  if (user.status === "suspended") {
    throw new AppError(403, "ACCOUNT_SUSPENDED", "This account is suspended. Contact support.");
  }
  if (user.status !== "active") throw unauthorized("Email or password is incorrect", "INVALID_CREDENTIALS");
  user.lastLoginAt = new Date();
  await user.save();
  const { createSession } = await import("../security.js");
  await createSession(user, req, res);
  await claimPendingGifts(user);
  return user;
}

/**
 * Attach gifts addressed to this email to the account that just signed in, so
 * "Gifts received" keeps working for a recipient who signed up after the gift
 * was sent. Best effort: a failure here must never block the sign-in.
 */
async function claimPendingGifts(user) {
  try {
    const { claimGiftForUser } = await import("./gifts.js");
    await claimGiftForUser(user);
  } catch {
    // The received list still matches on the email address.
  }
}

export async function loginWithGoogle({ credential, req, res }) {
  const profile = await googleProvider().verify(credential);
  let user = await User.findOne({ googleSub: profile.sub, deletedAt: null }).select("+passwordHash");
  if (!user) {
    user = await User.findOne({ email: profile.email, deletedAt: null }).select("+passwordHash");
    if (user) {
      if (!user.googleSub) {
        user.googleSub = profile.sub;
        await user.save();
      }
    } else {
      const created = await createIdentity({
        name: profile.name,
        email: profile.email,
        googleSub: profile.sub,
        emailVerified: true,
        acceptedTermsAt: new Date(),
        req,
      });
      user = created.user;
    }
  }
  if (user.status === "suspended") {
    throw new AppError(403, "ACCOUNT_SUSPENDED", "This account is suspended. Contact support.");
  }
  if (user.status !== "active") throw unauthorized("This account cannot sign in", "INVALID_CREDENTIALS");
  user.lastLoginAt = new Date();
  await user.save();
  const { createSession } = await import("../security.js");
  await createSession(user, req, res);
  await claimPendingGifts(user);
  return user;
}

export async function requestPasswordReset({ email }) {
  const user = await User.findOne({ email, deletedAt: null, status: "active" });
  if (!user) return { sent: false };
  const token = crypto.randomBytes(32).toString("base64url");
  await PasswordReset.create({
    userId: user._id,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + 60 * 60 * 1000),
  });
  const link = `${config.publicSiteUrl}/reset-password?token=${encodeURIComponent(token)}`;
  const result = await sendEmail({ to: email, ...emailTemplates.reset({ name: user.name, link }) });
  return { sent: result.status === "sent", provider: result.provider };
}

export async function resetPassword({ token, password }) {
  const record = await PasswordReset.findOne({
    tokenHash: hashToken(token),
    usedAt: null,
    expiresAt: { $gt: new Date() },
  });
  if (!record) throw badRequest("This reset link is invalid or has expired", undefined, "RESET_INVALID");
  const user = await User.findById(record.userId);
  if (!user || user.deletedAt) throw badRequest("This reset link is invalid", undefined, "RESET_INVALID");
  user.passwordHash = await hashPassword(password);
  user.tokenVersion += 1;
  await user.save();
  record.usedAt = new Date();
  await record.save();
  await Session.updateMany({ userId: user._id, revokedAt: null }, { $set: { revokedAt: new Date() } });
  return { ok: true };
}

export async function changePassword({ user, currentPassword, password }) {
  const fresh = await User.findById(user._id).select("+passwordHash");
  if (fresh.passwordHash) {
    const valid = await verifyPassword(currentPassword, fresh.passwordHash);
    if (!valid) throw badRequest("Current password is incorrect", undefined, "PASSWORD_INCORRECT");
  }
  fresh.passwordHash = await hashPassword(password);
  fresh.tokenVersion += 1;
  await fresh.save();
  await Session.updateMany({ userId: fresh._id, revokedAt: null }, { $set: { revokedAt: new Date() } });
  return fresh;
}

export async function referralSummary(user) {
  return import("./referrals.js").then((module) => module.referralConfig(user));
}

export function serializeWorkspace(workspace) {
  if (!workspace) return null;
  return {
    id: workspace._id,
    name: workspace.name,
    plan: workspace.plan,
    settings: workspace.settings,
    createdAt: workspace.createdAt,
  };
}

export async function mePayload(user) {
  const [{ workspace, profile, balanceSeconds, reservedSeconds }, unread] = await Promise.all([
    getWorkspaceContext(user),
    unreadCount(user._id),
  ]);
  return {
    user: publicUser(user),
    workspace: serializeWorkspace(workspace),
    profile: profile
      ? {
          studioName: profile.studioName || "",
          timezone: profile.timezone,
          currency: profile.currency,
          notificationPrefs: profile.notificationPrefs,
        }
      : null,
    balanceSeconds,
    reservedSeconds,
    unreadNotifications: unread,
  };
}

export async function refreshSession({ token, req, res }) {
  if (!token) throw unauthorized("Session expired. Sign in again.", "SESSION_EXPIRED");
  const session = await Session.findOne({
    refreshTokenHash: hashToken(token),
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  });
  if (!session) throw unauthorized("Session expired. Sign in again.", "SESSION_EXPIRED");
  const user = await User.findOne({ _id: session.userId, status: "active", deletedAt: null }).lean();
  if (!user) throw unauthorized("Session expired. Sign in again.", "SESSION_EXPIRED");
  const rotated = await Session.findOneAndUpdate(
    { _id: session._id, revokedAt: null },
    { $set: { revokedAt: new Date(), lastUsedAt: new Date() } },
    { returnDocument: "after" }
  );
  if (!rotated) throw unauthorized("Session already rotated. Sign in again.", "SESSION_ROTATED");
  const { createSession } = await import("../security.js");
  await createSession(user, req, res);
  return user;
}

export async function logoutSession({ token }) {
  if (!token) return { ok: true };
  await Session.updateOne(
    { refreshTokenHash: hashToken(token), revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );
  return { ok: true };
}

export async function updateProfile(user, input) {
  const userUpdate = {};
  if (input.name !== undefined) userUpdate.name = input.name;
  if (Object.keys(userUpdate).length) {
    await User.updateOne({ _id: user._id }, { $set: userUpdate });
  }
  const profileUpdate = {};
  if (input.studioName !== undefined) profileUpdate.studioName = input.studioName;
  if (input.timezone !== undefined) profileUpdate.timezone = input.timezone;
  if (input.notificationPrefs !== undefined) profileUpdate.notificationPrefs = input.notificationPrefs;
  if (Object.keys(profileUpdate).length) {
    await Profile.updateOne({ userId: user._id }, { $set: profileUpdate }, { upsert: true });
  }
  const fresh = await User.findById(user._id).lean();
  return mePayload(fresh);
}

export async function deleteAccount(user, { password, res }) {
  const fresh = await User.findById(user._id).select("+passwordHash");
  if (fresh.passwordHash) {
    const valid = await verifyPassword(password, fresh.passwordHash);
    if (!valid) throw badRequest("Password is incorrect", undefined, "PASSWORD_INCORRECT");
  }
  const workspace = await Workspace.findOne({ ownerId: user._id });
  fresh.status = "deleted";
  fresh.deletedAt = new Date();
  fresh.tokenVersion += 1;
  fresh.email = `deleted+${fresh._id}@subscript.invalid`;
  fresh.passwordHash = undefined;
  fresh.set("googleSub", undefined);
  await fresh.save();
  await Session.updateMany({ userId: user._id, revokedAt: null }, { $set: { revokedAt: new Date() } });
  await Profile.updateOne({ userId: user._id }, { $set: { deletedAt: new Date() } });
  if (workspace) {
    await Workspace.updateOne(
      { _id: workspace._id },
      { $set: { deletedAt: new Date(), name: "Deleted workspace" } }
    );
  }
  const { clearAuthCookies } = await import("../security.js");
  clearAuthCookies(res);
  return { ok: true };
}
