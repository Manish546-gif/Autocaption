/**
 * Six original caption templates, derived from the SUBSCRIPT visual system.
 * Sizes are expressed for a 1080px-wide frame and scaled at render time.
 */
import { WHITESTAIR_CAPTION_TEMPLATES as WHITESTAIR_RAW_TEMPLATES } from "./whitestairTemplates.js";

export const CAPTION_FONTS = Object.freeze([
  { id: "inter-tight", label: "Inter Tight", family: "Inter Tight", scripts: ["latin"], weights: [300, 400, 500, 600, 700, 800] },
  { id: "playfair-display", label: "Playfair Display", family: "Playfair Display", scripts: ["latin"], weights: [400, 500, 600, 700] },
  { id: "space-grotesk", label: "Space Grotesk", family: "Space Grotesk", scripts: ["latin"], weights: [400, 500, 600, 700] },
  { id: "noto-devanagari", label: "Noto Sans Devanagari", family: "Noto Sans Devanagari", scripts: ["devanagari"], weights: [400, 500, 600, 700, 800] },
  { id: "noto-tamil", label: "Noto Sans Tamil", family: "Noto Sans Tamil", scripts: ["tamil"], weights: [400, 500, 600, 700, 800] },
  { id: "noto-telugu", label: "Noto Sans Telugu", family: "Noto Sans Telugu", scripts: ["telugu"], weights: [400, 500, 600, 700, 800] },
  { id: "noto-bengali", label: "Noto Sans Bengali", family: "Noto Sans Bengali", scripts: ["bengali"], weights: [400, 500, 600, 700, 800] },
  { id: "noto-gujarati", label: "Noto Sans Gujarati", family: "Noto Sans Gujarati", scripts: ["gujarati"], weights: [400, 500, 600, 700, 800] },
  { id: "noto-kannada", label: "Noto Sans Kannada", family: "Noto Sans Kannada", scripts: ["kannada"], weights: [400, 500, 600, 700, 800] },
  { id: "noto-malayalam", label: "Noto Sans Malayalam", family: "Noto Sans Malayalam", scripts: ["malayalam"], weights: [400, 500, 600, 700, 800] },
  { id: "noto-gurmukhi", label: "Noto Sans Gurmukhi", family: "Noto Sans Gurmukhi", scripts: ["gurmukhi"], weights: [400, 500, 600, 700, 800] },
]);

export const FONT_FAMILIES = Object.freeze(CAPTION_FONTS.map((font) => font.family));

export const FALLBACK_FONT_STACK =
  '"Inter Tight", "Noto Sans Devanagari", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Bengali", "Noto Sans Gujarati", "Noto Sans Kannada", "Noto Sans Malayalam", "Noto Sans Gurmukhi", system-ui, sans-serif';

export const CAPTION_RENDERERS = Object.freeze([
  "native",
  "remotion-captions-kit",
  "remotion-captions-themes",
]);

const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const TRANSPARENT_COLOR = /^transparent$/i;

function isColor(value, allowTransparent = false) {
  return typeof value === "string" && (
    HEX_COLOR.test(value) || (allowTransparent && TRANSPARENT_COLOR.test(value))
  );
}

function normalizeEffectLayerColors(layers) {
  if (!Array.isArray(layers)) return layers;
  return layers.map((layer) => {
    if (!layer || typeof layer !== "object") return layer;
    if (layer.type === "text") {
      return {
        ...layer,
        color: isColor(layer.color) ? layer.color : "#ffffff",
        activeColor: isColor(layer.activeColor) ? layer.activeColor : "#ffd43b",
        strokeColor: isColor(layer.strokeColor) ? layer.strokeColor : "#111111",
        strokes: Array.isArray(layer.strokes)
          ? layer.strokes.map((stroke) => ({
              ...stroke,
              color: isColor(stroke?.color) ? stroke.color : "#111111",
            }))
          : layer.strokes,
      };
    }
    if (layer.type === "backdrop") {
      return { ...layer, color: isColor(layer.color) ? layer.color : "#ffffff" };
    }
    return layer;
  });
}

