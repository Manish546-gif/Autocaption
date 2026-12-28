import { test, beforeAll as before, afterAll as after } from "vitest";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import type { Server } from "node:http";
import { startMongo } from "../infra/mongo";
import { db, connect, close, type Job } from "../packages/db";
import { provision, grant, claim, finish } from "../packages/services/billing";
import { createApp } from "../apps/api/server";
import { processInspection } from "../apps/workers/src/worker";
import { putURL, readURL } from "../packages/infrastructure/storage";
const root = mkdtempSync(join(tmpdir(), "studio-tests-"));
test("S3 signs upload size, type, host and short-lived private reads offline", async () => {
  const saved = { ...process.env };
  try {
    Object.assign(process.env, {
      STUDIO_LOCAL: "0",
      S3_BUCKET: "test-media",
      S3_ENDPOINT: "https://storage.example.test",
      S3_PUBLIC_ENDPOINT: "https://storage.example.test",
      S3_REGION: "us-east-1",
      AWS_ACCESS_KEY_ID: "test",
      AWS_SECRET_ACCESS_KEY: "test-only",
    });
    const upload = new URL(await putURL("test", "video/mp4", 14000));
    assert.equal(upload.pathname, "/test-media/stage/test");
    assert.equal(
      upload.searchParams.get("X-Amz-SignedHeaders"),
      "content-length;content-type;host",
    );
    assert.equal(upload.searchParams.get("X-Amz-Expires"), "900");
    const read = new URL(await readURL("private/test"));
    assert.equal(read.searchParams.get("X-Amz-Expires"), "120");
  } finally {
    for (const key of Object.keys(process.env))
      if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
});
let rs: Awaited<ReturnType<typeof startMongo>>, server: Server, origin: string;
before(async () => {
  Object.assign(process.env, {
    STUDIO_LOCAL: "1",
    NODE_ENV: "test",
    MEDIA_ROOT: root,
    SIGNUP_BONUS_COINS: "10",
    MAX_DURATION_SECONDS: "5",
    MAX_UPLOAD_MB: "5",
    VIRUS_SCAN_PATH: "",
  });
  rs = await startMongo();
  await connect();
  server = createApp().listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  origin = process.env.APP_ORIGIN =
    "http://127.0.0.1:" + (server.address() as { port: number }).port;
});
after(async () => {
  server?.close();
  if (rs) {
    await close();
    await rs.stop();
  }
  rmSync(root, { recursive: true, force: true });
});
async function job(owner: string, cost: number) {
  const j: Job = {
    _id: randomUUID(),
    project: randomUUID(),
    owner,
    kind: "transcribe",
    state: "queued",
    created: new Date(),
    attempt: 0,
    cost,
  };
  await db.jobs.insertOne(j);
  return j._id;
}
test("concurrent claims, retries, exact terminal refund and blocked balance", async () => {
  const user = (await provision({ email: "first@example.test" }))._id;
  await assert.rejects(provision({ email: "first@example.test" }));
  const ids = await Promise.all([job(user, 7), job(user, 7)]);
  const running = (await Promise.all(ids.map((id) => claim(id)))).filter(
    Boolean,
  );
  assert.equal(running.length, 1);
  const j = running[0]!;
  assert.equal(await db.jobs.countDocuments({ state: "blocked" }), 1);
  assert.equal((await db.users.findOne({ _id: user }))?.coins, 3);
  assert.equal(await claim(j._id), undefined);
  await finish(j, { error: "temporary", retry: true });
  await db.jobs.updateOne({ _id: j._id }, { $set: { lease: new Date(0) } });
  const retry = await claim(j._id);
  assert.ok(retry);
  assert.equal(retry.attempt, 2);
  assert.equal(await finish(j, { error: "stale" }), false);
  await Promise.all([
    finish(retry, { error: "failure" }),
    finish(retry, { error: "duplicate" }),
  ]);
  const entries = await db.ledger.find({ user }).toArray();
  assert.equal(entries.find((e) => e.reason === "refund")?.balanceAfter, 10);
  assert.equal(entries.find((e) => e.reason === "charge")?.balanceAfter, 3);
  assert.deepEqual(
    entries.map((e) => e.delta).sort((a, b) => a - b),
    [-7, 7, 10],
  );
  assert.equal((await db.users.findOne({ _id: user }))?.coins, 10);
});
test("grants enforce admin, positive amount and idempotency", async () => {
  const actor = (await provision({ email: "admin@example.test" }))._id;
  const target = (await provision({ email: "target@example.test" }))._id;
  const key = randomUUID();
  await assert.rejects(grant(actor, target, 2, "test", key));
  await db.users.updateOne({ _id: actor }, { $set: { role: "admin" } });
  await assert.rejects(grant(actor, target, -1, "test", key));
  await Promise.all([
    grant(actor, target, 2, "test", key),
    grant(actor, target, 2, "test", key),
  ]);
  await assert.rejects(grant(actor, target, 3, "test", key));
  assert.equal((await db.users.findOne({ _id: target }))?.coins, 12);
});
function request(route: string, cookie = "", data?: unknown) {
  return fetch(origin + "/api/" + route, {
    headers: { cookie, origin, "content-type": "application/json" },
    method: data ? "POST" : "GET",
    body: data ? JSON.stringify(data) : undefined,
  });
}
test("session, ownership, valid upload, spoofed MP4 and duration limit", async () => {
  const credentials = {
    email: "user@example.test",
    password: "local-example-only",
  };
  const account = await request("auth/signup", "", credentials);
  const refresh = account.headers
    .getSetCookie()
    .find((c) => c.startsWith("refresh="))!
    .split(";")[0];
  const renewed = await request("projects", refresh);
  assert.equal(renewed.status, 200);
  assert.match(renewed.headers.get("set-cookie")!, /^studio=.*HttpOnly/);
  assert.equal(
    (await request("projects", refresh.replace("refresh=", "studio="))).status,
    401,
  );
  const cookie = account.headers.get("set-cookie")!.split(";")[0];
  const other = (
    await request("auth/signup", "", {
      ...credentials,
      email: "other@example.test",
    })
  ).headers
    .get("set-cookie")!
    .split(";")[0];
  assert.equal((await request("projects")).status, 401);
  assert.equal((await request("admin", cookie)).status, 403);
  assert.equal((await request("admin/grants", cookie, {})).status, 403);
  assert.equal(
    (
      await request("projects", cookie, {
        name: "bad.mp4",
        type: "video/mp4",
        size: 6000000,
        key: randomUUID(),
      })
    ).status,
    413,
  );
  assert.equal(
    (
      await request("projects", cookie, {
        name: "bad.txt",
        type: "video/mp4",
        size: 20,
        key: randomUUID(),
      })
    ).status,
    422,
  );
  assert.equal(
    (
      await fetch(origin + "/api/auth/logout", {
        method: "POST",
        headers: { cookie, origin: "http://example.invalid" },
      })
    ).status,
    403,
  );
  for (const seconds of [1, 0, 7]) {
    const path = join(root, seconds + ".mp4");
    if (seconds)
      execFileSync(
        require("@ffmpeg-installer/ffmpeg").path,
        [
          "-loglevel",
          "error",
          "-f",
          "lavfi",
          "-i",
          "color=c=blue:s=320x240:d=" + seconds,
          "-c:v",
          "libx264",
          path,
        ],
        { windowsHide: true },
      );
    const bytes = seconds ? readFileSync(path) : Buffer.from("fake video");
    const input = {
      name: "clip.mp4",
      size: bytes.length,
      type: "video/mp4",
      key: randomUUID(),
    };
    const { id, url } = await (await request("projects", cookie, input)).json();
    assert.equal(
      (await (await request("projects", cookie, input)).json()).id,
      id,
    );
    const put = (session: string) =>
      fetch(origin + url, {
        method: "PUT",
        headers: { origin, cookie: session, "content-type": input.type },
        body: bytes,
      });
    assert.equal((await put(other)).status, 404);
    assert.equal((await put(cookie)).status, 204);
    assert.equal(
      (await request("projects/" + id + "/complete", other, {})).status,
      404,
    );
    assert.equal(
      (await request("projects/" + id + "/complete", cookie, {})).status,
      202,
    );
    await processInspection(id);
    const result = await db.projects.findOne({ _id: id });
    assert.equal(
      result?.state,
      seconds === 1 ? "ready" : "failed",
      result?.error,
    );
    const route = "projects/" + id + "/download";
    assert.equal((await request(route, other)).status, 404);
    if (seconds === 1) {
      assert.deepEqual(
        Buffer.from(await (await request(route, cookie)).arrayBuffer()),
        bytes,
      );
      assert.equal(
        (await request("projects/" + id + "/thumbnail", cookie)).status,
        200,
      );
    } else assert.equal((await request(route, cookie)).status, 404);
  }
  await request("auth/logout", cookie, {});
  assert.equal((await request("projects", refresh)).status, 401);
  assert.equal((await request("projects", cookie)).status, 401);
  const fresh = await request("auth/login", "", credentials);
  assert.equal(fresh.status, 200);
  assert.equal(
    (await db.users.findOne({ email: credentials.email }))?.coins,
    10,
  );
});
test("same video across projects has one segmentation charge, failed work refunds once and a retry checks funds", async () => {
  delete process.env.VEED_API_KEY;
  delete process.env.VEED_PUBLIC_ORIGIN;
  const email = "depth@example.test";
  const signup = await request("auth/signup", "", {
    email,
    password: "test-depth-only",
  });
  const cookie = signup.headers.get("set-cookie")!.split(";")[0];
  const owner = (await db.users.findOne({ email }))!._id;
  const base = {
    owner,
    hash: "identical-media",
    state: "ready" as const,
    type: "video/mp4",
    name: "one.mp4",
    size: 1000,
    source: "private/video",
    created: new Date(),
  };
  const projects = [randomUUID(), randomUUID()];
  await db.projects.insertMany(
    projects.map((_id) => ({ ...base, _id, key: randomUUID() })),
  );
  const create = (n: number, cost = 1, requestId: string = randomUUID()) =>
    request("projects/" + projects[n] + "/depth", cookie, {
      cost,
      requestId,
      provider: "veed",
    });
  assert.equal((await create(0)).status, 503);
  process.env.VEED_API_KEY = "test-only";
  assert.equal((await create(0)).status, 503);
  process.env.VEED_PUBLIC_ORIGIN = "https://video.example.test";
  assert.equal((await create(0, 0)).status, 409);
  const jobs = await Promise.all(
    [0, 1, 0, 1].map(async (n) => (await create(n)).json()),
  );
  const id = jobs[0].job;
  assert.ok(id);
  assert.ok(jobs.every((j) => j.job === id));
  const running = await claim(id, "segment");
  assert.ok(running);
  assert.equal((await db.users.findOne({ _id: owner }))!.coins, 9);
  await Promise.all([
    finish(running, { error: "no subject" }),
    finish(running, { error: "duplicate" }),
  ]);
  assert.equal((await db.users.findOne({ _id: owner }))!.coins, 10);
  assert.equal(await db.ledger.countDocuments({ job: id }), 2);
  const fallback = await (await create(0, 1, id)).json();
  {
    assert.equal(fallback.fallback, true);
    assert.equal(fallback.state, "queued");
    assert.equal(fallback.cost, 0);
    assert.equal(
      (await db.jobs.findOne({ _id: fallback.job }))?.maskProvider,
      "modnet",
    );
  }
  await db.users.updateOne({ _id: owner }, { $set: { coins: 0 } });
  const retry = (await (await create(1)).json()).job;
  assert.notEqual(id, retry);
  assert.equal(await claim(retry, "segment"), undefined);
  assert.equal((await db.jobs.findOne({ _id: retry }))!.state, "blocked");
  assert.equal(await db.ledger.countDocuments({ job: retry }), 0);
  assert.equal(
    await db.jobs.countDocuments({ owner, maskProvider: "modnet" }),
    1,
  );
  const free = await claim(fallback.job, "segment");
  assert.equal(free?.cost, 0);
  assert.equal(await db.ledger.countDocuments({ job: fallback.job }), 0);
  delete process.env.VEED_API_KEY;
  delete process.env.VEED_PUBLIC_ORIGIN;
});

test("hosted review accepts existing users and rejects new public accounts", async () => {
  const credentials = {
    email: "review-signin@example.test",
    password: "review-pass-test",
  };
  assert.equal((await request("auth/signup", "", credentials)).status, 200);
  const old = process.env.REVIEW_ONLY;
  process.env.REVIEW_ONLY = "1";
  try {
    assert.equal((await fetch(origin + "/healthz")).status, 200);
    assert.equal(
      (
        await request("auth/signup", "", {
          ...credentials,
          email: "uninvited@example.test",
        })
      ).status,
      403,
    );
    assert.equal((await request("auth/login", "", credentials)).status, 200);
  } finally {
    if (old === undefined) delete process.env.REVIEW_ONLY;
    else process.env.REVIEW_ONLY = old;
  }
});
