import {test} from 'vitest'
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { startMongo } from "../infra/mongo";
import { db, connect, close } from "../packages/db";
import { normalize, policy } from "../packages/speech";
test("collapsed timestamps retain distinct words with marked estimates", () => {
  const words = normalize(
    ["one", "two", "three"].map((text, i) => ({
      text,
      start: i ? 0.6 : 0,
      end: 0.6,
      confidence: null,
    })),
    1,
  );
  assert.deepEqual(
    words.map((w) => [w.text, w.startMs, w.endMs, w.estimated]),
    [
      ["one", 0, 200, true],
      ["two", 200, 400, true],
      ["three", 400, 600, true],
    ],
  );
});
import { save } from "../packages/infrastructure/storage";
import { createApp } from "../apps/api/server";
import { processSpeech } from "../apps/workers/src/speech";

test("word normalization preserves punctuation, gaps, multilingual text and nullable confidence", () => {
  const first = { text: "  Hello", start: 0.1234, end: 0.44, confidence: 0.9 };
  const words = normalize(
    [
      first,
      { text: ",", start: 0.44, end: 0.44, confidence: null },
      { text: "दोस्त", start: 0.42, end: 0.8, confidence: null },
      { text: "again!", start: 1.7, end: 2.1, confidence: 1 },
    ],
    2,
  );
  assert.deepEqual(
    words.map(({ id, ...w }) => w),
    [
      { text: "Hello,", startMs: 123, endMs: 440, confidence: 0.9 },
      { text: "दोस्त", startMs: 440, endMs: 800, confidence: null },
      { text: "again!", startMs: 1700, endMs: 2000, confidence: 1 },
    ],
  );
  assert.equal(new Set(words.map((w) => w.id)).size, 3);
  for (const invalid of [
    [],
    [{ ...first, start: -1 }],
    [{ ...first, end: Infinity }],
    [{ ...first, confidence: 2 }],
    [first, { ...first, start: 0.01 }],
  ])
    assert.throws(() => normalize(invalid, 2));
});

test("hosted provider contract, isolation, price checks, reruns, immutable results and refunds", async () => {
  const root = mkdtempSync(join(tmpdir(), "speech-check-"));
  const saved = globalThis.fetch;
  Object.assign(process.env, {
    MEDIA_ROOT: root,
    STUDIO_LOCAL: "1",
    NODE_ENV: "test",
    TRANSCRIPTION_PROVIDER: "deepgram",
    DEEPGRAM_API_KEY: "test-only",
    CAPTION_BILLING: "minute",
    CAPTION_COINS: "2",
    SIGNUP_BONUS_COINS: "10",
  });
  assert.equal(policy(60).cost, 2);
  assert.equal(policy(60.01).cost, 4);
  const rs = await startMongo();
  await connect();
  const app = createApp().listen(0, "127.0.0.1");
  await new Promise((resolve) => app.once("listening", resolve));
  try {
    const origin = (process.env.APP_ORIGIN =
      "http://127.0.0.1:" + (app.address() as { port: number }).port);
    async function login(email: string) {
      const response = await saved(origin + "/api/auth/signup", {
        method: "POST",
        headers: { origin, "content-type": "application/json" },
        body: JSON.stringify({ email, password: "temporary-test-only" }),
      });
      return response.headers.get("set-cookie")!.split(";")[0];
    }
    const cookie = await login("reader@example.test"),
      other = await login("second@example.test");
    const owner = (await db.users.findOne({ email: "reader@example.test" }))!
      ._id;
    const id = randomUUID(),
      file = join(root, "video.mp4");
    execFileSync(
      require("@ffmpeg-installer/ffmpeg").path,
      [
        "-v",
        "error",
        "-f",
        "lavfi",
        "-i",
        "color=s=160x120:d=2",
        "-f",
        "lavfi",
        "-i",
        "sine=frequency=300:duration=2",
        "-c:v",
        "libx264",
        "-c:a",
        "aac",
        file,
      ],
      { windowsHide: true },
    );
    await save("private/test", file, "video/mp4");
    await db.projects.insertOne({
      _id: id,
      key: randomUUID(),
      owner,
      state: "ready",
      duration: 2,
      name: "test.mp4",
      size: statSync(file).size,
      type: "video/mp4",
      source: "private/test",
      created: new Date(),
    });
    const api = (session: string, body?: unknown) =>
      saved(origin + "/api/projects/" + id + "/speech", {
        method: body ? "POST" : "GET",
        headers: {
          cookie: session,
          origin,
          "content-type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    const post = {
      provider: "deepgram",
      language: "auto",
      key: randomUUID(),
      previous: null,
      cost: 2,
    };
    assert.equal((await api(other)).status, 404);
    assert.equal((await api(other, post)).status, 404);
    assert.equal((await api(cookie, { ...post, cost: 0 })).status, 409);
    assert.equal((await api(cookie, post)).status, 202);
    assert.equal((await api(cookie, post)).status, 202);
    assert.equal(
      (await api(cookie, { ...post, key: randomUUID() })).status,
      409,
    );
    let count = 0;
    globalThis.fetch = async (input, init) => {
      count++;
      const url = new URL(String(input));
      assert.equal(url.hostname, "api.deepgram.com");
      assert.equal(url.searchParams.get("detect_language"), "true");
      assert.equal((init?.body as Uint8Array).length, 64000);
      return Response.json({
        results: {
          channels: [
            {
              detected_language: "en",
              alternatives: [
                {
                  words: [
                    {
                      word: "welcome",
                      punctuated_word: "Welcome!",
                      start: 0.11,
                      end: 0.64,
                      confidence: 0.97,
                    },
                  ],
                },
              ],
            },
          ],
        },
      });
    };
    await processSpeech(post.key);
    const result = await (await api(cookie)).json();
    assert.equal(result.job.state, "succeeded", result.job.error);
    assert.equal(result.transcript.words[0].startMs, 110);
    assert.equal(result.transcript.words[0].text, "Welcome!");
    assert.equal(count, 1);
    assert.equal((await api(other)).status, 404);
    const next = { ...post, key: randomUUID(), previous: post.key };
    assert.equal((await api(cookie, next)).status, 202);
    globalThis.fetch = async () => new Response("", { status: 429 });
    await processSpeech(next.key);
    await db.jobs.updateOne(
      { _id: next.key },
      { $set: { lease: new Date(0) } },
    );
    globalThis.fetch = async () =>
      Response.json({
        results: { channels: [{ alternatives: [{ words: [] }] }] },
      });
    await processSpeech(next.key);
    const failed = await (await api(cookie)).json();
    assert.equal(failed.job.state, "failed");
    assert.deepEqual(failed.transcript, result.transcript);
    assert.equal((await db.users.findOne({ _id: owner }))!.coins, 8);
    assert.equal(await db.ledger.countDocuments({ job: next.key }), 2);
    assert.equal(await db.transcripts.countDocuments({ owner }), 1);
  } finally {
    globalThis.fetch = saved;
    app.close();
    await close();
    await rs.stop();
    rmSync(root, { recursive: true, force: true });
  }
});