export const DEFAULT_STYLE = Object.freeze({
  templateId: "editorial",
  renderer: "native",
  fontFamily: "Inter Tight",
  customFontName: "",
  customFontFamily: "",
  customFontData: "",
  fontWeight: 600,
  fontSize: 58,
  textColor: "#FFFFFF",
  activeColor: "#FFFFFF",
  activeTextColor: "#222222",
  boxColor: "#FFFFFF",
  boxEnabled: true,
  uppercase: false,
  italic: false,
  letterSpacing: -0.01,
  lineHeight: 1.05,
  wordsPerLine: 5,
  maxLines: 2,
  maxWidth: 0.8,
  aspectRatio: "portrait",
  position: "bottom",
  offset: 0.14,
  positionX: 0,
  positionY: 0,
  rotation: 0,
  scale: 1,
  skewX: 0,
  tiltX: 0,
  tiltY: 0,
  align: "center",
  background: "none",
  backgroundColor: "#FFFFFF",
  backgroundOpacity: 0.9,
  canvasBackground: "original",
  strokeWidth: 0,
  strokeColor: "#111111",
  strokeLayers: [],
  shadow: true,
  textOpacity: 1,
  blendMode: "normal",
  effectId: "boxHighlight",
  effectSettings: { intensity: 1.2, speed: 1 },
  presetId: null,
  presetSeed: 0,
  effectLayers: null,
  sceneEffects: {
    progressBar: false,
    shapes: false,
    stickers: false,
    lottie: false,
    zoomOnKeyword: false,
    textBehindSpeaker: false,
    transition: "fade",
  },
  emphasisWords: [],
  safeArea: "none",
  whitestairTheme: null,
});

function nativeEffectForWhiteStair(theme) {
  if (theme.noCaption) return "fade";
  if (theme.karaoke || theme.redWipe || theme.slidingHighlight) return "karaoke";
  if (theme.glowEffect || theme.cursiveGlow || theme.impactGlow) return "glow";
  if (theme.ransom || theme.ransomAnimate || theme.gamer || theme.cyber) return "glitch";
  if (theme.handwritten || theme.cursive || theme.girly) return "typewriter";
  if (theme.scatter || theme.smooth || theme.smoothFusion) return "wave";
  if (theme.boxed || theme.bubble || theme.popupChat || theme.notificationBanner || theme.estateOverlay) {
    return "boxHighlight";
  }
  if (theme.slam || theme.punch || theme.spark || theme.impactVariant || theme.headlineFire || theme.sticker) {
    return "pop";
  }
  if (theme.kinetic || theme.creator || theme.creator2 || theme.creator3 || theme.creator4) return "slide";
  if (theme.perfect || theme.clean || theme.editor || theme.master || theme.discipline) return "fade";
  return "wordHighlight";
}

const WHITESTAIR_TEMPLATES = Object.freeze(
  WHITESTAIR_RAW_TEMPLATES.map((template) => ({
    ...template,
    defaults: {
      ...DEFAULT_STYLE,
      ...template.defaults,
      templateId: template.id,
      renderer: "native",
      effectId: nativeEffectForWhiteStair(template.whitestairTheme),
      effectSettings: {
        ...DEFAULT_STYLE.effectSettings,
        ...(template.defaults?.effectSettings || {}),
        intensity: template.whitestairTheme?.glowEffect || template.whitestairTheme?.impactGlow ? 1.5 : 1,
      },
      whitestairTheme: template.whitestairTheme,
    },
  }))
);

function createPackageTemplates(renderer, startNumber, definitions) {
  return definitions.map(({ id, preset, ...template }, index) => ({
    ...template,
    id,
    number: String(startNumber + index).padStart(2, "0"),
    renderer,
    rendererPreset: preset,
    defaults: {
      ...DEFAULT_STYLE,
      ...template.defaults,
      templateId: id,
      renderer,
    },
  }));
}

