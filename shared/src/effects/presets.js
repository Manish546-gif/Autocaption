import { z } from "zod";

const layoutLayer = z.object({
  type: z.literal("layout"),
  mode: z.enum(["line", "stack", "tower", "keyword", "ransom", "orbit"]),
  wordsPerLine: z.number().int().min(1).max(10),
  maxLines: z.number().int().min(1).max(4),
  sizeVariation: z.number().min(0).max(1),
});

const textLayer = z.object({
  type: z.literal("text"),
  fill: z.enum(["solid", "gradient", "foil", "chrome", "liquid"]),
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  activeColor: z.string().regex(/^#[0-9a-f]{6}$/i),
  strokeWidth: z.number().min(0).max(12),
  strokeColor: z.string().regex(/^#[0-9a-f]{6}$/i),
  strokes: z.array(z.object({
    width: z.number().min(0).max(12),
    color: z.string().regex(/^#[0-9a-f]{6}$/i),
  })).max(4),
  shadow: z.number().min(0).max(40),
  glow: z.number().min(0).max(48),
  extrusion: z.number().int().min(0).max(10),
});

const animationLayer = z.object({
  type: z.literal("animation"),
  entrance: z.enum([
    "slam", "shake", "scale", "flicker", "arc", "streak", "burst", "glitch",
    "cube", "orbit", "liquid", "wipe", "smoke", "fade", "rise", "stamp",
  ]),
  active: z.enum(["pulse", "shake", "glow", "flicker", "wave", "spin", "fill", "none"]),
  exit: z.enum(["fade", "shrink", "smoke", "none"]),
  durationFrames: z.number().int().min(1).max(90),
  delayFrames: z.number().int().min(0).max(90),
  staggerFrames: z.number().int().min(0).max(24),
  speed: z.number().min(0.2).max(3),
  easing: z.enum(["linear", "quad", "cubic", "spring"]),
  spring: z.object({
    damping: z.number().min(1).max(40),
    stiffness: z.number().min(20).max(400),
    mass: z.number().min(0.1).max(5),
  }),
  intensity: z.number().min(0).max(3),
});

const backdropLayer = z.object({
  type: z.literal("backdrop"),
  kind: z.enum(["none", "box", "brush", "highlight", "burst", "underline", "lines", "scanline"]),
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  opacity: z.number().min(0).max(1),
});

const extraLayer = z.object({
  type: z.literal("extra"),
  kind: z.enum(["none", "sparks", "arcs", "flame", "confetti", "pixels", "matrix", "smoke", "stars"]),
  count: z.number().int().min(0).max(24),
  seed: z.number().int().min(0).max(2147483647),
});

const videoLayer = z.object({
  type: z.literal("video"),
  punchZoom: z.number().min(0).max(0.3),
  shake: z.number().min(0).max(24),
  flash: z.number().min(0).max(1),
  saturation: z.number().min(0).max(2),
  blur: z.number().min(0).max(12),
});

export const EFFECT_LAYER_SCHEMA = z.discriminatedUnion("type", [
  layoutLayer,
  textLayer,
  animationLayer,
  backdropLayer,
  extraLayer,
  videoLayer,
]);

export const EFFECT_PRESET_SCHEMA = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2).max(60),
  category: z.enum(["Impact", "Energy", "Glitch", "3D", "Liquid & texture", "Kinetic", "Clean"]),
  description: z.string().min(12).max(220),
  source: z.string().min(2).max(180),
  license: z.string().min(2).max(100),
  available: z.boolean(),
  unavailableReason: z.string().max(240).optional(),
  overlaySafe: z.boolean(),
  mp4Only: z.boolean(),
  layers: z.array(EFFECT_LAYER_SCHEMA).min(5).max(8),
});

const sourceByCategory = {
  Impact: "Original composition; motion-caption patterns referenced from remotion-captioneer (MIT).",
  Energy: "Original composition; animated-caption patterns referenced from remotion-captions-kit (MIT).",
  Glitch: "Original composition; kinetic-caption patterns referenced from remotion-captions-themes (MIT).",
  "3D": "Original frame-driven CSS 3D composition; Remotion APIs.",
  "Liquid & texture": "Original frame-driven composition; Remotion APIs.",
  Kinetic: "Original composition; Remocn caption patterns (MIT).",
  Clean: "Original composition; no source code copied.",
};

