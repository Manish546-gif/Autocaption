import { readFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";
import { z } from "zod";
import { ensure, Problem } from "../db";
import { TemporaryError, type TranscriptionProvider } from "./index";

// The worker supplies signed 16-bit mono PCM. Wrap it in a WAV header so
// the upload endpoint can determine sample rate and channel count.
function wav(pcm: Buffer) {
  const header = Buffer.alloc(44);
  header.write("RIFF");
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(16000, 24);
  header.writeUInt32LE(32000, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return new Uint8Array(Buffer.concat([header, pcm]));
}
const words = z.array(
  z.object({
    text: z.string(),
    start: z.number(),
    end: z.number(),
    confidence: z.number().nullish(),
  }),
);
export function assemblyAI(
  existing?: string,
  onSubmitted?: (id: string) => Promise<void>,
): TranscriptionProvider {
  return {
    async transcribe(audio, language) {
      const authorization = process.env.ASSEMBLYAI_API_KEY;
      ensure(authorization, 503, "AssemblyAI credentials missing");
      async function call(path: string, body?: BodyInit) {
        const res = await fetch("https://api.assemblyai.com/v2/" + path, {
          method: body ? "POST" : "GET",
          body,
          headers: {
            authorization: authorization!,
            "Content-Type":
              typeof body === "string"
                ? "application/json"
                : "application/octet-stream",
          },
          redirect: "error",
          signal: AbortSignal.timeout(90000),
        });
        if (res.status === 429 || (!body && res.status >= 500))
          throw new TemporaryError("AssemblyAI is temporarily unavailable");
        ensure(
          res.ok,
          502,
          "AssemblyAI request failed (" +
            res.status +
            "). Check provider settings.",
        );
        return res.json();
      }
      let id = existing;
      if (!id) {
        const upload = await call("upload", wav(await readFile(audio)));
        ensure(
          typeof upload.upload_url === "string",
          502,
          "Missing audio reference",
        );
        const job = await call(
          "transcript",
          JSON.stringify({
            audio_url: upload.upload_url,
            speech_models: ["assemblyai-stt-3-7", "universal-2"],
            ...(language === "auto"
              ? { language_detection: true }
              : { language_code: language }),
          }),
        );
        id = z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .parse(job.id);
        await onSubmitted?.(id);
      }
      const deadline = Date.now() + 600000;
      while (Date.now() < deadline) {
        await wait(2000);
        const result = await call("transcript/" + encodeURIComponent(id));
        if (result.status === "error")
          throw new Problem(502, "AssemblyAI could not transcribe this audio.");
        if (result.status === "completed") {
          const parsed = words.safeParse(result.words ?? []);
          ensure(parsed.success, 502, "Invalid AssemblyAI word timing");
          return {
            language:
              result.language_code || (language === "auto" ? "und" : language),
            model: result.speech_model_used,
            words: parsed.data.map((w) => ({
              text: w.text,
              start: w.start / 1000,
              end: w.end / 1000,
              confidence: w.confidence ?? null,
            })),
          };
        }
      }
      throw new TemporaryError("AssemblyAI timed out");
    },
  };
}