const CAPTIONS_KIT_TEMPLATES = createPackageTemplates("remotion-captions-kit", 7, [
  {
    id: "kit-pop-highlight",
    name: "PopHighlight",
    category: "Social",
    description: "Heavy outlined capitals with a bright active-word highlight.",
    previewText: "MAKE EVERY WORD COUNT.",
    accent: "#FFE600",
    preset: "PopHighlight",
    defaults: { fontWeight: 900, fontSize: 72, uppercase: true, activeColor: "#FFE600", strokeWidth: 4, boxEnabled: false },
  },
  {
    id: "kit-highlight-box",
    name: "HighlightBox",
    category: "Social",
    description: "Bold capitals with a color block behind the spoken word.",
    previewText: "HIGHLIGHT THE MOMENT.",
    accent: "#8B5CF6",
    preset: "HighlightBox",
    defaults: { fontWeight: 800, fontSize: 72, uppercase: true, activeColor: "#8B5CF6", boxColor: "#8B5CF6", boxEnabled: false },
  },
  {
    id: "kit-bounce",
    name: "Bounce 2",
    category: "Motion",
    description: "Chunky outlined capitals bounce in with a tilt.",
    previewText: "MAKE IT BOUNCE.",
    accent: "#FFE600",
    preset: "Bounce",
    defaults: { fontWeight: 900, fontSize: 72, uppercase: true, activeColor: "#FFE600", strokeWidth: 4, boxEnabled: false },
  },
  {
    id: "kit-one-word",
    name: "OneWord",
    category: "Social",
    description: "One oversized, outlined word appears at a time.",
    previewText: "ONE WORD.",
    accent: "#FFFFFF",
    preset: "OneWord",
    defaults: { fontWeight: 900, fontSize: 72, uppercase: true, strokeWidth: 4, boxEnabled: false },
  },
  {
    id: "kit-pop-in",
    name: "PopIn",
    category: "Minimal",
    description: "Sentence-case words fade and rise in for a calm, clean look.",
    previewText: "A LITTLE AT A TIME.",
    accent: "#FFFFFF",
    preset: "PopIn",
    defaults: { fontWeight: 700, fontSize: 72, uppercase: false, boxEnabled: false },
  },
  {
    id: "kit-karaoke-fill",
    name: "Karaoke 2",
    category: "Social",
    description: "A color sweep fills each word as it is spoken.",
    previewText: "FOLLOW THE RHYTHM.",
    accent: "#4ADE80",
    preset: "KaraokeFill",
    defaults: { fontWeight: 800, fontSize: 72, activeColor: "#4ADE80", boxEnabled: false },
  },
  {
    id: "kit-kinetic-slam",
    name: "KineticSlam",
    category: "Motion",
    description: "Bold capitals slam in one by one with an overshoot.",
    previewText: "MAKE IT LAND.",
    accent: "#FFFFFF",
    preset: "KineticSlam",
    defaults: { fontWeight: 900, fontSize: 72, uppercase: true, boxEnabled: false },
  },
  {
    id: "kit-pill-karaoke",
    name: "PillKaraoke",
    category: "Social",
    description: "Words darken in sequence inside a rounded pill.",
    previewText: "A SOFTER SPOTLIGHT.",
    accent: "#ECECEE",
    preset: "PillKaraoke",
    defaults: { fontWeight: 800, fontSize: 72, textColor: "#1E1E20", activeColor: "#1E1E20", boxColor: "#ECECEE", boxEnabled: false },
  },
  {
    id: "kit-weight-shift",
    name: "WeightShift",
    category: "Minimal",
    description: "Minimal text shifts weight onto the spoken word.",
    previewText: "LET THE WORDS BREATHE.",
    accent: "#FFFFFF",
    preset: "WeightShift",
    defaults: { fontWeight: 600, fontSize: 72, boxEnabled: false },
  },
  {
    id: "kit-neon-glow",
    name: "NeonGlow",
    category: "Social",
    description: "The active word glows and spoken words keep an afterglow.",
    previewText: "LIGHT UP THE LINE.",
    accent: "#4ADE80",
    preset: "NeonGlow",
    defaults: { fontWeight: 800, fontSize: 72, activeColor: "#4ADE80", boxEnabled: false },
  },
  {
    id: "kit-editorial-emphasis",
    name: "EditorialEmphasis",
    category: "Editorial",
    description: "The full line rises in while an underline tracks the spoken word.",
    previewText: "THE STORY, EMPHASISED.",
    accent: "#FFFFFF",
    preset: "EditorialEmphasis",
    defaults: { fontWeight: 600, fontSize: 72, boxEnabled: false },
  },
]);

