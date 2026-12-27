import { maskFor } from "../../packages/services/masks";
import { requiresMask } from "../../packages/composition/library";
import type { Express } from "express";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { pipeline } from "node:stream/promises";
import { db, ensure, local, Render, type Job } from "../../packages/db";
import { download, readURL } from "../../packages/infrastructure/storage";
import {
  settings,
  revision,
  subtitles,
} from "../../packages/composition/output";
import { snapshot } from "../../packages/services/snapshot";
function view(j: Job) {
  return {
    id: j._id,
    state: j.state,
    stage: j.stage,
    progress: j.progress ?? 0,
    error: j.error,
    settings: j.output,
    created: j.created,
  };
}
export function exportRoutes(app: Express) {
  const base = "/api/projects/:id/exports";
  app.post(base, async (req, res) => {
    const project = z.uuid().parse(req.params.id),
      owner: string = res.locals.user._id;
    const data = revision
      .extend({ format: z.enum(["srt", "vtt"]) })
      .or(settings)
      .parse(req.body);
    const p = await db.projects.findOne({
      _id: project,
      owner,
      state: "ready",
    });
    ensure(p?.source && p.duration, 404, "Project unavailable");
    ensure(
      p.transcript === data.transcript && (p.editVersion ?? 0) === data.version,
      409,
      "Reopen the editor to export the latest version.",
    );
    ensure(
      data.start < data.end &&
        data.end <= Math.ceil(Math.round(p.duration * 1000) * 0.03),
      422,
      "Choose a valid range inside this video.",
    );
    const doc = await snapshot(project, owner, data);
    if ("format" in data) {
      const f = data.format;
      res
        .attachment("captions." + f)
        .type(f === "vtt" ? "text/vtt" : "application/x-subrip")
        .send(
          subtitles(
            doc,
            Math.round(p.duration * 1000),
            f,
            (data.start * 1000) / 30,
            (data.end * 1000) / 30,
          ),
        );
      return;
    }
    const mask = requiresMask(doc)
      ? await maskFor(owner, p.hash!, doc.maskProvider)
      : null;
    ensure(
      !requiresMask(doc) || mask?.state === "succeeded",
      409,
      "Create a person mask in Depth or remove effects that use the speaker before exporting.",
    );
    const job: Job = {
      maskJob: mask?._id,
      _id: randomUUID(),
      kind: "render",
      project,
      owner,
      output: data,
      sourceHash: p.hash,
      baseTemplate: data.version ? undefined : doc.template,
      state: "queued",
      cost: 0,
      attempt: 0,
      created: new Date(),
    };
    try {
      await db.jobs.insertOne(job);
    } catch (e) {
      if ((e as { code?: number }).code === 11000)
        ensure(false, 409, "An export is already in progress.");
      throw e;
    }
    res.status(202).json(view(job));
  });
  app.get(base + "/events", async (req, res) => {
    const project = z.uuid().parse(req.params.id),
      owner = res.locals.user._id;
    ensure(
      await db.projects.findOne({ _id: project, owner }),
      404,
      "Project unavailable",
    );
    res
      .set({ "Content-Type": "text/event-stream", "X-Accel-Buffering": "no" })
      .flushHeaders();
    let previous = "";
    const send = async () => {
      try {
        const jobs = await db.jobs
          .find({ owner, project, kind: "render" })
          .sort({ created: -1 })
          .limit(10)
          .toArray();
        const next = JSON.stringify(jobs.map(view));
        if (!res.destroyed)
          res.write(
            next === previous ? ": heartbeat\n\n" : "data: " + next + "\n\n",
          );
        previous = next;
      } catch {
        res.end();
      }
    };
    const timer = setInterval(send, 1200);
    const expire = setTimeout(() => res.end(), 300000);
    res.once("close", () => clearTimeout(expire));
    res.once("close", () => clearInterval(timer));
    await send();
  });
  app.get(base, async (req, res) => {
    const jobs = await db.jobs
      .find({
        owner: res.locals.user._id,
        project: z.uuid().parse(req.params.id),
        kind: "render",
      })
      .sort({ created: -1 })
      .limit(10)
      .toArray();
    res.json(jobs.map(view));
  });
  app.get(base + "/:job/download", async (req, res) => {
    const job = await Render.findOne({
      _id: z.uuid().parse(req.params.job),
      owner: res.locals.user._id,
      project: z.uuid().parse(req.params.id),
    });
    ensure(job?.asset, 404, "Export unavailable");
    const name = "captions-" + job._id.slice(0, 8) + ".mp4";
    if (!local()) {
      res.redirect(await readURL(job.asset, name));
      return;
    }
    res.attachment(name).type("video/mp4");
    await pipeline(await download(job.asset), res);
  });
}
