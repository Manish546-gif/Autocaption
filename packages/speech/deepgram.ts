import { readFile } from "node:fs/promises";
import { z } from "zod";
import { ensure, Problem } from "../db";
import { TemporaryError, type TranscriptionProvider } from "./index";
const channel = z.object({
  detected_language: z.string().optional(),
  alternatives: z
    .array(
      z.object({
        words: z.array(
          z.object({
            word: z.string(),
            punctuated_word: z.string().optional(),
            start: z.number(),
            end: z.number(),
            confidence: z.number().nullish(),
          }),
        ),
      }),
    )
    .min(1),
});
export const deepgram: TranscriptionProvider = {
  async transcribe(audioUrl, language) {
    const token = process.env.DEEPGRAM_API_KEY;
    ensure(token, 503, "Deepgram credentials missing");
    const url = new URL("https://api.deepgram.com/v1/listen");
    url.search = new URLSearchParams({
      model: "nova-3",
      punctuate: "true",
      encoding: "linear16",
      sample_rate: "16000",
      channels: "1",
      ...(language === "auto" ? { detect_language: "true" } : { language }),
    }).toString();
    const res = await fetch(url, {
      method: "POST",
      redirect: "error",
      headers: {
        Authorization: "Token " + token,
        "Content-Type": "application/octet-stream",
      },
      body: new Uint8Array(await readFile(audioUrl)),
      signal: AbortSignal.timeout(120000),
    });
    if (res.status === 429) throw new TemporaryError("Provider rate limit");
    ensure(
      res.ok,
      502,
      "Speech provider failed. Check credentials and availability.",
    );
    const parsed = channel.safeParse(
      (await res.json())?.results?.channels?.[0],
    );
    if (!parsed.success) throw new Problem(502, "Invalid speech response");
    return {
      language:
        parsed.data.detected_language ??
        (language === "auto" ? "und" : language),
      words: parsed.data.alternatives[0].words.map((w) => ({
        text: w.punctuated_word || w.word,
        start: w.start,
        end: w.end,
        confidence: w.confidence ?? null,
      })),
    };
  },
};
