import express, { type Express } from "express";
import { z } from "zod";
import { pipeline } from "node:stream/promises";
import { randomUUID } from "node:crypto";
import { db, ensure, transaction } from "../../packages/db";
import { templates, documentSchema, stylePack } from "../../packages/templates";
import { download } from "../../packages/infrastructure/storage";

export function editorRoutes(app: Express) {
  app.get("/api/styles", async (_req, res) => {
    const items = await db.userTemplates
      .find({ owner: res.locals.user._id }, { projection: { "pack.name": 1 } })
      .sort({ created: -1 })
      .toArray();
    res.json(items.map((item) => ({ id: item._id, name: item.pack.name })));
  });
  app.get("/api/styles/:id", async (req, res) => {
    const item = await db.userTemplates.findOne({
      _id: z.uuid().parse(req.params.id),
      owner: res.locals.user._id,
    });
    ensure(item, 404, "Style unavailable");
    res.json(item.pack);
  });
  app.put("/api/styles", express.json({ limit: "4mb" }), async (req, res) => {
    const owner: string = res.locals.user._id,
      pack = stylePack.parse(req.body);
    const result = await db.userTemplates.findOneAndUpdate(
      { owner, "pack.name": pack.name },
      {
        $setOnInsert: { _id: randomUUID() },
        $set: { pack, owner, created: new Date() },
      },
      { upsert: true, returnDocument: "after" },
    );
    res.json({ id: result!._id, name: pack.name });
  });
  app.post("/api/projects/:id/overview", async (req, res) => {
    const project = z.uuid().parse(req.params.id),
      owner = res.locals.user._id;
    const p = await db.projects.findOne({
      _id: project,
      owner,
      state: "ready",
    });
    ensure(p, 404, "Project unavailable");
    const job = await db.jobs.findOneAndUpdate(
      { _id: "overview-" + project, project, owner },
      {
        $setOnInsert: {
          kind: "overview",
          cost: 0,
          attempt: 0,
          state: "queued",
          created: new Date(),
        },
      },
      { upsert: true, returnDocument: "after" },
    );
    res.json({
      state: job?.state,
      cuts: job?.atlas?.cuts,
      audio: job?.atlas?.audio,
      n: job?.atlas?.n,
    });
  });
  app.get("/api/projects/:id/overview/:part", async (req, res) => {
    const project = z.uuid().parse(req.params.id),
      owner = res.locals.user._id;
    const part = z.enum(["film", "audio"]).parse(req.params.part);
    const job = await db.jobs.findOne({
      _id: "overview-" + project,
      project,
      owner,
      state: "succeeded",
    });
    ensure(
      job?.atlas && (part === "film" || job.atlas.audio),
      404,
      "Media unavailable",
    );
    res.type(part === "film" ? "image/jpeg" : "image/png");
    await pipeline(await download(job.atlas.prefix + part), res);
  });
  app.get("/api/templates", (_req, res) => {
    res.json(templates);
  });
  app.get("/api/projects/:id/media", async (req, res) => {
    const p = await db.projects.findOne({
      _id: z.uuid().parse(req.params.id),
      owner: res.locals.user._id,
      state: "ready",
    });
    ensure(p?.source, 404, "Source video unavailable");
    const ranges = req.range(p.size);
    if (
      ranges !== undefined &&
      (typeof ranges === "number" ||
        ranges.type !== "bytes" ||
        ranges.length !== 1)
    ) {
      res
        .set("Content-Range", "bytes */" + p.size)
        .status(416)
        .end();
      return;
    }
    const range = ranges?.[0];
    res.type(p.type).set({
      "Accept-Ranges": "bytes",
      "Content-Length": String(range ? range.end - range.start + 1 : p.size),
    });
    if (range)
      res
        .status(206)
        .set(
          "Content-Range",
          "bytes " + range.start + "-" + range.end + "/" + p.size,
        );
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    try {
      await pipeline(await download(p.source, range), res);
    } catch (e) {
      // A player cancels outstanding range requests when seeking.
      if (
        !res.destroyed ||
        !["ERR_STREAM_PREMATURE_CLOSE", "ERR_STREAM_UNABLE_TO_PIPE"].includes(
          (e as NodeJS.ErrnoException).code ?? "",
        )
      )
        throw e;
    }
  });
  const path = "/api/projects/:id/editor";
  app.get(path, async (req, res) => {
    const project = z.uuid().parse(req.params.id),
      owner: string = res.locals.user._id;
    const p = await db.projects.findOne({
      _id: project,
      owner,
      state: "ready",
    });
    ensure(p?.duration && p.transcript, 404, "Transcribe this video first.");
    const version = p.editVersion ?? 0;
    const revision = version
      ? await db.revisions.findOne({
          project,
          owner,
          transcript: p.transcript,
          version,
        })
      : null;
    const transcript = revision
      ? null
      : await db.transcripts.findOne({ _id: p.transcript, owner, project });
    ensure(!version || revision, 409, "Saved version missing");
    ensure(revision || transcript, 404, "Transcript unavailable");
    const document = revision?.document ?? {
      template: templates[0],
      words: transcript!.words.map(({ id, text, startMs, endMs }) => ({
        id,
        text,
        startMs,
        endMs,
      })),
    };
    res.json({
      version,
      transcript: p.transcript,
      durationMs: Math.round(p.duration * 1000),
      document,
    });
  });
  app.put(path, express.json({ limit: "8mb" }), async (req, res) => {
    const project = z.uuid().parse(req.params.id),
      owner: string = res.locals.user._id;
    const { version, transcript, document } = z
      .strictObject({
        version: z.number().int().nonnegative(),
        transcript: z.uuid(),
        document: documentSchema,
      })
      .parse(req.body);
    await transaction(async (session) => {
      const p = await db.projects.findOne(
        { _id: project, owner, state: "ready" },
        { session },
      );
      ensure(p?.duration, 404, "Project unavailable");
      ensure(
        p.transcript === transcript && (p.editVersion ?? 0) === version,
        409,
        "Another edit or transcript was saved. Reopen this project before editing further.",
      );
      const source = await db.transcripts.findOne(
        { _id: transcript, owner, project },
        { session },
      );
      const originals = new Set(source?.words.map((w) => w.id));
      ensure(
        source &&
          document.words.every((w) => originals.has(w.sourceId ?? w.id)) &&
          document.overlays?.some(
            (o) => o.endMs > Math.round(p.duration! * 1000),
          ) !== true,
        422,
        "Transcript words do not match",
      );
      ensure(
        document.words.at(-1)!.endMs <= Math.round(p.duration * 1000),
        422,
        "Word extends beyond video",
      );
      await db.projects.updateOne(
        { _id: project, owner },
        { $set: { editVersion: version + 1 } },
        { session },
      );
      await db.revisions.insertOne(
        {
          _id: randomUUID(),
          project,
          owner,
          transcript,
          version: version + 1,
          document,
          created: new Date(),
        },
        { session },
      );
    });
    res.json({ version: version + 1 });
  });
}
