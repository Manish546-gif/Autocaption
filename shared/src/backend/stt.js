import fsp from "node:fs/promises";
import { LANGUAGES, LIMITS } from "../constants.js";

const HINGLISH_LINES = [
  "sab kuch thoda slower, thoda more cinematic lagta hai",
  "yeh shehar apni hi speed mein chalta hai",
  "har frame mein ek kahani chhupi hui hai",
  "main wapas aata hoon, kyunki yahan roshni alag hai",
  "camera uthao aur jo dikhta hai woh likho",
  "baarish ke baad sadak aur bhi zyada sundar lagti hai",
  "yeh kahani abhi baaki hai",
  "ek shot mein poori duniya samajh aa jaati hai",
  "log kehte hain Mumbai kabhi rukta nahi",
  "aur main? main bas frame ke andar rehna chahta hoon",
];

const HINDI_LINES = [
  "यह शहर अपनी ही गति से चलता है",
  "हर फ्रेम में एक कहानी छिपी हुई है",
  "मैं वापस आता हूं क्योंकि यहां रोशनी अलग है",
  "बारिश के बाद सड़क और भी सुंदर लगती है",
  "यह कहानी अभी बाकी है",
  "लोग कहते हैं मुंबई कभी रुकता नहीं",
];

const TAMIL_LINES = [
  "இந்த நகரம் அதன் வேகத்தில் நகர்கிறது",
  "ஒவ்வொரு பிரேமிலும் ஒரு கதை மறைந்திருக்கிறது",
  "மழைக்குப் பிறகு தெரு இன்னும் அழகாக இருக்கிறது",
];

const ENGLISH_LINES = [
  "everything feels a little slower, a little more cinematic",
  "this city moves at its own speed",
  "there is a story hidden in every frame",
  "after the rain the street looks even more beautiful",
  "I keep coming back because the light is different here",
];

const CORPUS = {
  hinglish: HINGLISH_LINES,
  hindi: HINDI_LINES,
  tamil: TAMIL_LINES,
  english: ENGLISH_LINES,
};

function linesFor(language) {
  return CORPUS[language] || CORPUS.hinglish;
}

/** AssemblyAI speech models, in fallback order. Override with ASSEMBLYAI_SPEECH_MODELS. */
export const DEFAULT_ASSEMBLYAI_MODELS = Object.freeze(["assemblyai-stt-3-7", "universal-2"]);

/** AssemblyAI rejects a local upload larger than 2.2 GB; videos are capped well below that. */
export const ASSEMBLYAI_MAX_UPLOAD_BYTES = 2_200_000_000;

function parseModels(value) {
  const list = String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return list.length ? list : [...DEFAULT_ASSEMBLYAI_MODELS];
}

const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Deterministic mock transcription. Timings scale to the real duration and
 * every ninth word is deliberately low-confidence so the editor's review
 * affordance can be exercised without a paid STT key.
 */
export function mockTranscribe({ language = "hinglish", durationMs = 24000, filename = "" }) {
  const targetMs = Math.max(4000, Math.min(Number(durationMs) || 24000, LIMITS.MAX_TIMELINE_MS));
  const lines = linesFor(language);
  const words = [];
  let cursor = Math.min(420, targetMs * 0.02);
  let lineIndex = 0;
  let wordIndex = 0;

  while (cursor < targetMs - 400 && words.length < 2500) {
    const line = lines[lineIndex % lines.length];
    const parts = line.split(/\s+/).filter(Boolean);
    for (const text of parts) {
      const duration = Math.max(170, Math.min(760, 90 + text.length * 62));
      if (cursor + duration > targetMs - 120) break;
      const confidence =
        wordIndex % 11 === 7 ? 0.58 : wordIndex % 7 === 3 ? 0.66 : 0.88 + ((wordIndex * 7) % 11) / 100;
      words.push({
        text,
        startMs: Math.round(cursor),
        endMs: Math.round(cursor + duration),
        confidence: Math.min(0.99, confidence),
      });
      cursor += duration + 42;
      wordIndex += 1;
    }
    cursor += 240;
    lineIndex += 1;
  }

  return {
    provider: "mock",
    language,
    filename,
    words,
  };
}

export class MockSpeechToText {
  constructor(config) {
    this.config = config;
    this.name = "mock";
  }

  async transcribe({ language, durationMs, filename }) {
    return mockTranscribe({ language, durationMs, filename });
  }
}

/**
 * Real AssemblyAI adapter.
 *
 * Accepts either a local `audioPath` (preferred: the worker extracts a small
 * mono MP3 first) or a public `audioUrl`. A local file is uploaded through
 * AssemblyAI's `/v2/upload` endpoint, which returns a URL valid for
 * transcription, so private storage never needs to be exposed publicly.
 */
export class AssemblyAiSpeechToText {
  constructor(config) {
    this.config = config;
    this.name = "assemblyai";
    this.models = parseModels(config?.assemblyAiSpeechModels);
    this.initialPollMs = Math.max(0, Number(config?.assemblyAiPollMs ?? 2000));
  }

