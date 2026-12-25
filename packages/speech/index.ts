import { randomUUID } from "node:crypto";
import { ensure, Problem } from "../db";
export type Word = {
  text: string;
  start: number;
  end: number;
  confidence: number | null;
};
export type Language =
  "auto" | "en" | "hi" | "es" | "fr" | "de" | "pt" | "it" | "ja";
export const languages = [
  "auto",
  "en",
  "hi",
  "es",
  "fr",
  "de",
  "pt",
  "it",
  "ja",
] as const;
export interface TranscriptionProvider {
  transcribe(
    audioUrl: URL,
    language: Language,
  ): Promise<{ language: string; words: Word[]; model?: string }>;
}
export type TimedWord = {
  id: string;
  estimated?: boolean;
  text: string;
  startMs: number;
  endMs: number;
  confidence: number | null;
};
export type Transcript = {
  _id: string;
  project: string;
  owner: string;
  provider: string;
  model: string;
  language: string;
  words: TimedWord[];
  created: Date;
};
export class TemporaryError extends Error {}
export function normalize(words: Word[], duration: number): TimedWord[] {
  const end = Math.round(duration * 1000);
  ensure(
    Number.isSafeInteger(end) && end > 0 && words.length <= 50000,
    422,
    "Invalid timeline",
  );
  const out: TimedWord[] = [];
  for (const w of words) {
    const text = w.text.trim();
    if (!text) continue;
    const prev = out.at(-1);
    const startMs = Math.round(w.start * 1000),
      endMs = Math.min(end, Math.round(w.end * 1000));
    ensure(
      Number.isFinite(w.start) &&
        Number.isFinite(w.end) &&
        w.start >= 0 &&
        w.end >= w.start &&
        text.length <= 256 &&
        (w.confidence === null ||
          (Number.isFinite(w.confidence) &&
            w.confidence >= 0 &&
            w.confidence <= 1)),
      422,
      "Invalid word metadata",
    );
    if (prev && /^\p{P}+$/u.test(text)) {
      prev.text += text;
      continue;
    }
    ensure(
      startMs < end && (!prev || startMs >= prev.startMs),
      422,
      "Out-of-order or out-of-range speech timestamps",
    );
    out.push({
      id: randomUUID(),
      text,
      startMs,
      endMs,
      confidence: w.confidence,
    });
  }
  // When several words share one boundary, keep every word and explicitly
  // mark the inferred boundaries within the provider's enclosing interval.
  for (let i = 0; i < out.length; i++) {
    const w = out[i],
      prev = out[i - 1];
    const start = Math.max(w.startMs, prev?.endMs ?? 0);
    if (w.endMs > start) {
      w.startMs = start;
      continue;
    }
    const first = prev && w.startMs <= prev.endMs ? i - 1 : i;
    let last = i;
    const left = out[first].startMs;
    let right = Math.max(w.endMs, prev?.endMs ?? 0);
    while (
      last + 1 < out.length &&
      out[last + 1].startMs <= right &&
      out[last + 1].endMs <= right
    )
      last++;
    if (right === left) right = out[last + 1]?.startMs ?? end;
    if (right === left && last + 1 < out.length) right = out[++last].endMs;
    const width = (right - left) / (last - first + 1);
    ensure(width >= 1, 422, "Insufficient timing information");
    for (let n = first; n <= last; n++) {
      out[n].startMs = Math.round(left + (n - first) * width);
      out[n].endMs = Math.round(left + (n - first + 1) * width);
      out[n].estimated = true;
    }
    i = last;
  }
  ensure(
    out.length > 0,
    422,
    "No speech detected. Check the audio or language.",
  );
  ensure(
    Buffer.byteLength(JSON.stringify(out)) < 8_000_000,
    422,
    "Transcript too large",
  );
  return out;
}
export function policy(duration: number) {
  const provider = process.env.TRANSCRIPTION_PROVIDER || "local";
  ensure(
    provider === "local" ||
      provider === "deepgram" ||
      provider === "assemblyai",
    503,
    "Unknown speech provider",
  );
  const model =
    provider === "local"
      ? "Xenova/whisper-tiny"
      : provider === "assemblyai"
        ? "assemblyai-stt-3-7 / universal-2"
        : "nova-3";
  ensure(
    provider !== "assemblyai" || !!process.env.ASSEMBLYAI_API_KEY,
    503,
    "AssemblyAI credentials missing",
  );
  const unit = process.env.CAPTION_BILLING || "free";
  const rate = Number(process.env.CAPTION_COINS);
  ensure(
    unit === "free" ||
      (["video", "minute"].includes(unit) &&
        Number.isSafeInteger(rate) &&
        rate > 0 &&
        rate <= 100000),
    503,
    "Configure caption pricing first",
  );
  ensure(
    provider !== "deepgram" || !!process.env.DEEPGRAM_API_KEY,
    503,
    "Deepgram credentials are missing",
  );
  ensure(
    provider === "local" || !!process.env.CAPTION_BILLING,
    503,
    "Set an explicit caption billing policy before hosted transcription",
  );
  const cost =
    unit === "free"
      ? 0
      : rate * (unit === "minute" ? Math.ceil(duration / 60) : 1);
  ensure(Number.isSafeInteger(cost) && cost >= 0, 503, "Invalid caption price");
  return {
    provider,
    model,
    unit,
    rate: unit === "free" ? 0 : rate,
    cost,
  } as const;
}
export type Quote = ReturnType<typeof policy>;