const CAPTION_THEMES_TEMPLATES = createPackageTemplates("remotion-captions-themes", 18, [
  {
    id: "themes-pop",
    name: "Pop 2",
    category: "Motion",
    description: "Clean pop-up animation with a springy scale.",
    previewText: "POP INTO VIEW.",
    accent: "#FFD700",
    preset: "pop",
    defaults: { fontSize: 72, activeColor: "#FFD700", boxEnabled: false },
  },
  {
    id: "themes-karaoke",
    name: "Karaoke 3",
    category: "Social",
    description: "A smooth karaoke-style highlight sweep.",
    previewText: "LET THE COLOR FLOW.",
    accent: "#FFD700",
    preset: "karaoke",
    defaults: { fontSize: 72, activeColor: "#FFD700", boxEnabled: false },
  },
  {
    id: "themes-hustle",
    name: "Hustle",
    category: "Motion",
    description: "An energetic, fast-paced kinetic entrance.",
    previewText: "MOVE WITH THE BEAT.",
    accent: "#FFD700",
    preset: "hustle",
    defaults: { fontSize: 72, activeColor: "#FFD700", boxEnabled: false },
  },
  {
    id: "themes-grape",
    name: "Grape",
    category: "Social",
    description: "A rounded caption box with a bold purple accent.",
    previewText: "A LITTLE COLOR.",
    accent: "#A855F7",
    preset: "grape",
    defaults: { fontSize: 72, activeColor: "#A855F7", boxColor: "#A855F7", boxEnabled: false },
  },
  {
    id: "themes-beast",
    name: "Beast",
    category: "Social",
    description: "Bold, high-contrast type with a strong highlight and shadow.",
    previewText: "GO BIG.",
    accent: "#FFD700",
    preset: "beast",
    defaults: { fontWeight: 900, fontSize: 72, uppercase: true, activeColor: "#FFD700", boxEnabled: false },
  },
  {
    id: "themes-poppin",
    name: "Poppin",
    category: "Social",
    description: "Vibrant uppercase typography with a playful accent.",
    previewText: "MAKE IT POP.",
    accent: "#F472B6",
    preset: "poppin",
    defaults: { fontWeight: 800, fontSize: 72, uppercase: true, activeColor: "#F472B6", boxEnabled: false },
  },
  {
    id: "themes-aarit",
    name: "Aarit",
    category: "Editorial",
    description: "Cinematic letter-by-letter zoom with a gradient sweep.",
    previewText: "A CINEMATIC REVEAL.",
    accent: "#FDBA74",
    preset: "aarit",
    defaults: { fontSize: 72, activeColor: "#FDBA74", boxEnabled: false },
  },
  {
    id: "themes-soft-ai",
    name: "Soft AI",
    category: "Minimal",
    description: "Frosted glass treatment with softly revealed type.",
    previewText: "SOFT FOCUS.",
    accent: "#A5B4FC",
    preset: "soft-ai",
    defaults: { fontSize: 72, activeColor: "#A5B4FC", boxEnabled: false },
  },
  {
    id: "themes-gaming-stream",
    name: "Gaming Stream",
    category: "Social",
    description: "Neon-lit typography for energetic gaming edits.",
    previewText: "LEVEL UP.",
    accent: "#22D3EE",
    preset: "gaming-stream",
    defaults: { fontWeight: 800, fontSize: 72, uppercase: true, activeColor: "#22D3EE", boxEnabled: false },
  },
  {
    id: "themes-simple-one-word",
    name: "One Word 2",
    category: "Minimal",
    description: "A clean single-word focal point with an active highlight.",
    previewText: "FOCUS.",
    accent: "#FFD700",
    preset: "simple-one-word",
    defaults: { fontWeight: 800, fontSize: 72, activeColor: "#FFD700", boxEnabled: false },
  },
  {
    id: "themes-kinetic-01",
    name: "Kinetic 2",
    category: "Motion",
    description: "Kinetic word layout with staggered motion and active emphasis.",
    previewText: "WORDS IN MOTION.",
    accent: "#FFD700",
    preset: "kinetic-01",
    defaults: { fontWeight: 800, fontSize: 72, activeColor: "#FFD700", boxEnabled: false },
  },
]);

