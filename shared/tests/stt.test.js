import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  AssemblyAiSpeechToText,
  DEFAULT_ASSEMBLYAI_MODELS,
  MockSpeechToText,
  createSpeechToText,
  mockTranscribe,
} from "../src/backend/stt.js";

const baseConfig = {
  sttProvider: "assemblyai",
  assemblyAiKey: "test-key-123",
  assemblyAiBase: "https://api.assemblyai.test",
  assemblyAiSpeechModels: "assemblyai-stt-3-7,universal-2",
  assemblyAiPollMs: 0,
};

let tempDir;

beforeAll(async () => {
  tempDir = await fsp.mkdtemp(path.join(os.tmpdir(), "subscript-stt-"));
});

afterAll(async () => {
  await fsp.rm(tempDir, { recursive: true, force: true });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("AssemblyAI request payload", () => {
  it("uses native code switching for Hinglish", () => {
    const stt = new AssemblyAiSpeechToText(baseConfig);
    const body = stt.requestBody({
      language: "hinglish",
      customWords: ["Subscript", "  ", "Subscript", "Mumbai"],
      context: "Mumbai street film voice over",
    });

    expect(body.audio_url).toBe("");
    expect(body.speech_models).toEqual([...DEFAULT_ASSEMBLYAI_MODELS]);
    expect(body.language_detection).toBe(true);
    expect(body).not.toHaveProperty("language_code");
    expect(body.keyterms_prompt).toEqual(["Subscript", "Mumbai"]);
    expect(body.prompt).toContain("Mumbai street film");
  });

  it("pins the single language for other languages", () => {
    const stt = new AssemblyAiSpeechToText(baseConfig);
    const tamil = stt.requestBody({ language: "tamil" });
    expect(tamil.language_code).toBe("ta");
    expect(tamil).not.toHaveProperty("language_detection");
    expect(tamil).not.toHaveProperty("keyterms_prompt");

    const hindi = stt.requestBody({ language: "hindi" });
    expect(hindi.language_code).toBe("hi");
  });

  it("honours ASSEMBLYAI_SPEECH_MODELS override", () => {
    const stt = new AssemblyAiSpeechToText({ ...baseConfig, assemblyAiSpeechModels: "universal-2" });
    expect(stt.requestBody({ language: "english-us" }).speech_models).toEqual(["universal-2"]);
  });
});

describe("AssemblyAI local upload transcription", () => {
  it("uploads audio, polls, and maps word timings", async () => {
    const audioPath = path.join(tempDir, "audio.mp3");
    await fsp.writeFile(audioPath, Buffer.from("fake-mp3-bytes"));

    const calls = [];
    const fetchMock = vi.fn(async (url, options = {}) => {
      calls.push({ url: String(url), options });
      if (String(url).endsWith("/v2/upload")) {
        return jsonResponse({ upload_url: "https://cdn.assemblyai.test/upload/abc" });
      }
      if (String(url).endsWith("/v2/transcript") && options.method === "POST") {
        return jsonResponse({ id: "transcript-1", status: "queued" });
      }
      if (String(url).endsWith("/v2/transcript/transcript-1")) {
        return jsonResponse({
          id: "transcript-1",
          status: "completed",
          language_code: "hi",
          words: [
            { text: "Mumbai", start: 0, end: 480, confidence: 0.97 },
            { text: "बारिश", start: 480, end: 900, confidence: 0.91 },
          ],
        });
      }
      return jsonResponse({ error: "unexpected" }, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const stt = new AssemblyAiSpeechToText(baseConfig);
    const result = await stt.transcribe({
      audioPath,
      language: "hinglish",
      customWords: ["Mumbai"],
      context: "voice over",
    });

    expect(result.provider).toBe("assemblyai");
    expect(result.transcriptId).toBe("transcript-1");
    expect(result.words).toEqual([
      { text: "Mumbai", startMs: 0, endMs: 480, confidence: 0.97 },
      { text: "बारिश", startMs: 480, endMs: 900, confidence: 0.91 },
    ]);

    const upload = calls.find((call) => call.url.endsWith("/v2/upload"));
    expect(upload.options.headers.authorization).toBe("test-key-123");
    expect(upload.options.headers["content-type"]).toBe("application/octet-stream");
    expect(Buffer.from(upload.options.body).toString()).toBe("fake-mp3-bytes");

    const submit = calls.find((call) => call.url.endsWith("/v2/transcript") && call.options.method === "POST");
    const payload = JSON.parse(submit.options.body);
    expect(payload.audio_url).toBe("https://cdn.assemblyai.test/upload/abc");
    expect(payload.language_detection).toBe(true);
    expect(payload.keyterms_prompt).toEqual(["Mumbai"]);
  });

  it("accepts a public URL without uploading", async () => {
    const calls = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url, options = {}) => {
        calls.push({ url: String(url), options });
        if (String(url).endsWith("/v2/transcript") && options.method === "POST") {
          return jsonResponse({ id: "t2" });
        }
        return jsonResponse({ status: "completed", words: [{ text: "hello", start: 0, end: 300, confidence: 0.9 }] });
      })
    );

    const stt = new AssemblyAiSpeechToText(baseConfig);
    const result = await stt.transcribe({ audioUrl: "https://example.com/a.mp3", language: "english-us" });
    expect(result.words).toHaveLength(1);
    expect(calls.some((call) => call.url.endsWith("/v2/upload"))).toBe(false);
    const payload = JSON.parse(calls[0].options.body);
    expect(payload.audio_url).toBe("https://example.com/a.mp3");
    expect(payload.language_code).toBe("en");
  });

  it("surfaces provider errors with status and detail", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ error: "invalid audio" }), { status: 400 }))
    );
    const stt = new AssemblyAiSpeechToText(baseConfig);
    await expect(stt.transcribe({ audioUrl: "https://example.com/a.mp3", language: "hindi" })).rejects.toThrow(
      /AssemblyAI POST \/v2\/transcript failed \(400\)/
    );
  });

  it("refuses placeholder or missing API keys", async () => {
    const missing = new AssemblyAiSpeechToText({ ...baseConfig, assemblyAiKey: "" });
    await expect(missing.transcribe({ audioUrl: "https://example.com/a.mp3" })).rejects.toThrow(
      /ASSEMBLYAI_API_KEY is not configured/
    );

    const placeholder = new AssemblyAiSpeechToText({ ...baseConfig, assemblyAiKey: "YOUR_ASSEMBLYAI_API_KEY_HERE" });
    await expect(placeholder.transcribe({ audioUrl: "https://example.com/a.mp3" })).rejects.toThrow(/placeholder/);
  });
});

describe("provider factory and mock", () => {
  it("creates the adapter selected by configuration", () => {
    expect(createSpeechToText({ sttProvider: "mock" })).toBeInstanceOf(MockSpeechToText);
    expect(createSpeechToText(baseConfig)).toBeInstanceOf(AssemblyAiSpeechToText);
    expect(() => createSpeechToText({ sttProvider: "unknown" })).toThrow(/Unsupported STT_PROVIDER/);
  });

  it("keeps the mock deterministic and inside the duration", () => {
    const first = mockTranscribe({ language: "hinglish", durationMs: 12_000 });
    const second = mockTranscribe({ language: "hinglish", durationMs: 12_000 });
    expect(first.words.length).toBeGreaterThan(0);
    expect(first.words).toEqual(second.words);
    expect(first.words.at(-1).endMs).toBeLessThan(12_000);
    expect(first.words.some((word) => word.confidence < 0.7)).toBe(true);
  });
});