function createPreset({
  id,
  name,
  category,
  description,
  mode = "line",
  sizeVariation,
  fill = "solid",
  color = "#ffffff",
  activeColor = "#ffd43b",
  strokeWidth = 0,
  strokeColor = "#111111",
  shadow = 8,
  glow = 0,
  extrusion = 0,
  entrance = "fade",
  active = "pulse",
  exit = "fade",
  staggerFrames = 2,
  durationFrames = 18,
  delayFrames = 0,
  speed = 1,
  easing = "spring",
  intensity = 1,
  backdrop = "none",
  backdropColor = "#ffffff",
  backdropOpacity = 0.18,
  extra = "none",
  particleCount = 0,
  video = false,
  available = true,
  unavailableReason,
}) {
  const layers = [
    { type: "layout", mode, wordsPerLine: mode === "stack" || mode === "tower" ? 1 : 5, maxLines: mode === "stack" || mode === "tower" ? 4 : 2, sizeVariation: sizeVariation ?? (mode === "keyword" ? 0.45 : 0.12) },
    {
      type: "text",
      fill,
      color,
      activeColor,
      strokeWidth,
      strokeColor,
      strokes: strokeWidth ? [{ width: strokeWidth, color: strokeColor }] : [],
      shadow,
      glow,
      extrusion,
    },
    {
      type: "animation",
      entrance,
      active,
      exit,
      durationFrames,
      delayFrames,
      staggerFrames,
      speed,
      easing,
      spring: { damping: 14, stiffness: 160, mass: 0.75 },
      intensity,
    },
    { type: "backdrop", kind: backdrop, color: backdropColor, opacity: backdropOpacity },
    { type: "extra", kind: extra, count: particleCount, seed: id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) },
  ];
  if (video) {
    layers.push({
      type: "video",
      punchZoom: 0.06,
      shake: entrance === "shake" ? 5 : 0,
      flash: entrance === "burst" ? 0.16 : 0,
      saturation: category === "Energy" ? 1.12 : 1,
      blur: 0,
    });
  }
  const preset = {
    id,
    name,
    category,
    description,
    source: sourceByCategory[category],
    license: "Source attribution only; original implementation",
    available,
    ...(unavailableReason ? { unavailableReason } : {}),
    overlaySafe: !video,
    mp4Only: video,
    layers,
  };
  return EFFECT_PRESET_SCHEMA.parse(preset);
}

