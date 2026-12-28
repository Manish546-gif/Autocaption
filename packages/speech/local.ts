import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { ensure } from "../db";
import type { TranscriptionProvider } from "./index";
async function load() {
  const { env, pipeline, Tensor } = await import("@huggingface/transformers");
  env.cacheDir = resolve(process.env.WHISPER_CACHE || ".local/models");
  const asr = await pipeline(
    "automatic-speech-recognition",
    "Xenova/whisper-tiny",
    { dtype: "q8", ...(process.env.REVIEW_LOW_MEMORY ? {
      session_options: { intraOpNumThreads: 1, interOpNumThreads: 1, enableCpuMemArena: false, enableMemPattern: false }
    } : {}) },
  );
  return { asr, Tensor };
}
let loading: ReturnType<typeof load> | undefined;
// Split at the quietest sustained gap near each window end. Keep offsets in
// whole samples so the clock cannot drift across many windows.
function* windows(audio: Float32Array) {
  const rate = 16000,
    block = 320;
  let offset = 0;
  while (offset < audio.length) {
    const stop = Math.min(offset + rate * 16, audio.length);
    let cut = stop;
    if (stop < audio.length) {
      let run = 0,
        best = 0,
        min = Infinity;
      for (let pos = offset + rate * 7; pos < stop; pos += block) {
        let energy = 0;
        for (let n = pos; n < pos + block; n++) energy += audio[n] * audio[n];
        if (energy / block < 0.000015) {
          run++;
          if (run >= best && run >= 9) {
            best = run;
            cut = pos + block - Math.floor(run / 2) * block;
          }
        } else run = 0;
        if (!best && energy < min && pos > offset + rate * 12) {
          min = energy;
          cut = pos;
        }
      }
    }
    yield { samples: audio.subarray(offset, cut), offset: offset / rate };
    offset = cut;
  }
}
export const whisper: TranscriptionProvider = {
  async transcribe(audioUrl, language) {
    const raw = await readFile(audioUrl);
    const audio = Float32Array.from(
      new Int16Array(raw.buffer, raw.byteOffset, raw.length / 2),
      (n) => n / 32768,
    );
    const { asr, Tensor } = await (loading ??= load().catch((e) => {
      loading = undefined;
      throw e;
    }));
    let detected: string = language;
    if (language === "auto") {
      // Transformers.js v3 otherwise defaults to English. Rank language tokens at decoder step one.
      const config = asr.model.generation_config as unknown as {
        decoder_start_token_id: number;
        lang_to_id: Record<string, number>;
      };
      const { input_features } = await asr.processor(audio.subarray(0, 480000));
      const { logits } = await asr.model({
        input_features,
        decoder_input_ids: new Tensor(
          "int64",
          BigInt64Array.of(BigInt(config.decoder_start_token_id)),
          [1, 1],
        ),
      });
      detected = Object.entries(config.lang_to_id)
        .sort((a, b) => logits.data[b[1]] - logits.data[a[1]])[0][0]
        .slice(2, -2);
    }
    const words = [];
    for (const { samples, offset } of windows(audio)) {
      if (!samples.some((n) => Math.abs(n) > 0.001)) continue;
      const result = await asr(samples, {
        language: detected,
        task: "transcribe",
        return_timestamps: "word",
      });
      ensure(
        !Array.isArray(result) && result.chunks,
        422,
        "No spoken words found",
      );
      const length = samples.length / 16000;
      for (const c of result.chunks) {
        const [start, end] = c.timestamp;
        if (start == null || start >= length) continue;
        words.push({
          text: c.text,
          start: offset + start,
          end: offset + Math.min(length, end ?? length),
          confidence: null,
        });
      }
    }
    return { language: detected, words };
  },
};
