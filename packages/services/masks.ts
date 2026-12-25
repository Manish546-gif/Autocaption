import { db, type Job } from "../db";
import { randomUUID } from "node:crypto";
import type { ClientSession } from "mongoose";
export type Provider = "modnet" | "veed";
export function lookup(owner: string, sourceHash: string, provider: Provider) {
  return {
    owner,
    sourceHash,
    kind: "segment" as const,
    maskKey:
      (provider === "veed"
        ? "veed-direct-vp9-refined-768-30-v1-"
        : "modnet-512-30-v1-") + sourceHash,
  };
}
export function active(owner: string, hash: string, provider: Provider) {
  return db.jobs.findOne({
    ...lookup(owner, hash, provider),
    state: { $in: ["queued", "running", "succeeded"] },
  });
}
export async function maskFor(
  owner: string,
  hash: string,
  provider: Provider = "modnet",
) {
  const j = await active(owner, hash, provider);
  if (j || provider === "modnet") return j;
  const last = await db.jobs.findOne(lookup(owner, hash, provider), {
    sort: { created: -1 },
  });
  return last?.state === "failed" || last?.state === "blocked"
    ? active(owner, hash, "modnet")
    : null;
}
export async function queueFallback(j: Job, session: ClientSession) {
  if (j.kind !== "segment" || j.maskProvider !== "veed" || !j.sourceHash)
    return;
  const match = lookup(j.owner, j.sourceHash, "modnet");
  await db.jobs.updateOne(
    { ...match, state: { $in: ["queued", "running", "succeeded"] } },
    {
      $setOnInsert: {
        ...match,
        _id: randomUUID(),
        project: j.project,
        maskProvider: "modnet",
        state: "queued",
        attempt: 0,
        cost: 0,
        created: new Date(),
      },
    },
    { session, upsert: true },
  );
}