export const EFFECT_PRESETS = Object.freeze([
  createPreset({ id: "slam", name: "Slam", category: "Impact", description: "Heavy type drops on the spoken beat with a compact impact flash.", entrance: "slam", active: "pulse", backdrop: "box", backdropColor: "#f1f1f1", backdropOpacity: 0.28, video: true, intensity: 1.8 }),
  createPreset({ id: "earthquake", name: "Earthquake", category: "Impact", description: "A short decaying camera and word shake makes each emphasized phrase feel unstable.", entrance: "shake", active: "shake",   extra: "arcs", particleCount: 6, video: true, intensity: 1.4 }),
  createPreset({ id: "shockwave", name: "Shockwave", category: "Impact", description: "A bright ring-like burst expands behind active words before settling.", entrance: "burst", active: "pulse", backdrop: "burst", extra: "stars", particleCount: 8, video: true, intensity: 1.5 }),
  createPreset({ id: "stamp", name: "Stamp", category: "Impact", description: "A bold ink stamp scales in with an offset double-stroke and paper shadow.", entrance: "stamp", active: "pulse", strokeWidth: 3, strokeColor: "#181818", shadow: 16, extrusion: 2, backdrop: "box", backdropColor: "#f6f1e7", backdropOpacity: 0.88, intensity: 1.35 }),
  createPreset({ id: "hammer-drop", name: "Hammer Drop", category: "Impact", description: "A steep rotational drop lands each word with a brief screen jolt.", entrance: "slam", active: "shake", backdrop: "lines", video: true, intensity: 2 }),
  createPreset({ id: "neon-flicker", name: "Neon Flicker", category: "Energy", description: "Neon gradient lettering flickers in and holds a controlled active-word glow.", fill: "gradient", color: "#b8fbff", activeColor: "#ff3df2", glow: 32, entrance: "flicker", active: "flicker", backdrop: "box", backdropColor: "#08091c", backdropOpacity: 0.64, intensity: 1.4 }),
  createPreset({ id: "electric-arc", name: "Electric Arc", category: "Energy", description: "Cyan and violet arcs spark around active words on entry.", fill: "gradient", color: "#52f4ff", activeColor: "#e5faff", glow: 24, entrance: "arc", active: "glow", extra: "arcs", particleCount: 10, backdrop: "burst", intensity: 1.3 }),
  createPreset({ id: "fire-trail", name: "Fire Trail", category: "Energy", description: "Warm gradient type carries a deterministic ember trail as words arrive.", fill: "gradient", color: "#ffb238", activeColor: "#fff2a1", glow: 18, entrance: "streak", active: "pulse", extra: "flame", particleCount: 7, video: true, intensity: 1.4 }),
  createPreset({ id: "speed-lines", name: "Speed Lines", category: "Energy", description: "Compressed type enters through directional streaks and a quick punch zoom.", entrance: "streak", active: "wave", backdrop: "lines", video: true, intensity: 1.5 }),
  createPreset({ id: "comic-burst", name: "Comic Burst", category: "Energy", description: "A comic burst panel, outlined type and seeded star accents land together.", entrance: "burst", active: "pulse", strokeWidth: 3, backdrop: "burst", extra: "stars", particleCount: 9, video: true, intensity: 1.35 }),
  createPreset({ id: "rgb-split", name: "RGB Split", category: "Glitch", description: "Red and cyan chromatic offsets snap into alignment on each word.", entrance: "glitch", active: "flicker", strokeWidth: 1, strokeColor: "#00d9ff", extra: "pixels", particleCount: 5, intensity: 1.2 }),
  createPreset({ id: "vhs", name: "VHS", category: "Glitch", description: "Soft scanlines, warm noise tint and restrained tracking evoke analogue tape.", fill: "gradient", color: "#e9c5ff", activeColor: "#ffffff", entrance: "glitch", active: "wave", backdrop: "scanline", extra: "pixels", particleCount: 4, video: true, intensity: 0.8 }),
  createPreset({ id: "pixel-sort", name: "Pixel Sort", category: "Glitch", description: "Blocky fragments trail the caption edge before the clean word resolves.", entrance: "glitch", active: "flicker", backdrop: "lines", extra: "pixels", particleCount: 12, intensity: 1.2 }),
  createPreset({ id: "matrix-decode", name: "Matrix Decode", category: "Glitch", description: "Green code-like marks resolve into crisp text with a terminal glow.", fill: "solid", color: "#6bff93", activeColor: "#d5ffe0", glow: 16, entrance: "wipe", active: "flicker", backdrop: "scanline", extra: "matrix", particleCount: 12, intensity: 1 }),
  createPreset({ id: "scanline", name: "Scanline", category: "Glitch", description: "A scanning highlight crosses outlined text while video tone shifts subtly.", entrance: "wipe", active: "fill", backdrop: "scanline", video: true, intensity: 0.9 }),
  createPreset({ id: "flip-cube", name: "Flip Cube", category: "3D", description: "Words rotate forward in perspective and settle on a clear baseline.", entrance: "cube", active: "spin", strokeWidth: 1, extrusion: 2, intensity: 1.1 }),
  createPreset({ id: "extruded-pop", name: "Extruded Pop", category: "3D", description: "Layered ink extrusion gives each springing word a bold dimensional edge.", entrance: "scale", active: "pulse", strokeWidth: 2, extrusion: 8, shadow: 16, intensity: 1.2 }),
  createPreset({ id: "tunnel-fly-in", name: "Tunnel Fly-in", category: "3D", description: "Perspective-scaled words fly from depth to a stable, readable size.", entrance: "cube", active: "pulse", mode: "stack", strokeWidth: 1, extrusion: 3, video: true, intensity: 1.3 }),
  createPreset({ id: "orbit", name: "Orbit", category: "3D", description: "Each word takes a small frame-driven orbital path into a layered line.", entrance: "orbit", active: "spin", mode: "orbit", glow: 10, extra: "stars", particleCount: 5, intensity: 1 }),
  createPreset({ id: "depth-stack", name: "Depth Stack", category: "3D", description: "Offset word layers build parallax depth while the active word rises forward.", entrance: "rise", active: "pulse", mode: "stack", extrusion: 6, shadow: 18, intensity: 1.1 }),
  createPreset({ id: "liquid-fill", name: "Liquid Fill", category: "Liquid & texture", description: "A progress-driven fill moves through each word as it is spoken.", fill: "liquid", color: "#61d9c0", activeColor: "#d4fff4", entrance: "liquid", active: "fill", backdrop: "highlight", backdropColor: "#36b99b", backdropOpacity: 0.24, intensity: 1 }),
  createPreset({ id: "paint-brush", name: "Paint Brush", category: "Liquid & texture", description: "A brush stroke wipes behind expressive type and holds through the phrase.", fill: "solid", color: "#fffdf4", activeColor: "#fffdf4", entrance: "wipe", active: "fill", backdrop: "brush", backdropColor: "#d94932", backdropOpacity: 0.88, intensity: 1 }),
  createPreset({ id: "gold-foil", name: "Gold Foil", category: "Liquid & texture", description: "Metallic foil gradients, dark extrusion and a warm controlled shine.", fill: "foil", color: "#f7cd61", activeColor: "#fff1bd", entrance: "fade", active: "glow", glow: 12, extrusion: 3, shadow: 14, intensity: 0.9 }),
  createPreset({ id: "chrome", name: "Chrome", category: "Liquid & texture", description: "Cool chrome bands move across beveled type without hiding its letterforms.", fill: "chrome", color: "#dce8f0", activeColor: "#ffffff", entrance: "rise", active: "fill", strokeWidth: 1, strokeColor: "#75899a", extrusion: 2, shadow: 14, intensity: 1 }),
  createPreset({ id: "smoke-dissolve", name: "Smoke Dissolve", category: "Liquid & texture", description: "Soft seeded smoke fragments disperse at the word edge on exit.", fill: "solid", color: "#e7e7e7", activeColor: "#ffffff", entrance: "smoke", active: "none", exit: "smoke", extra: "smoke", particleCount: 10, video: true, intensity: 1 }),
  createPreset({ id: "giant-keyword", name: "Giant Keyword", category: "Kinetic", description: "The active emphasis word takes visual priority over a compact supporting line.", mode: "keyword", entrance: "scale", active: "pulse", fill: "gradient", color: "#ffffff", activeColor: "#ffd43b", strokeWidth: 1, backdrop: "highlight", backdropColor: "#ffd43b", backdropOpacity: 0.22, intensity: 1 }),
  createPreset({ id: "word-tower", name: "Word Tower", category: "Kinetic", description: "One word per row creates a rhythmic vertical stack with alternating scale.", mode: "tower", entrance: "rise", active: "wave", fill: "solid", color: "#f5f5f5", activeColor: "#ffd43b", sizeVariation: 0.32, intensity: 1 }),
  createPreset({ id: "ransom-note", name: "Ransom Note", category: "Kinetic", description: "Words alternate type scale, rotation and paper tiles with seeded variation.", mode: "ransom", entrance: "stamp", active: "shake", strokeWidth: 1, backdrop: "box", backdropColor: "#f4e7c4", backdropOpacity: 0.9, extra: "confetti", particleCount: 4, intensity: 0.8 }),
  createPreset({ id: "magnet-letters", name: "Magnet Letters", category: "Kinetic", description: "Letters tighten toward their baseline with a springy per-word attraction.", entrance: "arc", active: "pulse", fill: "gradient", color: "#f8f2e7", activeColor: "#ffd43b", strokeWidth: 1, shadow: 12, intensity: 1.1 }),
  createPreset({ id: "behind-speaker-giant", name: "Behind Speaker Giant", category: "Kinetic", description: "Requires a person mask to place giant type behind the speaker.", mode: "keyword", entrance: "fade", active: "none", fill: "solid", color: "#ffffff", activeColor: "#ffffff", available: false, unavailableReason: "No licensed person-segmentation model or foreground mask is configured; effect is intentionally unavailable." }),
  createPreset({ id: "minimal-line", name: "Minimal Line", category: "Clean", description: "Small editorial type with a quiet baseline rise and no decorative noise.", entrance: "rise", active: "none", exit: "fade", shadow: 3, activeColor: "#ffffff", backdrop: "underline", intensity: 0.55 }),
  createPreset({ id: "soft-fade", name: "Soft Fade", category: "Clean", description: "A low-motion opacity reveal keeps narration legible and unobtrusive.", entrance: "fade", active: "none", shadow: 4, intensity: 0.45 }),
  createPreset({ id: "hairline-box", name: "Hairline Box", category: "Clean", description: "A thin outline box follows the words with a precise active tint.", entrance: "fade", active: "fill", backdrop: "box", backdropColor: "#ffffff", backdropOpacity: 0.08, strokeWidth: 1, shadow: 2, intensity: 0.5 }),
  createPreset({ id: "ghost-type", name: "Ghost Type", category: "Clean", description: "A faint offset duplicate trails the main word by a few frames.", entrance: "rise", active: "wave", shadow: 10, glow: 4, intensity: 0.6 }),
  createPreset({ id: "quiet-underline", name: "Quiet Underline", category: "Clean", description: "A restrained underline tracks spoken timing with a soft active-word shift.", entrance: "fade", active: "fill", backdrop: "underline", shadow: 2, intensity: 0.5 }),
]);

