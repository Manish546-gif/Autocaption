import { queueFallback } from "./masks";
import { randomUUID } from "node:crypto";
import type { ClientSession } from "mongoose";
import {
  db,
  ensure,
  setting,
  transaction,
  type Account,
  type Job,
} from "../db";
export async function provision(
  data: Pick<Account, "email" | "password" | "google">,
) {
  const user: Account = {
    ...data,
    _id: randomUUID(),
    role: "user",
    coins: setting("SIGNUP_BONUS_COINS", 10, 0),
    created: new Date(),
  };
  return transaction(async (session) => {
    await db.users.insertOne(user, { session });
    if (user.coins)
      await db.ledger.insertOne(
        {
          _id: "signup:" + user._id,
          user: user._id,
          delta: user.coins,
          balanceAfter: user.coins,
          reason: "signup",
          created: new Date(),
        },
        { session },
      );
    return user;
  });
}
export async function grant(
  actor: string,
  user: string,
  amount: number,
  note: string,
  key: string,
) {
  ensure(
    Number.isSafeInteger(amount) &&
      amount > 0 &&
      amount <= 100000 &&
      note.trim() &&
      note.length <= 200,
    422,
    "Invalid grant",
  );
  const id = "grant:" + actor + ":" + key;
  return transaction(async (session) => {
    ensure(
      await db.users.findOne({ _id: actor, role: "admin" }, { session }),
      403,
      "Admin access required",
    );
    const existing = await db.ledger.findOne({ _id: id }, { session });
    if (existing) {
      ensure(
        existing.user === user &&
          existing.delta === amount &&
          existing.note === note,
        409,
        "Grant details changed",
      );
      return;
    }
    const update = await db.users.updateOne(
      { _id: user },
      { $inc: { coins: amount } },
      { session },
    );
    ensure(update.matchedCount, 404, "Account unavailable");
    await db.ledger.insertOne(
      {
        _id: id,
        user,
        actor,
        note,
        delta: amount,
        balanceAfter: (await db.users.findOne({ _id: user }, { session }))!
          .coins,
        reason: "grant",
        created: new Date(),
      },
      { session },
    );
  });
}
async function fail(j: Job, error: string, session: ClientSession) {
  const debit = await db.ledger.findOne(
    { _id: "charge:" + j._id },
    { session },
  );
  if (debit) {
    await db.users.updateOne(
      { _id: j.owner },
      { $inc: { coins: -debit.delta } },
      { session },
    );
    await db.ledger.insertOne(
      {
        _id: "refund:" + j._id,
        user: j.owner,
        job: j._id,
        delta: -debit.delta,
        balanceAfter: (await db.users.findOne({ _id: j.owner }, { session }))!
          .coins,
        reason: "refund",
        created: new Date(),
      },
      { session },
    );
  }
  await db.jobs.updateOne(
    { _id: j._id },
    { $set: { state: "failed", error, finished: new Date() } },
    { session },
  );
  await queueFallback(j, session);
  if (j.kind === "inspect")
    await db.projects.updateOne(
      { _id: j.project, owner: j.owner },
      { $set: { state: "failed", error } },
      { session },
    );
}
export function claim(id: string, kind?: Job["kind"]) {
  return transaction(async (session) => {
    const j = await db.jobs.findOne(
      {
        _id: id,
        ...(kind ? { kind } : {}),
        $or: [
          { state: "queued" },
          { state: "running", lease: { $lt: new Date() } },
        ],
      },
      { session },
    );
    if (!j) return;
    if (j.attempt >= 3 || (j.submitted && !j.externalId)) {
      await fail(
        j,
        j.submitted
          ? "Provider result uncertain. Review before retrying."
          : "Job timed out",
        session,
      );
      return;
    }
    ensure(Number.isSafeInteger(j.cost) && j.cost >= 0, 500, "Invalid cost");
    if (j.cost && j.attempt === 0) {
      const debit = await db.users.updateOne(
        { _id: j.owner, coins: { $gte: j.cost } },
        { $inc: { coins: -j.cost } },
        { session },
      );
      if (!debit.matchedCount) {
        await db.jobs.updateOne(
          { _id: id },
          {
            $set: {
              state: "blocked",
              finished: new Date(),
              error: "Insufficient coins",
            },
          },
          { session },
        );
        await queueFallback(j, session);
        return;
      }
      await db.ledger.insertOne(
        {
          _id: "charge:" + id,
          user: j.owner,
          job: id,
          delta: -j.cost,
          balanceAfter: (await db.users.findOne({ _id: j.owner }, { session }))!
            .coins,
          reason: "charge",
          created: new Date(),
        },
        { session },
      );
    }
    await db.jobs.updateOne(
      { _id: id },
      {
        $inc: { attempt: 1 },
        $set: { state: "running", lease: new Date(Date.now() + 180000) },
      },
      { session },
    );
    return { ...j, attempt: j.attempt + 1 };
  });
}
export function finish(
  job: Job,
  result:
    | { error: string; retry?: boolean }
    | { publish: (s: ClientSession) => Promise<void> },
) {
  return transaction(async (session) => {
    const j = await db.jobs.findOne(
      { _id: job._id, state: "running", attempt: job.attempt },
      { session },
    );
    if (!j) return false;
    if ("error" in result) {
      if (result.retry && j.attempt < 3)
        await db.jobs.updateOne(
          { _id: j._id },
          {
            $set: {
              lease: new Date(Date.now() + 5000 * j.attempt),
              submitted: false,
              stage: "Retry scheduled",
            },
          },
          { session },
        );
      else await fail(j, result.error, session);
    } else {
      await result.publish(session);
      await db.jobs.updateOne(
        { _id: j._id },
        { $set: { state: "succeeded", finished: new Date() } },
        { session },
      );
    }
    return true;
  });
}
export function purchase(): never {
  throw new Error("Payments are not enabled");
}
