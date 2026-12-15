import { describe, expect, it } from "vitest";
import {
  DEFAULT_EFFECT_ID,
  SCENE_EFFECTS,
  TEXT_EFFECTS,
  effectSummaries,
  getEffect,
  isOverlaySafe,
  sceneEffectSummaries,
  validateEffectSettings,
} from "../src/effects/registry.js";
import {
  EFFECT_PRESETS,
  EFFECT_PRESET_SCHEMA,
  getEffectPreset,
  getPresetLayout,
  isEffectStyleOverlaySafe,
  remixPresetLayers,
} from "../src/effects/presets.js";
import { getPresetWordVisual } from "../src/effects/PresetRenderer.jsx";
import { CAPTION_TEMPLATES, PUBLIC_CAPTION_TEMPLATES, defaultStyleFor, resolveStyle } from "../src/templates.js";
import { splitGraphemes } from "../src/captions.js";

describe("text effect registry", () => {
  it("ships every required text effect with metadata", () => {
    const required = [
      "fade",
      "pop",
      "bounce",
      "slide",
      "zoom",
      "typewriter",
      "karaoke",
      "wordHighlight",
      "boxHighlight",
      "underline",
      "glow",
      "outline",
      "shake",
      "glitch",
      "wave",
      "blurReveal",
      "motionBlur",
    ];
    const ids = TEXT_EFFECTS.map((effect) => effect.id);
    for (const id of required) expect(ids).toContain(id);
    for (const effect of TEXT_EFFECTS) {
      expect(effect.name.length).toBeGreaterThan(2);
      expect(effect.description.length).toBeGreaterThan(10);
      expect(effect.license).toBeTruthy();
      expect(effect.defaults).toBeTruthy();
      expect(effect.overlaySafe).toBe(true);
      expect(effect.mp4Only).toBe(false);
    }
  });

  it("falls back to the default effect", () => {
    expect(getEffect("does-not-exist").id).toBe(DEFAULT_EFFECT_ID);
  });

  it("validates and clamps settings", () => {
    expect(validateEffectSettings("fade", { intensity: 2, speed: 1.5 }).intensity).toBe(2);
    expect(() => validateEffectSettings("fade", { intensity: 99 })).toThrow();
  });

  it("provides stable defaults for every effect", () => {
    for (const effect of TEXT_EFFECTS) {
      const parsed = effect.settingsSchema.parse({});
      for (const key of Object.keys(effect.defaults)) {
        expect(parsed[key]).toBeDefined();
      }
    }
  });

  it("marks every text effect overlay safe and every scene effect honestly", () => {
    for (const effect of TEXT_EFFECTS) expect(isOverlaySafe(effect.id)).toBe(true);
    const unavailable = SCENE_EFFECTS.filter((effect) => !effect.available);
    expect(unavailable.map((effect) => effect.id).sort()).toEqual(["soundEffects", "textBehindSpeaker"]);
    for (const effect of unavailable) {
      expect(effect.unavailableReason).toBeTruthy();
      expect(effect.available).toBe(false);
    }
  });

  it("exposes serialisable summaries without zod schemas", () => {
    const summaries = effectSummaries();
    expect(JSON.parse(JSON.stringify(summaries)).length).toBe(TEXT_EFFECTS.length);
    expect(summaries[0].settingsSchema).toBeUndefined();
    expect(sceneEffectSummaries().length).toBe(SCENE_EFFECTS.length);
  });
});

describe("templates", () => {
  it("ships original, dynamic and imported caption styles", () => {
    expect(PUBLIC_CAPTION_TEMPLATES.filter((template) => template.renderer === "native")).toHaveLength(81);
    expect(PUBLIC_CAPTION_TEMPLATES).toHaveLength(103);
    expect(CAPTION_TEMPLATES).toHaveLength(106);
    expect(new Set(CAPTION_TEMPLATES.map((template) => template.id)).size).toBe(106);
    for (const template of CAPTION_TEMPLATES) {
      expect(template.defaults.fontFamily).toBeTruthy();
      expect(template.defaults.effectId).toBeTruthy();
      expect(template.description.length).toBeGreaterThan(20);
    }
  });

  it("turns every scraped WhiteStair style into an actionable native effect template", () => {
    const whiteStair = CAPTION_TEMPLATES.filter((template) => template.id.startsWith("whitestair-"));
    expect(whiteStair).toHaveLength(73);
    expect(new Set(whiteStair.map((template) => template.defaults.effectId)).size).toBeGreaterThan(5);
    for (const template of whiteStair) {
      expect(TEXT_EFFECTS.some((effect) => effect.id === template.defaults.effectId), template.id).toBe(true);
      expect(template.defaults.whitestairTheme).toBeTruthy();
    }
    expect(defaultStyleFor("whitestair-red-wipe").effectId).toBe("karaoke");
    expect(defaultStyleFor("whitestair-no-caption").whitestairTheme.noCaption).toBe(true);
  });

  it("merges overrides without letting unknown fonts through", () => {
    const style = resolveStyle("editorial", { fontFamily: "Comic Sans", fontSize: 70 });
    expect(style.fontFamily).toBe("Inter Tight");
    expect(style.fontSize).toBe(70);
    expect(style.fontStack).toContain("Inter Tight");
  });

  it("clamps unsafe numeric overrides", () => {
    const style = resolveStyle("editorial", { fontSize: 9999, maxWidth: 5, offset: -3 });
    expect(style.fontSize).toBe(120);
    expect(style.maxWidth).toBe(1);
    expect(style.offset).toBe(0);
  });

  it("keeps the template id authoritative", () => {
    const style = resolveStyle("broadcast", { templateId: "kinetic" });
    expect(style.templateId).toBe("broadcast");
    expect(style.background).toBe("band");
  });

  it("returns independent copies", () => {
    const a = defaultStyleFor("kinetic");
    a.fontSize = 12;
    expect(defaultStyleFor("kinetic").fontSize).not.toBe(12);
  });
});