export const CAPTION_TEMPLATES = Object.freeze([
  {
    id: "dynamic-wordflow",
    renderer: "native",
    name: "Wordflow",
    number: "D1",
    category: "Dynamic",
    description: "Cycles between a wide grouping, a two-line split and a single-word focus.",
    previewText: "WORDS FLOW WITH THE STORY.",
    accent: "#7DD3FC",
    dynamicLayouts: [
      { id: "grouped", name: "All grouped", durationMs: 1800, wordsPerLine: 5, maxLines: 2, align: "center" },
      { id: "split", name: "Split lines", durationMs: 1600, wordsPerLine: 3, maxLines: 2, align: "left" },
      { id: "focus", name: "One word centred", durationMs: 1200, wordsPerLine: 1, maxLines: 1, align: "center" },
    ],
    defaults: { ...DEFAULT_STYLE, templateId: "dynamic-wordflow", fontWeight: 700, fontSize: 64, activeColor: "#7DD3FC", boxEnabled: false },
  },
  {
    id: "dynamic-kinetic",
    renderer: "native",
    name: "Kinetic Sequence",
    number: "D2",
    category: "Dynamic",
    description: "Cycles between grouped captions, sliding singles and a centred hero word.",
    previewText: "EVERY WORD HAS A MOMENT.",
    accent: "#F472B6",
    dynamicLayouts: [
      { id: "grouped", name: "All grouped", durationMs: 1900, wordsPerLine: 4, maxLines: 2, align: "center" },
      { id: "sliding", name: "One by one sliding", durationMs: 1100, wordsPerLine: 1, maxLines: 1, align: "left" },
      { id: "hero", name: "One word centred", durationMs: 1300, wordsPerLine: 1, maxLines: 1, align: "center" },
    ],
    defaults: { ...DEFAULT_STYLE, templateId: "dynamic-kinetic", fontFamily: "Space Grotesk", fontWeight: 700, fontSize: 72, uppercase: true, activeColor: "#F472B6", boxEnabled: false },
  },
  {
    id: "dynamic-dual",
    renderer: "native",
    name: "Dual Frame",
    number: "D3",
    category: "Dynamic",
    description: "Alternates between top-and-bottom lines, grouped text and single-word emphasis.",
    previewText: "TWO SIDES. ONE STORY.",
    accent: "#A3E635",
    dynamicLayouts: [
      { id: "split", name: "Words above and below", durationMs: 1700, wordsPerLine: 2, maxLines: 2, align: "center" },
      { id: "grouped", name: "All grouped", durationMs: 1600, wordsPerLine: 5, maxLines: 2, align: "center" },
      { id: "focus", name: "One word centred", durationMs: 1200, wordsPerLine: 1, maxLines: 1, align: "center" },
    ],
    defaults: { ...DEFAULT_STYLE, templateId: "dynamic-dual", fontFamily: "Inter Tight", fontWeight: 800, fontSize: 68, activeColor: "#A3E635", boxEnabled: false },
  },
  {
    id: "editorial",
    renderer: "native",
    name: "Editorial",
    number: "01",
    category: "Editorial",
    description: "Quiet confidence. A white active box, generous leading, documentary restraint.",
    previewText: "The city moves at its own pace.",
    accent: "#FFFFFF",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "editorial",
      fontFamily: "Inter Tight",
      fontWeight: 600,
      fontSize: 58,
      textColor: "#FFFFFF",
      activeColor: "#FFFFFF",
      activeTextColor: "#222222",
      boxColor: "#FFFFFF",
      boxEnabled: true,
      effectId: "boxHighlight",
      effectSettings: { intensity: 1.1, speed: 1 },
      lineHeight: 1.05,
      maxWidth: 0.8,
      offset: 0.14,
    },
  },
  {
    id: "minimal",
    renderer: "native",
    name: "Minimal",
    number: "02",
    category: "Minimal",
    description: "Lowercase calm. One line at a time, a hairline underline, nothing else.",
    previewText: "Keep it simple.",
    accent: "#DEDEDE",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "minimal",
      fontFamily: "Inter Tight",
      fontWeight: 500,
      fontSize: 52,
      textColor: "#F8F8F8",
      activeColor: "#FFFFFF",
      activeTextColor: "#222222",
      boxColor: "transparent",
      boxEnabled: false,
      letterSpacing: 0.01,
      lineHeight: 1.12,
      maxWidth: 0.72,
      offset: 0.16,
      effectId: "underline",
      effectSettings: { intensity: 1, speed: 1 },
      background: "none",
      shadow: true,
    },
  },
  {
    id: "documentary",
    renderer: "native",
    name: "Documentary",
    number: "03",
    category: "Documentary",
    description: "Playfair italic, warm ivory, a slow blur reveal. Built for testimony.",
    previewText: "“Yeh kahani abhi baaki hai.”",
    accent: "#F5F1EA",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "documentary",
      fontFamily: "Playfair Display",
      fontWeight: 400,
      italic: true,
      fontSize: 56,
      textColor: "#F5F1EA",
      activeColor: "#FFFFFF",
      activeTextColor: "#222222",
      boxColor: "#F5F1EA",
      boxEnabled: false,
      letterSpacing: 0,
      lineHeight: 1.18,
      maxWidth: 0.76,
      offset: 0.12,
      effectId: "blurReveal",
      effectSettings: { intensity: 1, speed: 0.8 },
      background: "none",
      shadow: true,
    },
  },
  {
    id: "kinetic",
    renderer: "native",
    name: "Kinetic",
    number: "04",
    category: "Social",
    description: "Space Grotesk caps, compressed and loud. Pops hard on every beat.",
    previewText: "MAKE THE CUT.",
    accent: "#E8502A",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "kinetic",
      fontFamily: "Space Grotesk",
      fontWeight: 700,
      fontSize: 78,
      textColor: "#FFFFFF",
      activeColor: "#FFFFFF",
      activeTextColor: "#111111",
      boxColor: "#FFFFFF",
      boxEnabled: true,
      uppercase: true,
      letterSpacing: -0.025,
      lineHeight: 0.98,
      maxWidth: 0.86,
      offset: 0.2,
      align: "left",
      position: "center",
      effectId: "pop",
      effectSettings: { intensity: 1.6, speed: 1.2 },
      background: "none",
      shadow: false,
      strokeWidth: 0,
    },
  },
  {
    id: "vivid",
    renderer: "native",
    name: "Vivid",
    number: "05",
    category: "Social",
    description: "Inter Tight heavy caps with a saffron active word and a soft glow.",
    previewText: "A story unfolds.",
    accent: "#FFD43B",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "vivid",
      fontFamily: "Inter Tight",
      fontWeight: 800,
      fontSize: 64,
      textColor: "#FFF7E6",
      activeColor: "#141414",
      activeTextColor: "#141414",
      boxColor: "#FFD43B",
      boxEnabled: true,
      uppercase: true,
      letterSpacing: -0.015,
      lineHeight: 1.02,
      maxWidth: 0.82,
      offset: 0.18,
      effectId: "glow",
      effectSettings: { intensity: 1.5, speed: 1 },
      background: "none",
      shadow: true,
    },
  },
  {
    id: "broadcast",
    renderer: "native",
    name: "Broadcast",
    number: "06",
    category: "Broadcast",
    description: "A white caption band with ink type and a vermilion active underline.",
    previewText: "THE STORY CONTINUES.",
    accent: "#B42318",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "broadcast",
      fontFamily: "Inter Tight",
      fontWeight: 600,
      fontSize: 44,
      textColor: "#111111",
      activeColor: "#B42318",
      activeTextColor: "#111111",
      boxColor: "#B42318",
      boxEnabled: false,
      uppercase: true,
      letterSpacing: 0.01,
      lineHeight: 1.15,
      maxWidth: 0.92,
      offset: 0.1,
      effectId: "wordHighlight",
      effectSettings: { intensity: 1, speed: 1 },
      background: "band",
      backgroundColor: "#FFFFFF",
      backgroundOpacity: 0.92,
      shadow: false,
    },
  },
  ...CAPTIONS_KIT_TEMPLATES,
  ...CAPTION_THEMES_TEMPLATES,
  ...WHITESTAIR_TEMPLATES,
  {
    id: "solo",
    renderer: "native",
    utility: true,
    name: "Solo",
    number: "U1",
    category: "Utility",
    description: "A flexible single group that can display up to ten words at once.",
    previewText: "ONE GROUP. YOUR RULES.",
    accent: "#FFFFFF",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "solo",
      wordsPerLine: 10,
      maxLines: 1,
      fontSize: 64,
      position: "center",
      offset: 0,
      effectId: "pop",
    },
  },
  {
    id: "no-caption",
    renderer: "native",
    utility: true,
    name: "No Caption",
    number: "U2",
    category: "Utility",
    description: "Keep the selected time range free of captions.",
    previewText: "",
    accent: "#9A9A9A",
    defaults: {
      ...DEFAULT_STYLE,
      templateId: "no-caption",
    },
  },
]);