export const EFFECT_PRESET_IDS = Object.freeze(EFFECT_PRESETS.map((preset) => preset.id));
export const EFFECT_PRESET_CATEGORIES = Object.freeze([...new Set(EFFECT_PRESETS.map((preset) => preset.category))]);

export function getEffectPreset(id) {
  return EFFECT_PRESETS.find((preset) => preset.id === id) || null;
}

export function isEffectPresetOverlaySafe(id, layers) {
  const preset = getEffectPreset(id);
  if (preset && (!preset.overlaySafe || preset.mp4Only)) return false;
  const effectiveLayers = layers || preset?.layers || [];
  return !effectiveLayers.some((layer) => layer.type === "video");
}

export function isEffectStyleOverlaySafe(style, baseStyle = style) {
  const presetId = style?.presetId ?? baseStyle?.presetId;
  const layers = style?.effectLayers
    ?? (presetId === baseStyle?.presetId ? baseStyle?.effectLayers : undefined);
  return isEffectPresetOverlaySafe(presetId, layers);
}

export function getPresetLayout(preset, fallback = {}) {
  const layout = preset?.layers.find((layer) => layer.type === "layout");
  return {
    mode: layout?.mode || "line",
    wordsPerLine: layout?.wordsPerLine ?? fallback.wordsPerLine ?? 5,
    maxLines: layout?.maxLines ?? fallback.maxLines ?? 2,
  };
}

