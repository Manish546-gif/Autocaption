import { stat } from "node:fs/promises";
import { once } from "node:events";
import {
  publicVideoOrigin,
  veedPath,
} from "../../packages/infrastructure/storage";
import express, { type ErrorRequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { resolve } from "node:path";
import { pipeline } from "node:stream/promises";
import {
  connect,
  db,
  ensure,
  transaction,
  local,
  Problem,
  type Project,
} from "../../packages/db";
import {
  maxBytes,
  maxSeconds,
  putURL,
  readURL,
  download,
  receiveUpload,
  remove,
  stage,
} from "../../packages/infrastructure/storage";
import { grant } from "../../packages/services/billing";
import { auth, google, who, origin } from "./auth";
import { speechRoutes } from "./speech";
import { depthRoutes } from "./depth";
import { exportRoutes } from "./exports";
import { editorRoutes } from "./editor";
const publicProject = ({
  source,
  thumbnail,
  hash,
  key,
  owner,
  ...p
}: Project) => ({ ...p, thumb: !!thumbnail });
const types: Record<string, string> = {
  mp4: "video/mp4",
  mov: "video/quicktime",
  webm: "video/webm",
};
export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.get("/healthz", (_req, res) => res.status(200).json({ ok: true }));
  const pending = process.env.REVIEW_ONLY === "1" && !process.env.MONGO_URI;
  app.get("/readyz", (_req, res) =>
    res.status(pending ? 503 : 200).json({ ready: !pending }),
  );
  if (pending)
    app.use("/api", (req, res, next) => {
      if (req.method === "GET" && req.path === "/me") return next();
      res
        .status(503)
        .json({ error: "Client review is awaiting database setup." });
    });
  if (process.env.TRUST_PROXY_HOPS)
    app.set("trust proxy", Number(process.env.TRUST_PROXY_HOPS));
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          "upgrade-insecure-requests": null,
          "media-src": ["'self'", "data:", "blob:"],
          "connect-src": [
            "'self'",
            ...([
              process.env.S3_PUBLIC_ENDPOINT || process.env.S3_ENDPOINT,
            ].filter(Boolean) as string[]),
            "https://*.amazonaws.com",
            "https://*.r2.cloudflarestorage.com",
          ],
        },
      },
    }),
  );
  app.use(
    "/api",
    rateLimit({ windowMs: 60000, limit: 300 }),
    (req, res, next) => {
      res.set("Cache-Control", "private, no-store");
      ensure(
        ["GET", "HEAD"].includes(req.method) || req.headers.origin === origin(),
        403,
        "Invalid request origin",
      );
      next();
    },
    express.json({
      limit: "16kb",
      type: (req) =>
        req.method !== "PUT" &&
        req.headers["content-type"]?.split(";")[0] === "application/json",
    }),
  );
  if (local())
    app.use(
      "/studio-library",
      async (req, res, next) => {
        ensure(await who(req), 401, "Please sign in");
        ensure(
          /^\/(index\.json|[a-z0-9-]+\.(mp4|jpg|webp))$/.test(req.path),
          404,
          "Unknown asset",
        );
        res.set("Cache-Control", "private, max-age=3600");
        next();
      },
      express.static(resolve(".local/studio-library"), {
        index: false,
        dotfiles: "deny",
        fallthrough: false,
      }),
    );
  if (local() && publicVideoOrigin())
    app.get("/api/veed-input/:token.mp4", async (req, res) => {
      const file = veedPath(z.uuid().parse(req.params.token));
      const info = await stat(file).catch(() => null);
      ensure(
        info && Date.now() - info.mtimeMs < 3600000,
        404,
        "Expired video link",
      );
      res
        .type("video/mp4")
        .sendFile(file, { dotfiles: "allow", cacheControl: false });
    });
  auth(app);
  app.get("/api/me", async (req, res) => {
    res.json({
      user: pending ? null : await who(req),
      reviewOnly: process.env.REVIEW_ONLY === "1",
      pending,
      google: google(),
      maxBytes: maxBytes(),
      maxSeconds: maxSeconds(),
      local: local(),
    });
  });
  app.use(
    "/api",
    async (req, res, next) => {
      const user = await who(req);
      ensure(user, 401, "Please sign in again.");
      res.locals.user = user;
      next();
    },
    rateLimit({
      windowMs: 60000,
      limit: 180,
      keyGenerator: (_, res) => res.locals.user._id,
    }),
  );
  app.get("/api/projects", async (req, res) => {
    const owner = res.locals.user._id;
    const cursor = req.query.before
      ? z.coerce.date().parse(req.query.before)
      : undefined;
    const projects = await db.projects
      .find({ owner, ...(cursor ? { created: { $lt: cursor } } : {}) })
      .sort({ created: -1 })
      .limit(40)
      .toArray();
    res.json(projects.map(publicProject));
  });
  app.get("/api/ledger", async (_, res) => {
    res.json(
      await db.ledger
        .find(
          { user: res.locals.user._id },
          { projection: { actor: 0, note: 0 } },
        )
        .sort({ created: -1 })
        .limit(50)
        .toArray(),
    );
  });
  app.post(
    "/api/projects",
    rateLimit({ windowMs: 60000, limit: 20 }),
    async (req, res) => {
      const owner: string = res.locals.user._id;
      const { name, size, key, type } = z
        .object({
          name: z.string().trim().min(1).max(200),
          size: z.number().int().positive(),
          key: z.uuid(),
          type: z.string(),
        })
        .parse(req.body);
      ensure(size <= maxBytes(), 413, "File exceeds the upload limit");
      const ext = name.split(".").at(-1)!.toLowerCase();
      ensure(
        name.includes(".") && Object.hasOwn(types, ext) && types[ext] === type,
        422,
        "Choose an MP4, MOV or WebM video",
      );
      let p = await db.projects.findOne({ owner, key });
      if (p)
        ensure(
          p.name === name && p.type === type && p.size === size,
          409,
          "Upload key already used",
        );
      else {
        ensure(
          (await db.projects.countDocuments({
            owner,
            state: { $in: ["pending", "checking"] },
          })) < 5,
          429,
          "Wait for pending uploads to finish",
        );
        p = {
          _id: randomUUID(),
          owner,
          key,
          name,
          type,
          size,
          state: "pending",
          created: new Date(),
        };
        await db.projects.insertOne(p);
      }
      res.json({
        id: p._id,
        url: p.state === "pending" ? await putURL(p._id, type, size) : null,
      });
    },
  );
  app.put("/api/upload/:id", async (req, res) => {
    ensure(local() || process.env.PROXY_UPLOADS === "1", 404, "Unavailable");
    const p = await db.projects.findOne({
      _id: z.uuid().parse(req.params.id),
      owner: res.locals.user._id,
      state: "pending",
    });
    ensure(p, 404, "Upload not found");
    ensure(
      Number(req.headers["content-length"]) === p.size &&
        req.headers["content-type"] === p.type,
      422,
      "File details changed",
    );
    await receiveUpload(p._id, req, p.size, p.type);
    res.status(204).end();
  });
  app.post("/api/projects/:id/abort", async (req, res) => {
    const id = z.uuid().parse(req.params.id);
    const result = await db.projects.updateOne(
      { _id: id, owner: res.locals.user._id, state: "pending" },
      {
        $set: {
          state: "failed",
          error: "Upload interrupted. Select the file again.",
        },
      },
    );
    ensure(result.modifiedCount, 404, "No pending upload");
    await remove(stage(id)).catch(() => {});
    res.json({ ok: true });
  });
  app.post("/api/projects/:id/complete", async (req, res) => {
    const id = z.uuid().parse(req.params.id),
      owner: string = res.locals.user._id;
    await transaction(async (session) => {
      const p = await db.projects.findOne({ _id: id, owner }, { session });
      ensure(p, 404, "Project not found");
      if (p.state !== "pending") return;
      await db.projects.updateOne(
        { _id: id },
        { $set: { state: "checking" } },
        { session },
      );
      await db.jobs.insertOne(
        {
          _id: id,
          owner,
          project: id,
          kind: "inspect",
          state: "queued",
          cost: 0,
          created: new Date(),
          attempt: 0,
        },
        { session },
      );
    });
    res.status(202).json({ id });
  });
  speechRoutes(app);
  editorRoutes(app);
  depthRoutes(app);
  exportRoutes(app);
  app.get("/api/projects/:id/:kind", async (req, res) => {
    const p = await db.projects.findOne({
      _id: z.uuid().parse(req.params.id),
      owner: res.locals.user._id,
      state: "ready",
    });
    ensure(p, 404, "Video unavailable");
    const thumb = req.params.kind === "thumbnail";
    const key = thumb
      ? p.thumbnail
      : req.params.kind === "download"
        ? p.source
        : null;
    ensure(key, 404, "File unavailable");
    if (!thumb && !local()) {
      res.redirect(await readURL(key));
      return;
    }
    if (!thumb) res.attachment(p.name);
    res.type(thumb ? "image/jpeg" : p.type);
    await pipeline(await download(key), res);
  });
  app.use("/api/admin", (_, res, next) => {
    ensure(res.locals.user.role === "admin", 403, "Admin access required");
    next();
  });
  app.get("/api/admin", async (req, res) => {
    const q = z
      .string()
      .max(254)
      .parse(req.query.q || "")
      .toLowerCase();
    const filter = q ? { email: q } : {};
    const [users, jobs, usage, grants] = await Promise.all([
      db.users
        .find(filter, {
          projection: { email: 1, coins: 1, role: 1, created: 1 },
        })
        .sort({ created: -1 })
        .limit(100)
        .toArray(),
      db.jobs.find().sort({ created: -1 }).limit(100).toArray(),
      db.ledger
        .aggregate([
          {
            $group: {
              _id: "$reason",
              total: { $sum: "$delta" },
              count: { $sum: 1 },
            },
          },
        ])
        .toArray(),
      db.ledger
        .find({ reason: "grant" })
        .sort({ created: -1 })
        .limit(30)
        .toArray(),
    ]);
    res.json({ users, jobs, usage, grants });
  });
  app.post("/api/admin/grants", async (req, res) => {
    const { user, amount, note, key } = z
      .object({
        user: z.uuid(),
        amount: z.number().int(),
        note: z.string().trim(),
        key: z.uuid(),
      })
      .parse(req.body);
    await grant(res.locals.user._id, user, amount, note, key);
    res.json({ ok: true });
  });
  app.use("/api", () => {
    throw new Problem(404, "Unavailable");
  });
  app.use(express.static(resolve("apps/web/dist")));
  const errors: ErrorRequestHandler = (err, _, res, next) => {
    if (res.headersSent) return next(err);
    const [status, message] =
      err instanceof Problem
        ? [err.status, err.message]
        : err instanceof z.ZodError || err.status === 400
          ? [400, "Check the submitted details."]
          : err.code === 11000 || err.code === "EEXIST"
            ? [
                409,
                "Already registered. Use your existing sign-in method or retry the upload.",
              ]
            : err.status === 413
              ? [413, "Request too large"]
              : [500, "Something went wrong. Please try again."];
    if (status === 500) console.error("Request failed", err.name, err.code);
    res.status(status).json({ error: message });
  };
  app.use(errors);
  return app;
}
export async function start() {
  if (!local()) {
    ensure(process.env.S3_BUCKET, 500, "Configure S3_BUCKET for server mode");
    ensure(
      origin().startsWith("https:") ||
        ["127.0.0.1", "localhost"].includes(new URL(origin()).hostname),
      500,
      "APP_ORIGIN must use HTTPS outside local development",
    );
  }
  if (process.env.MONGO_URI || process.env.REVIEW_ONLY !== "1") await connect();
  const server = createApp().listen(
    Number(process.env.PORT || 3000),
    local() ? "127.0.0.1" : "0.0.0.0",
  );
  await once(server, "listening");
  console.log("Auto Caption Studio", origin());
  return server;
}
