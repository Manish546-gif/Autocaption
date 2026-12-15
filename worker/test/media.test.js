import { existsSync } from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { extractAudio, probeVideo, renderThumbnail } from "../src/lib/media.js";

const samplePath = path.resolve(import.meta.dirname, "../../test-video.mp4");
const hasSample = existsSync(samplePath);

describe.skipIf(!hasSample)("media helpers", () => {
  it("probes the sample video", async () => {
    const probe = await probeVideo(samplePath);
    expect(probe.durationMs).toBeGreaterThanOrEqual(4000);
    expect(probe.durationMs).toBeLessThanOrEqual(6000);
    expect(probe.width).toBe(320);
    expect(probe.height).toBe(240);
    expect(probe.hasAudio).toBe(true);
  });

  it("extracts a mono 16 kHz MP3 for speech-to-text", async () => {
    const dir = await fsp.mkdtemp(path.join(os.tmpdir(), "subscript-media-"));
    try {
      const output = path.join(dir, "audio.mp3");
      const result = await extractAudio({ input: samplePath, output });
      expect(result.path).toBe(output);
      expect(result.sizeBytes).toBeGreaterThan(0);

      const stat = await fsp.stat(output);
      expect(stat.size).toBe(result.sizeBytes);

      const probe = await probeVideo(output);
      expect(probe.durationMs).toBeGreaterThan(4000);
      expect(probe.durationMs).toBeLessThan(6000);
    } finally {
      await fsp.rm(dir, { recursive: true, force: true });
    }
  });

  it("renders a private thumbnail from a frame", async () => {
    const dir = await fsp.mkdtemp(path.join(os.tmpdir(), "subscript-thumb-"));
    try {
      const output = path.join(dir, "thumb.jpg");
      await renderThumbnail({ input: samplePath, output, atMs: 500 });
      const stat = await fsp.stat(output);
      expect(stat.size).toBeGreaterThan(0);
    } finally {
      await fsp.rm(dir, { recursive: true, force: true });
    }
  });
});
