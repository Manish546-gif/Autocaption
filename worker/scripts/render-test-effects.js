/**
 * Renders a short synthetic caption clip per effect to prove the worker's
 * Remotion pipeline, fonts and effect components work headlessly. This is a
 * manual verification script (not part of `npm test`).
 *
 *   npm run render:test-effects -- --effects=fade,pop,karaoke
 *   npm run render:test-effects -- --all
 *   npm run render:test-effects -- --all --overlay
 *   npm run render:test-effects -- --presets --language-mp4 --overlay-preset
 *
 * `--presets` renders one still per preset in English, Hinglish and Hindi and
 * writes `preset-results.json` next to the frames. EFFECTS.md records those
 * results.
 */
import fsp from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { renderStill, selectComposition } from "@remotion/renderer";
import { EFFECT_PRESETS } from "@subscript/shared/effects/presets";
import { TEXT_EFFECT_IDS } from "@subscript/shared/effects/registry";
import { defaultStyleFor } from "@subscript/shared/templates";
import { getServeUrl, renderCaptionVideo, resolveBrowserExecutable } from "../src/renderer/render.js";
import { ffprobePath, probeVideo } from "../src/lib/media.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, "../../server/.data/render-tests");

const CAPTIONS = [
  {
    id: "cap_1",
    startMs: 0,
    endMs: 900,
    words: [
      { id: "w1", text: "The city", startMs: 0, endMs: 380, confidence: 0.98 },
      { id: "w2", text: "moves", startMs: 420, endMs: 780, confidence: 0.96 },
    ],
  },
  {
    id: "cap_2",
    startMs: 1000,
    endMs: 2000,
    words: [
      { id: "w3", text: "at its", startMs: 1000, endMs: 1350, confidence: 0.94 },
      { id: "w4", text: "own pace.", startMs: 1400, endMs: 1950, confidence: 0.97 },
    ],
  },
];