describe("effects and Indian scripts", () => {
  it("ships 35 valid layered recipes with honest render-mode metadata", () => {
    expect(EFFECT_PRESETS).toHaveLength(35);
    expect(new Set(EFFECT_PRESETS.map((preset) => preset.id)).size).toBe(EFFECT_PRESETS.length);
    for (const preset of EFFECT_PRESETS) {
      expect(EFFECT_PRESET_SCHEMA.safeParse(preset).success).toBe(true);
      expect(preset.layers.map((layer) => layer.type)).toEqual(
        expect.arrayContaining(["layout", "text", "animation", "backdrop", "extra"])
      );
      expect(preset.mp4Only).toBe(!preset.overlaySafe);
      if (!preset.available) expect(preset.unavailableReason).toBeTruthy();
    }
    expect(getEffectPreset("behind-speaker-giant").available).toBe(false);
    expect(EFFECT_PRESETS.filter((preset) => preset.available).length).toBeGreaterThanOrEqual(30);
  });

  it("applies effect recipe fields through the shared style schema", async () => {
    const { styleSchema } = await import("../src/schemas.js");
    const style = defaultStyleFor("editorial");
    const preset = getEffectPreset("paint-brush");
    const parsed = styleSchema.parse({
      ...style,
      presetId: preset.id,
      presetSeed: 42,
      effectLayers: preset.layers,
    });
    expect(parsed.presetId).toBe("paint-brush");
    expect(parsed.presetSeed).toBe(42);
    expect(parsed.effectLayers).toHaveLength(5);
  });

  it("normalizes invalid stored style colors before they reach schema validation", async () => {
    const { styleSchema } = await import("../src/schemas.js");
    const layers = structuredClone(getEffectPreset("slam").layers);
    const textLayer = layers.find((layer) => layer.type === "text");
    const backdropLayer = layers.find((layer) => layer.type === "backdrop");
    textLayer.color = "rgba(255, 255, 255, 1)";
    textLayer.strokes.push({ width: 2, color: "transparent" });
    backdropLayer.color = "transparent";

    const style = resolveStyle("editorial", {
      ...defaultStyleFor("editorial"),
      backgroundColor: "transparent",
      strokeColor: "rgb(0, 0, 0)",
      strokeLayers: [{ width: 2, color: "transparent" }],
      presetId: "slam",
      effectLayers: layers,
    });

    expect(styleSchema.safeParse(style).success).toBe(true);
    expect(style.backgroundColor).toBe("#FFFFFF");
    expect(style.strokeLayers[0].color).toBe("#111111");
    expect(style.effectLayers.find((layer) => layer.type === "text").color).toBe("#ffffff");
    expect(style.effectLayers.find((layer) => layer.type === "backdrop").color).toBe("#ffffff");
  });

  it("remixes layers deterministically and keeps recipe values schema-safe", () => {
    const preset = getEffectPreset("comic-burst");
    const first = remixPresetLayers(preset.layers, 20261214);
    const second = remixPresetLayers(preset.layers, 20261214);
    expect(first).toEqual(second);
    expect(EFFECT_PRESET_SCHEMA.safeParse({ ...preset, layers: first }).success).toBe(true);
    expect(first).not.toEqual(preset.layers);
  });

  it("uses recipe line limits for the shared preview and export composition", () => {
    const tower = getEffectPreset("word-tower");
    expect(getPresetLayout(tower, { wordsPerLine: 5, maxLines: 2 })).toEqual({
      mode: "tower",
      wordsPerLine: 1,
      maxLines: 4,
    });

    expect(getPresetLayout(null, { wordsPerLine: 3, maxLines: 2 })).toEqual({
      mode: "line",
      wordsPerLine: 3,
      maxLines: 2,
    });
  });

  it("inherits video requirements for scoped style overrides", () => {
    const baseStyle = { presetId: "slam", effectLayers: getEffectPreset("slam").layers };

    expect(isEffectStyleOverlaySafe({}, baseStyle)).toBe(false);
    expect(isEffectStyleOverlaySafe({ presetId: "paint-brush" }, baseStyle)).toBe(true);
  });

  it("renders distinct frame-driven word visuals across scripts and presets", () => {
    const words = ["Hello", "achha", "नमस्ते"];
    const visuals = words.map((text, index) => getPresetWordVisual({
      preset: getEffectPreset(index === 0 ? "slam" : index === 1 ? "rgb-split" : "paint-brush"),
      frame: 18,
      fps: 30,
      word: { id: `w${index}`, text, startMs: 0, endMs: 900 },
      wordIndex: index,
      isActive: true,
      timeMs: 450,
    }));
    expect(visuals.every(Boolean)).toBe(true);
    expect(new Set(visuals.map((visual) => visual.style.transform)).size).toBe(3);
    expect(splitGraphemes("नमस्ते").join("")).toBe("नमस्ते");
    expect(splitGraphemes("achha").join("")).toBe("achha");
  });

  it("splits Devanagari into renderable graphemes for typewriter", () => {
    const style = defaultStyleFor("editorial");
    expect(style.effectId).toBe("boxHighlight");
    const graphemes = splitGraphemes("ज़िंदगी");
    expect(graphemes.join("")).toBe("ज़िंदगी");
    expect(graphemes.length).toBeLessThan("ज़िंदगी".length);
  });
});