  get apiKey() {
    const key = String(this.config?.assemblyAiKey || "").trim();
    if (!key) throw new Error("ASSEMBLYAI_API_KEY is not configured");
    if (/^YOUR_/i.test(key)) throw new Error("ASSEMBLYAI_API_KEY is still the placeholder value from .env.example");
    return key;
  }

  get baseUrl() {
    return String(this.config?.assemblyAiBase || "https://api.assemblyai.com").replace(/\/+$/, "");
  }

  languageCode(language) {
    return LANGUAGES.find((item) => item.id === language)?.sttCode || "hi";
  }

  /** Build the /v2/transcript payload. Exposed for tests. */
  requestBody({ language = "hinglish", customWords = [], context = "" } = {}) {
    const body = {
      audio_url: "",
      speech_models: this.models,
    };

    if (language === "hinglish") {
      // AssemblyAI-STT-3.7 code-switches English <-> Hindi natively.
      body.language_detection = true;
    } else {
      body.language_code = this.languageCode(language);
    }

    const keyterms = [...new Set(customWords.map((word) => String(word).trim()).filter(Boolean))].slice(0, 1000);
    if (keyterms.length) body.keyterms_prompt = keyterms;

    const prompt = String(context || "").trim();
    if (prompt) body.prompt = prompt.slice(0, 2000);

    return body;
  }

  async request(url, options = {}, { retries = 3, timeoutMs = 300_000 } = {}) {
    let attempt = 0;
    for (;;) {
      let response;
      try {
        response = await fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) });
      } catch (error) {
        if (attempt >= retries) {
          throw new Error(`AssemblyAI request failed: ${error.message}`, { cause: error });
        }
        await sleep(1000 * 2 ** attempt);
        attempt += 1;
        continue;
      }

      if (response.ok) return response;

      const detail = await response.text().catch(() => "");
      if (RETRYABLE_STATUS.has(response.status) && attempt < retries) {
        const retryAfter = Number(response.headers.get("retry-after"));
        await sleep(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 1000 * 2 ** attempt);
        attempt += 1;
        continue;
      }

      const suffix = detail ? `: ${detail.slice(0, 400)}` : "";
      throw new Error(`AssemblyAI ${options.method || "GET"} ${new URL(url).pathname} failed (${response.status})${suffix}`);
    }
  }

  /** Upload a local audio file and return the AssemblyAI-hosted URL. */
  async uploadFile(audioPath) {
    const stat = await fsp.stat(audioPath);
    if (!stat.size) throw new Error("Extracted audio is empty");
    if (stat.size > ASSEMBLYAI_MAX_UPLOAD_BYTES) {
      throw new Error(`Audio is larger than AssemblyAI's ${ASSEMBLYAI_MAX_UPLOAD_BYTES} byte upload limit`);
    }
    const data = await fsp.readFile(audioPath);
    const response = await this.request(`${this.baseUrl}/v2/upload`, {
      method: "POST",
      headers: {
        authorization: this.apiKey,
        "content-type": "application/octet-stream",
      },
      body: data,
    });
    const body = await response.json();
    if (!body?.upload_url) throw new Error("AssemblyAI did not return an upload URL");
    return body.upload_url;
  }

  async transcribe({ audioPath, audioUrl, language, customWords = [], context = "" }) {
    const key = this.apiKey;
    let url = audioUrl;
    if (!url) {
      if (!audioPath) throw new Error("AssemblyAI transcription needs an audio file or a public URL");
      url = await this.uploadFile(audioPath);
    }

    const payload = { ...this.requestBody({ language, customWords, context }), audio_url: url };
    const created = await this.request(`${this.baseUrl}/v2/transcript`, {
      method: "POST",
      headers: { authorization: key, "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const { id } = await created.json();
    if (!id) throw new Error("AssemblyAI did not return a transcript id");

    const deadline = Date.now() + 15 * 60 * 1000;
    let pollDelay = this.initialPollMs;
    while (Date.now() < deadline) {
      await sleep(pollDelay);
      pollDelay = Math.min(8000, pollDelay + 500);
      const response = await this.request(`${this.baseUrl}/v2/transcript/${id}`, {
        headers: { authorization: key },
      });
      const body = await response.json();
      if (body.status === "completed") {
        return {
          provider: "assemblyai",
          language,
          transcriptId: id,
          languageCode: body.language_code || null,
          text: body.text || "",
          words: (body.words || []).map((word) => ({
            text: word.text,
            startMs: Math.round(word.start),
            endMs: Math.round(word.end),
            confidence: word.confidence,
          })),
        };
      }
      if (body.status === "error") {
        throw new Error(`AssemblyAI error: ${body.error || "unknown"}`);
      }
    }
    throw new Error("AssemblyAI transcription timed out");
  }
}

export function createSpeechToText(config) {
  if (config.sttProvider === "mock") return new MockSpeechToText(config);
  if (config.sttProvider === "assemblyai") return new AssemblyAiSpeechToText(config);
  throw new Error(`Unsupported STT_PROVIDER: ${config.sttProvider}`);
}