function parseArgs(argv) {
  const args = {
    effects: ["boxHighlight", "pop", "karaoke", "typewriter"],
    overlay: false,
    presets: false,
    languageMp4: false,
    overlayPreset: false,
  };
  for (const arg of argv) {
    if (arg === "--all") args.effects = TEXT_EFFECT_IDS;
    else if (arg === "--presets") args.presets = true;
    else if (arg === "--language-mp4") args.languageMp4 = true;
    else if (arg === "--overlay-preset") args.overlayPreset = true;
    else if (arg.startsWith("--effects=")) args.effects = arg.split("=")[1].split(",").filter(Boolean);
    else if (arg === "--overlay") args.overlay = true;
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
await fsp.mkdir(outDir, { recursive: true });
const results = [];

if (args.presets || args.languageMp4 || args.overlayPreset) {
  const presetDir = path.join(outDir, "preset-frames");
  await fsp.mkdir(presetDir, { recursive: true });
  const browserExecutable = resolveBrowserExecutable();
  const serveUrl = await getServeUrl();
  const languages = {
    english: ["Hello", "world", "moves", "forward"],
    hinglish: ["Yeh", "story", "abhi", "baaki", "hai"],
    hindi: ["नमस्ते", "दुनिया", "आगे", "बढ़ती", "है"],
  };

  const captionsFor = (words) => {
    const wordDurationMs = 360;
    return [{
      id: "caption-test",
      startMs: 0,
      endMs: words.length * wordDurationMs,
      words: words.map((text, index) => ({
        id: `word-${index}`,
        text,
        startMs: index * wordDurationMs,
        endMs: (index + 1) * wordDurationMs - 20,
        confidence: 1,
      })),
    }];
  };

  if (args.presets) {
    const manifest = [];
    for (const preset of EFFECT_PRESETS) {
      if (!preset.available) {
        results.push({ effectId: preset.id, ok: false, skipped: preset.unavailableReason });
        console.log(`[frame] ${preset.id} skipped: ${preset.unavailableReason}`);
        continue;
      }

      const style = {
        ...defaultStyleFor("editorial"),
        presetId: preset.id,
        presetSeed: 20261214,
        effectLayers: preset.layers,
      };
      const entry = {
        id: preset.id,
        name: preset.name,
        category: preset.category,
        source: preset.source,
        license: preset.license,
        overlaySafe: preset.overlaySafe,
        mp4Only: preset.mp4Only,
        description: preset.description,
        languages: {},
      };

      for (const [language, words] of Object.entries(languages)) {
        const inputProps = {
          captions: captionsFor(words),
          style,
          videoSrc: null,
          overlayMode: preset.overlaySafe,
          durationMs: 2100,
          resolution: "720p",
          fps: 30,
        };
        const output = path.join(presetDir, `${preset.id}.${language}.png`);
        try {
          const composition = await selectComposition({
            serveUrl,
            id: "CaptionVideo",
            inputProps,
            browserExecutable,
          });
          await renderStill({
            composition,
            serveUrl,
            inputProps,
            output,
            frame: 18,
            browserExecutable,
          });
          const stat = await fsp.stat(output);
          entry.languages[language] = { ok: stat.size > 0, sizeBytes: stat.size, frame: output };
          results.push({
            effectId: `${preset.id}.${language}`,
            ok: stat.size > 0,
            frame: output,
            sizeBytes: stat.size,
          });
          console.log(`[frame] ${preset.id}.${language} ok ${Math.round(stat.size / 1024)}KB`);
        } catch (error) {
          entry.languages[language] = { ok: false, error: error.message };
          results.push({ effectId: `${preset.id}.${language}`, ok: false, error: error.message });
          console.error(`[frame] ${preset.id}.${language} failed: ${error.stack || error.message}`);
        }
      }
      manifest.push(entry);
    }
    await fsp.writeFile(
      path.join(presetDir, "preset-results.json"),
      `${JSON.stringify({ renderedAt: new Date().toISOString(), presets: manifest }, null, 2)}\n`,
      "utf8"
    );
  }

  if (args.languageMp4) {
    for (const [language, words] of Object.entries(languages)) {
      const preset = EFFECT_PRESETS.find((item) => item.id === "slam");
      const output = path.join(outDir, `slam-${language}.mp4`);
      const style = {
        ...defaultStyleFor("editorial"),
        presetId: preset.id,
        presetSeed: 20261214,
        effectLayers: preset.layers,
      };
      try {
        await renderCaptionVideo({
          render: {
            format: "mp4",
            resolution: "720p",
            quality: "draft",
            captions: captionsFor(words),
            style,
            videoSource: null,
            durationMs: 2100,
          },
          outputLocation: output,
        });
        const stat = await fsp.stat(output);
        const probe = await probeVideo(output);
        const ok = stat.size > 0 && probe.durationMs >= 1800;
        results.push({ effectId: `slam-${language}`, ok, sizeBytes: stat.size, durationMs: probe.durationMs });
        console.log(`[mp4] slam ${language} ${ok ? "ok" : "failed"} ${probe.durationMs}ms`);
      } catch (error) {
        results.push({ effectId: `slam-${language}`, ok: false, error: error.message });
        console.error(`[mp4] slam ${language} failed: ${error.stack || error.message}`);
      }
    }
  }

  if (args.overlayPreset) {
    const preset = EFFECT_PRESETS.find((item) => item.id === "paint-brush");
    const output = path.join(outDir, "paint-brush-overlay.mov");
    const style = {
      ...defaultStyleFor("editorial"),
      presetId: preset.id,
      presetSeed: 20261214,
      effectLayers: preset.layers,
    };
    try {
      await renderCaptionVideo({
        render: {
          format: "overlay",
          resolution: "720p",
          quality: "draft",
          captions: captionsFor(languages.english),
          style,
          videoSource: null,
          durationMs: 2100,
        },
        outputLocation: output,
      });
      const stat = await fsp.stat(output);
      const probe = await probeVideo(output);
      const ffprobe = await ffprobePath();
      const pixelFormatResult = spawnSync(ffprobe, [
        "-v", "error",
        "-select_streams", "v:0",
        "-show_entries", "stream=pix_fmt",
        "-of", "default=noprint_wrappers=1:nokey=1",
        output,
      ], { encoding: "utf8" });
      if (pixelFormatResult.error) throw pixelFormatResult.error;
      if (pixelFormatResult.status !== 0) throw new Error(pixelFormatResult.stderr || "ffprobe failed.");
      const pixelFormat = pixelFormatResult.stdout.trim();
      const ok = stat.size > 0 && probe.codec === "prores" && pixelFormat === "yuva444p10le";
      results.push({ effectId: `${preset.id}-overlay`, ok, codec: probe.codec, pixelFormat, durationMs: probe.durationMs });
      console.log(`[overlay] ${preset.id} ${ok ? "ok" : "failed"} ${probe.codec}/${pixelFormat}`);
    } catch (error) {
      results.push({ effectId: `${preset.id}-overlay`, ok: false, error: error.message });
      console.error(`[overlay] ${preset.id} failed: ${error.stack || error.message}`);
    }
  }

  console.table(results);
  const failed = results.filter((result) => !result.ok && !result.skipped);
  process.exitCode = failed.length ? 1 : 0;
} else {
for (const effectId of args.effects) {
  const output = path.join(outDir, `${args.overlay ? "overlay-" : ""}${effectId}.${args.overlay ? "mov" : "mp4"}`);
  const style = {
    ...defaultStyleFor("editorial"),
    effectId,
    effectSettings: { intensity: 1, speed: 1 },
    sceneEffects: { ...defaultStyleFor("editorial").sceneEffects, progressBar: true, shapes: true, stickers: true, lottie: true },
  };
  const started = Date.now();
  try {
    await renderCaptionVideo({
      render: {
        format: args.overlay ? "overlay" : "mp4",
        resolution: "720p",
        quality: "draft",
        captions: CAPTIONS,
        style,
        videoSource: null,
        durationMs: 2100,
      },
      outputLocation: output,
      onProgress: (progress) => {
        const pct = Math.round(progress * 100);
        if (pct % 25 === 0) process.stdout.write(`  ${effectId}: ${pct}%\n`);
      },
    });
    const stat = await fsp.stat(output);
    const probe = await probeVideo(output);
    results.push({ effectId, ok: true, sizeBytes: stat.size, durationMs: probe.durationMs, seconds: Math.round((Date.now() - started) / 1000) });
    console.log(`[render] ${effectId} ok ${Math.round(stat.size / 1024)}KB ${probe.durationMs}ms`);
  } catch (error) {
    results.push({ effectId, ok: false, error: error.message });
    console.error(`[render] ${effectId} failed: ${error.stack || error.message}`);
  }
}

console.table(results);
const failed = results.filter((result) => !result.ok && !result.skipped);
process.exitCode = failed.length ? 1 : 0;
}