export function presetSummaries() {
  return EFFECT_PRESETS.map(({ layers: _layers, ...preset }) => ({ ...preset }));
}

export function remixPresetLayers(layers, seed) {
  const palette = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93", "#f15bb5", "#00bbf9"];
  const stableSeed = Math.max(0, Math.floor(Number(seed) || 0));
  const seededUnit = (salt) => {
    let value = (stableSeed ^ salt) >>> 0;
    value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
    value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
    return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
  };
  return layers.map((layer, index) => {
    const unit = seededUnit(index + 1);
    if (layer.type === "animation") {
      return {
        ...layer,
        intensity: Math.round((0.65 + unit * 1.65) * 100) / 100,
        staggerFrames: Math.round(unit * 9),
      };
    }
    if (layer.type === "text") {
      const hue = Math.floor(seededUnit(index + 11) * palette.length);
      return {
        ...layer,
        activeColor: palette[hue],
        glow: Math.round(seededUnit(index + 19) * 30),
      };
    }
    if (layer.type === "backdrop") {
      const hue = Math.floor(seededUnit(index + 23) * palette.length);
      return {
        ...layer,
        color: palette[hue],
        opacity: Math.round((0.12 + unit * 0.68) * 100) / 100,
      };
    }
    if (layer.type === "extra") return { ...layer, seed: stableSeed };
    return layer;
  });
}
