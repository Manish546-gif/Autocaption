import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mkdtemp, rm, readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { db, ensure, Problem } from "../../../packages/db";
import { download, bounded } from "../../../packages/infrastructure/storage";
import { claim, finish } from "../../../packages/services/billing";
import { normalize, TemporaryError } from "../../../packages/speech";
import { deepgram } from "../../../packages/speech/deepgram";
import { whisper } from "../../../packages/speech/local";
import { assemblyAI } from "../../../packages/speech/assemblyai";

async function extract(source: string, dest: string, duration: number) {
  try {
    await promisify(execFile)(
      process.env.FFMPEG_PATH || require("@ffmpeg-installer/ffmpeg").path,
      [
        "-nostdin",
        "-v",
        "error",
        "-protocol_whitelist",
        "file",
        "-format_whitelist",
        "mov,matroska,webm",
        "-max_alloc",
        "134217728",
        "-threads",
        "2",
        "-copyts",
        "-start_at_zero",
        "-i",
        source,
        "-map",
        "0:a:0",
        "-vn",
        "-t",
        String(duration),
        "-af",
        "aresample=16000:async=1:first_pts=0",
        "-ac",
        "1",
        "-ar",
        "16000",
        "-f",
        "s16le",
        dest,
      ],
      {
        windowsHide: true,
        timeout: 90000,
        env: { SystemRoot: process.env.SystemRoot, PATH: process.env.PATH },
      },
    );
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT")
      throw new Problem(503, "FFmpeg unavailable");
    throw new Problem(
      422,
      "Cannot extract audio. Check that the video has an audio track.",
    );
  }
  const raw = await readFile(dest);
  const samples = new Int16Array(raw.buffer, raw.byteOffset, raw.length / 2);
  ensure(
    samples.some((v) => Math.abs(v) > 32),
    422,
    "No speech detected. The audio is silent.",
  );
}
export async function processSpeech(id: string) {
  const j = await claim(id, "transcribe");
  if (!j) return;
  let folder: string | undefined;
  const filter = { _id: id, state: "running" as const, attempt: j.attempt };
  const beat = setInterval(
    () =>
      db.jobs
        .updateOne(filter, { $set: { lease: new Date(Date.now() + 180000) } })
        .catch(() => {}),
    30000,
  );
  async function stage(stage: string, submitted = false) {
    const result = await db.jobs.updateOne(filter, {
      $set: { stage, submitted },
    });
    ensure(result.matchedCount, 409, "Attempt expired");
  }
  try {
    const p = await db.projects.findOne({
      _id: j.project,
      owner: j.owner,
      state: "ready",
      speechJob: id,
    });
    ensure(p?.source && p.duration && j.speech, 422, "Source unavailable");
    const { language, quote } = j.speech;
    await stage("Extracting audio");
    folder = await mkdtemp(join(tmpdir(), "speech-"));
    const source = join(folder, "input"),
      audio = join(folder, "audio.pcm");
    await bounded(await download(p.source), source, p.size);
    await extract(source, audio, p.duration);
    const hosted = quote.provider !== "local";
    await stage(
      hosted
        ? quote.provider === "assemblyai"
          ? "Transcribing with AssemblyAI"
          : "Transcribing with Deepgram"
        : "Transcribing locally",
      hosted,
    );
    const provider =
      quote.provider === "assemblyai"
        ? assemblyAI(j.externalId, async (externalId) => {
            const write = await db.jobs.updateOne(filter, {
              $set: { externalId },
            });
            ensure(write.matchedCount, 409, "Attempt expired");
          })
        : hosted
          ? deepgram
          : whisper;
    const result = !hosted && process.env.REVIEW_LOW_MEMORY
      ? await isolatedSpeech(audio, language)
      : await provider.transcribe(pathToFileURL(audio), language);
    const words = normalize(result.words, p.duration);
    await finish(j, {
      publish: async (session) => {
        await db.transcripts.insertOne(
          {
            _id: id,
            project: p._id,
            owner: p.owner,
            language: result.language,
            provider: quote.provider,
            model: result.model || quote.model,
            words,
            created: new Date(),
          },
          { session },
        );
        const update = await db.projects.updateOne(
          { _id: p._id, owner: p.owner, speechJob: id },
          { $set: { transcript: id, editVersion: 0 } },
          { session },
        );
        ensure(update.matchedCount, 409, "Project changed");
      },
    });
  } catch (e) {
    const known = e instanceof TemporaryError || e instanceof Problem;
    const hosted = j.speech?.quote.provider !== "local";
    const retry = e instanceof TemporaryError || (!known && !hosted);
    await finish(j, {
      error: known
        ? e.message
        : hosted
          ? "Provider outcome uncertain. Review before retrying."
          : "Local transcription failed. Check model availability and storage.",
      retry,
    });
  } finally {
    clearInterval(beat);
    if (folder) await rm(folder, { recursive: true, force: true });
  }
}
let busy = false;
export async function dispatchSpeech(schedule = processSpeech) {
  if (busy) return;
  busy = true;
  try {
    const j = await db.jobs.findOne(
      {
        kind: "transcribe",
        $or: [
          { state: "queued" },
          { state: "running", lease: { $lt: new Date() } },
        ],
      },
      { sort: { created: 1 } },
    );
    if (j) await schedule(j._id);
  } finally {
    busy = false;
  }
}

async function isolatedSpeech(audio: string, language: string): ReturnType<typeof whisper.transcribe> {
  const output = audio + ".json";
  await promisify(execFile)(process.execPath,
    ["--import", "tsx", "apps/workers/src/reviewSpeech.ts", audio, language, output],
    { timeout: 600000, killSignal: "SIGKILL" });
  return JSON.parse(await readFile(output, "utf8"));
}