export const PUBLIC_CAPTION_TEMPLATES = Object.freeze(
  CAPTION_TEMPLATES.filter((template) => !template.utility)
);

export function getTemplate(templateId) {
  return CAPTION_TEMPLATES.find((template) => template.id === templateId) || CAPTION_TEMPLATES[0];
}

export function defaultStyleFor(templateId) {
  return structuredClone(getTemplate(templateId).defaults);
}

export function resolveStyle(templateId, overrides = {}) {
  const base = defaultStyleFor(templateId || overrides.templateId);
  const allowed = Object.keys(DEFAULT_STYLE);
  const clean = {};
  for (const key of allowed) {
    if (overrides[key] !== undefined) clean[key] = overrides[key];
  }
  const merged = {
    ...base,
    ...clean,
    templateId: base.templateId,
    sceneEffects: { ...base.sceneEffects, ...(overrides.sceneEffects || {}) },
    effectSettings: { ...base.effectSettings, ...(overrides.effectSettings || {}) },
    presetId: overrides.presetId ?? base.presetId ?? null,
    presetSeed: Number.isInteger(overrides.presetSeed) ? overrides.presetSeed : base.presetSeed,
    effectLayers: Array.isArray(overrides.effectLayers)
      ? normalizeEffectLayerColors(structuredClone(overrides.effectLayers))
      : base.effectLayers,
    emphasisWords: Array.isArray(overrides.emphasisWords)
      ? overrides.emphasisWords.slice(0, 30).map((word) => String(word).slice(0, 60))
      : base.emphasisWords,
  };
  if (!CAPTION_RENDERERS.includes(merged.renderer)) merged.renderer = base.renderer;
  for (const field of ["textColor", "activeColor", "activeTextColor", "boxColor"]) {
    if (!isColor(merged[field], true)) merged[field] = base[field];
  }
  for (const field of ["backgroundColor", "strokeColor"]) {
    if (!isColor(merged[field])) merged[field] = base[field];
  }
  const usingCustomFont =
    Boolean(merged.customFontData) &&
    merged.customFontFamily &&
    merged.fontFamily === merged.customFontFamily;
  if (!usingCustomFont && !FONT_FAMILIES.includes(merged.fontFamily)) merged.fontFamily = base.fontFamily;
  merged.fontWeight = Math.min(900, Math.max(300, Number(merged.fontWeight) || base.fontWeight));
  merged.fontSize = Math.min(120, Math.max(24, Number(merged.fontSize) || base.fontSize));
  merged.maxWidth = Math.min(1, Math.max(0.4, Number(merged.maxWidth) || base.maxWidth));
  if (!["portrait", "landscape", "square"].includes(merged.aspectRatio)) merged.aspectRatio = base.aspectRatio;
  merged.offset = Math.min(0.45, Math.max(0, Number(merged.offset) || base.offset));
  merged.positionX = Math.min(40, Math.max(-40, Number(merged.positionX) || 0));
  merged.positionY = Math.min(40, Math.max(-40, Number(merged.positionY) || 0));
  merged.rotation = Math.min(180, Math.max(-180, Number(merged.rotation) || 0));
  merged.scale = Math.min(2.5, Math.max(0.25, Number(merged.scale) || 1));
  merged.skewX = Math.min(45, Math.max(-45, Number(merged.skewX) || 0));
  merged.tiltX = Math.min(80, Math.max(-80, Number(merged.tiltX) || 0));
  merged.tiltY = Math.min(80, Math.max(-80, Number(merged.tiltY) || 0));
  merged.lineHeight = Math.min(1.8, Math.max(0.8, Number(merged.lineHeight) || base.lineHeight));
  merged.wordsPerLine = Math.round(Math.min(10, Math.max(1, Number(merged.wordsPerLine) || base.wordsPerLine)));
  merged.maxLines = Math.round(Math.min(4, Math.max(1, Number(merged.maxLines) || base.maxLines)));
  merged.letterSpacing = Math.min(0.2, Math.max(-0.08, Number(merged.letterSpacing) || 0));
  const backgroundOpacity = Number(merged.backgroundOpacity);
  merged.backgroundOpacity = Math.min(
    1,
    Math.max(0, Number.isFinite(backgroundOpacity) ? backgroundOpacity : base.backgroundOpacity)
  );
  if (!["original", "green", "blue", "black", "transparent"].includes(merged.canvasBackground)) {
   merged.canvasBackground = base.canvasBackground;
  }
  merged.strokeWidth = Math.min(12, Math.max(0, Number(merged.strokeWidth) || 0));
  merged.strokeLayers = Array.isArray(merged.strokeLayers)
    ? merged.strokeLayers.slice(0, 4).map((stroke) => ({
        width: Math.min(12, Math.max(0, Number(stroke.width) || 0)),
        color: isColor(stroke.color) ? stroke.color : merged.strokeColor,
      }))
    : [];
  merged.textOpacity = Math.min(1, Math.max(0, Number(merged.textOpacity) || 0));
  if (!["normal", "screen", "multiply", "overlay", "difference", "lighten"].includes(merged.blendMode)) {
    merged.blendMode = "normal";
  }
  merged.fontStack = `${merged.fontFamily}, ${FALLBACK_FONT_STACK}`;
  return merged;
}

export function templateSummaries() {
  return CAPTION_TEMPLATES.map(({ defaults, ...template }) => ({
    ...template,
    defaults,
  }));
}
