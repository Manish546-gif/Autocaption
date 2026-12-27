import { streamVideo } from "./streamVideo";
import { r2Status } from "../../packages/infrastructure/r2";
import type { Express } from "express";
import { pipeline } from "node:stream/promises";
import { z } from "zod";
import { db, ensure, setting, type Job } from "../../packages/db";
import { canShareVideo, download } from "../../packages/infrastructure/storage";
import { active, lookup } from "../../packages/services/masks";
async function source(id: unknown, owner: string) {
  const p = await db.projects.findOne({
    _id: z.uuid().parse(id),
    owner,
    state: "ready",
  });
  ensure(p?.source && p.hash, 404, "Video unavailable");
  return p.hash;
}
export function depthRoutes(app: Express) {
  const base = "/api/projects/:id/depth";
  app.route(base).get(status).post(status);
  async function status(
    req: import("express").Request,
    res: import("express").Response,
  ) {
    const project = z.uuid().parse(req.params.id),
      owner: string = res.locals.user._id;
    const hash = await source(project, owner);
    const data =
      req.method === "POST"
        ? z
            .strictObject({
              cost: z.number(),
              requestId: z.uuid(),
              provider: z.enum(["modnet", "veed"]).default("modnet"),
            })
            .parse(req.body)
        : undefined;
    const provider =
      data?.provider ??
      z.enum(["modnet", "veed"]).default("modnet").parse(req.query.provider);
    const veedAvailable = !!process.env.VEED_API_KEY?.trim() && canShareVideo();
    const cost = provider === "veed" ? setting("SEGMENT_COINS", 1, 0) : 0;
    const match = lookup(owner, hash, provider);
    let j = await active(owner, hash, provider);
    if (!j && data) {
      ensure(
        provider !== "veed" || veedAvailable,
        503,
        "VEED is unavailable. Use MODNet for free.",
      );
      ensure(data.cost === cost, 409, "Price changed. Refresh the editor.");
      const job: Job = {
        ...match,
        maskProvider: provider,
        project,
        _id: data.requestId,
        cost,
        attempt: 0,
        state: "queued",
        created: new Date(),
      };
      try {
        await db.jobs.insertOne(job);
        j = job;
      } catch (e) {
        if ((e as { code?: number }).code !== 11000) throw e;
        j =
          (await active(owner, hash, provider)) ??
          (await db.jobs.findOne({ ...match, _id: data.requestId }));
        ensure(j, 409, "Request expired. Try again.");
      }
    }
    j ??= await db.jobs.findOne(match, { sort: { created: -1 } });
    const fallback =
      provider === "veed" && (j?.state === "failed" || j?.state === "blocked");
    const result = fallback
      ? await db.jobs.findOne(lookup(owner, hash, "modnet"), {
          sort: { created: -1 },
        })
      : j;
    const m = result?.matte;
    res.set("Cache-Control", "no-store").json({
      provider,
      veedAvailable,
      r2: r2Status(),
      veedConfigured: !!process.env.VEED_API_KEY?.trim(),
      fallback,
      retryCost: cost,
      job: result?._id,
      state: result?.state ?? "absent",
      cost: fallback
        ? 0
        : m
          ? 0
          : result && ["queued", "running"].includes(result.state)
            ? result.cost
            : cost,
      progress: result?.progress ?? 0,
      stage: result?.stage,
      error: result?.error,
      mask:
        m && result?.state === "succeeded"
          ? {
              url: "/api/projects/" + project + "/depth/" + result._id + "/",
              previewUrl: m.previewBytes
                ? "/api/projects/" +
                  project +
                  "/depth/" +
                  result._id +
                  "/preview"
                : undefined,
              headroom: m.headroom,
              width: m.width,
              height: m.height,
              count: m.offsets.length - 1,
            }
          : undefined,
    });
  }
  app.get(base + "/:job/:index", async (req, res) => {
    const owner = res.locals.user._id,
      hash = await source(req.params.id, owner);
    const j = await db.jobs.findOne({
      _id: z.uuid().parse(req.params.job),
      owner,
      sourceHash: hash,
      kind: "segment",
    });
    ensure(
      j?.state === "succeeded" &&
        j._id === req.params.job &&
        j.asset &&
        j.matte,
      404,
      "Mask unavailable",
    );
    if (req.params.index === "preview") {
      ensure(j.matte.previewBytes, 404, "Depth preview unavailable");
      res.set("Cache-Control", "private, max-age=300");
      return streamVideo(req, res, {
        source: j.asset + "-preview",
        type: "video/mp4",
        size: j.matte.previewBytes,
      });
    }
    const i = z.coerce.number().int().nonnegative().parse(req.params.index);
    ensure(i < j.matte.offsets.length - 1, 404, "Mask unavailable");
    const start = j.matte.offsets[i],
      end = j.matte.offsets[i + 1] - 1;
    res.type("png").set({
      "Content-Length": String(end - start + 1),
      "Cache-Control": "private, max-age=300",
    });
    await pipeline(await download(j.asset, { start, end }), res);
  });
}
