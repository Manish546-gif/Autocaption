import { parseCookie } from "cookie";
import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { OAuth2Client } from "google-auth-library";
import { type Express, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { jwtVerify, SignJWT } from "jose";
import bcrypt from "bcryptjs";
import { db, ensure, local } from "../../packages/db";
import { provision } from "../../packages/services/billing";
const random = () => randomBytes(32).toString("hex");
const hash = (v: string) => createHash("sha256").update(v).digest("hex");
const digest = (password: string, salt: string) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(
      password,
      salt,
      64,
      { N: 65536, maxmem: 96 * 1024 * 1024 },
      (err, key) => (err ? reject(err) : resolve(key)),
    ),
  );
export const origin = () => new URL(process.env.APP_ORIGIN!).origin;
const opts = () => ({
  httpOnly: true,
  secure: origin().startsWith("https:"),
  sameSite: "lax" as const,
  path: "/",
});
const devKey = random();
function secret() {
  const key = process.env.JWT_SECRET || (local() ? devKey : "");
  ensure(key.length >= 32, 500, "Set a JWT_SECRET of at least 32 bytes");
  return new TextEncoder().encode(key);
}
async function issue(
  res: Response,
  user: string,
  sid: string,
  kind: "access" | "refresh",
) {
  const ttl = kind === "access" ? 900 : 604800;
  const token = await new SignJWT({ sid })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer("studio")
    .setSubject(user)
    .setAudience(kind)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + ttl)
    .sign(secret());
  res.cookie(kind === "access" ? "studio" : "refresh", token, {
    ...opts(),
    maxAge: ttl * 1000,
  });
}
async function read(req: Request, kind: "access" | "refresh") {
  const raw = parseCookie(req.headers.cookie || "")[
    kind === "access" ? "studio" : "refresh"
  ];
  if (!raw) return;
  const key = secret();
  try {
    const { payload } = await jwtVerify(raw, key, {
      algorithms: ["HS256"],
      issuer: "studio",
      audience: kind,
      requiredClaims: ["exp", "sub"],
    });
    if (typeof payload.sid === "string" && payload.sub)
      return { user: payload.sub, sid: payload.sid };
  } catch {
    return;
  }
}
async function validPassword(password: string, stored?: string) {
  if (stored?.startsWith("$2")) return bcrypt.compare(hash(password), stored);
  if (!stored) {
    await bcrypt.hash(hash(password), 12);
    return false;
  }
  const [salt, digestHex] = stored.split(".");
  if (!digestHex) return false;
  const key = await digest(password, salt);
  const expected = Buffer.from(digestHex, "hex");
  return expected.length === key.length && timingSafeEqual(key, expected);
}
export const google = () =>
  process.env.REVIEW_ONLY !== "1" &&
  !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
function oauth() {
  ensure(google(), 503, "Google sign-in is not configured");
  return new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    origin() + "/api/auth/callback",
  );
}
async function login(res: Response, user: string) {
  const key = random(),
    ms = 7 * 86400000;
  await db.sessions.insertOne({
    _id: hash(key),
    user,
    expires: new Date(Date.now() + ms),
  });
  await issue(res, user, key, "access");
  await issue(res, user, key, "refresh");
}
export async function who(req: Request) {
  const access = await read(req, "access");
  const claims = access ?? (await read(req, "refresh"));
  if (!claims) return null;
  const s = await db.sessions.findOne({
    _id: hash(claims.sid),
    user: claims.user,
    expires: { $gt: new Date() },
  });
  if (s && !access && req.res)
    await issue(req.res, s.user, claims.sid, "access");
  return s
    ? db.users.findOne(
        { _id: s.user },
        { projection: { password: 0, google: 0 } },
      )
    : null;
}
export function auth(app: Express) {
  app.use("/api/auth", rateLimit({ windowMs: 60000, limit: 20 }));
  for (const action of ["login", "signup"])
    app.post("/api/auth/" + action, async (req, res) => {
      const { email, password } = z
        .object({
          email: z.email().max(254).toLowerCase(),
          password: z.string().min(10).max(128),
        })
        .parse(req.body);
      const existing = await db.users.findOne({ email });

      if (action === "signup") {
        ensure(
          process.env.REVIEW_ONLY !== "1",
          403,
          "This review is invite only. Sign in with your reviewer account.",
        );
        ensure(!existing, 409, "Email already registered. Sign in instead.");
        const user = await provision({
          email,
          password: await bcrypt.hash(hash(password), 12),
        });
        await login(res, user._id);
      } else {
        ensure(
          (await validPassword(password, existing?.password)) && existing,
          401,
          "Check your email and password.",
        );
        await login(res, existing._id);
      }
      res.json({ ok: true });
    });
  app.post("/api/auth/logout", async (req, res) => {
    const claims = (await read(req, "refresh")) ?? (await read(req, "access"));
    if (claims)
      await db.sessions.deleteOne({ _id: hash(claims.sid), user: claims.user });
    res.clearCookie("refresh", opts());
    res.clearCookie("studio", opts()).json({ ok: true });
  });
  app.post("/api/auth/google", (_req, res) => {
    const state = random();
    const url = oauth().generateAuthUrl({
      scope: ["openid", "email"],
      state,
      prompt: "select_account",
    });
    res
      .cookie("oauth_state", state, { ...opts(), maxAge: 600000 })
      .json({ url });
  });
  app.get("/api/auth/callback", async (req, res) => {
    const state = parseCookie(req.headers.cookie || "").oauth_state;
    res.clearCookie("oauth_state", opts());
    ensure(
      state && req.query.state === state && typeof req.query.code === "string",
      400,
      "Invalid login request",
    );
    const client = oauth();
    const { tokens } = await client.getToken(req.query.code);
    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token!,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const profile = ticket.getPayload();
    ensure(
      profile?.email_verified && profile.email && profile.sub,
      403,
      "Verified Google email required",
    );
    const email = profile.email.toLowerCase();
    const user =
      (await db.users.findOne({ google: profile.sub })) ??
      (await provision({ email, google: profile.sub }));
    await login(res, user._id);
    res.redirect("/");
  });
}
