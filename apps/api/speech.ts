import type { Express } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { db, transaction, ensure, Problem } from "../../packages/db";
import { languages, policy } from "../../packages/speech";
export function speechRoutes(app: Express) {
  const base = "/api/projects/:id/speech";
  app.get(base, async (req, res) => {
    const owner: string = res.locals.user._id,
      project = z.uuid().parse(req.params.id);
    const p = await db.projects.findOne({
      _id: project,
      owner,
      state: "ready",
    });
    ensure(p?.duration, 404, "Project unavailable");
    const job = p.speechJob
      ? await db.jobs.findOne({ _id: p.speechJob, project, owner })
      : null;
    const transcript = p.transcript
      ? await db.transcripts.findOne(
          { _id: p.transcript, owner, project },
          { projection: { owner: 0 } },
        )
      : null;
    let quote, configurationError;
    try {
      quote = policy(p.duration);
    } catch (e) {
      if (!(e instanceof Problem)) throw e;
      configurationError = e.message;
    }
    res.json({
      quote,
      configurationError,
      transcript,
      languages,
      job: job
        ? {
            id: job._id,
            state: job.state,
            error: job.error,
            stage: job.stage,
            attempt: job.attempt,
            cost: job.cost,
            language: job.speech?.language,
          }
        : null,
    });
  });
  app.post(
    base,
    rateLimit({ windowMs: 60000, limit: 15 }),
    async (req, res) => {
      const project = z.uuid().parse(req.params.id),
        owner: string = res.locals.user._id;
      const { key, language, provider, cost, previous } = z
        .object({
          key: z.uuid(),
          language: z.enum(languages),
          provider: z.string(),
          cost: z.number().int().nonnegative(),
          previous: z.uuid().nullable(),
        })
        .parse(req.body);
      await transaction(async (session) => {
        const replay = await db.jobs.findOne({ _id: key }, { session });
        if (replay) {
          ensure(
            replay.owner === owner &&
              replay.project === project &&
              replay.speech?.language === language &&
              replay.speech.quote.provider === provider &&
              replay.cost === cost,
            409,
            "Request key already used",
          );
          return;
        }
        const p = await db.projects.findOne(
          { _id: project, owner, state: "ready" },
          { session },
        );
        ensure(p?.duration, 404, "Project unavailable");
        ensure(
          (p.speechJob ?? null) === previous,
          409,
          "Project changed. Reopen the transcript.",
        );
        if (previous)
          ensure(
            !(await db.jobs.findOne(
              {
                _id: previous,
                owner,
                project,
                state: { $in: ["queued", "running"] },
              },
              { session },
            )),
            409,
            "Transcription in progress",
          );
        const quote = policy(p.duration);
        ensure(
          cost === quote.cost && provider === quote.provider,
          409,
          "Provider or price changed. Reopen the transcript.",
        );
        ensure(
          await db.users.findOne(
            { _id: owner, coins: { $gte: cost } },
            { session },
          ),
          402,
          "Insufficient coins",
        );
        await db.projects.updateOne(
          { _id: project, owner },
          { $set: { speechJob: key } },
          { session },
        );
        await db.jobs.insertOne(
          {
            _id: key,
            owner,
            project,
            kind: "transcribe",
            cost,
            created: new Date(),
            state: "queued",
            attempt: 0,
            speech: { language, quote },
          },
          { session },
        );
      });
      res.status(202).json({ id: key });
    },
  );
}
