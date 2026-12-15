import { z } from "zod";

/**
 * Effects are plugins. Every effect exposes the same metadata shape so the
 * editor settings panel, the renderer and the docs stay in sync.
 *
 * `source` and `license` record where the visual idea came from. All shipped
 * implementations are original Remotion frame-driven code adapted from the
 * listed MIT reference projects (see LICENSES.md).
 */

const baseSettings = {
  intensity: z.number().min(0).max(3).default(1),
  speed: z.number().min(0.2).max(3).default(1),
};

export const EFFECT_CATEGORIES = Object.freeze([
  { id: "reveal", label: "Reveal" },
  { id: "emphasis", label: "Emphasis" },
  { id: "motion", label: "Motion" },
  { id: "style", label: "Type" },
  { id: "composite", label: "Composite" },
]);

const RAW_EFFECTS = [
  {
    id: "fade",
    name: "Fade",
    category: "reveal",
    description: "Words fade up as they are spoken. The safest choice for calm edits.",
    defaults: { intensity: 1, speed: 1, direction: "up" },
    extra: { direction: z.enum(["up", "none"]).default("up") },
    source: "Original, pattern from Remocn",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "pop",
    name: "Pop",
    category: "emphasis",
    description: "Each word springs in at full weight, short-form style.",
    defaults: { intensity: 1.4, speed: 1.1 },
    source: "remotion-captions-kit (PopHighlight)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "bounce",
    name: "Bounce",
    category: "motion",
    description: "A softer spring with visible overshoot on every word.",
    defaults: { intensity: 1.2, speed: 0.9 },
    source: "remotion-captioneer (Bounce)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "slide",
    name: "Slide",
    category: "motion",
    description: "Words slide in from the baseline and settle.",
    defaults: { intensity: 1, speed: 1, direction: "up" },
    extra: { direction: z.enum(["up", "down", "left", "right"]).default("up") },
    source: "remotion-captions-themes (kinetic)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "zoom",
    name: "Zoom",
    category: "reveal",
    description: "Scale from 70% to 100% with a fast ease-out.",
    defaults: { intensity: 1, speed: 1 },
    source: "remotion-captioneer (Zoom)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "typewriter",
    name: "Typewriter",
    category: "reveal",
    description: "Graphemes appear one by one, safe for Devanagari and other Indic scripts.",
    defaults: { intensity: 1, speed: 1.4, cursor: true },
    extra: { cursor: z.boolean().default(true) },
    source: "remotion-subtitle (TypewriterCaption)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "karaoke",
    name: "Karaoke fill",
    category: "composite",
    description: "The active colour fills each word left to right on the beat.",
    defaults: { intensity: 1, speed: 1 },
    source: "Remocn (caption-karaoke)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "wordHighlight",
    name: "Word highlight",
    category: "emphasis",
    description: "Only the spoken word changes colour. No box, no noise.",
    defaults: { intensity: 1, speed: 1 },
    source: "remotion-captions-kit (Highlight)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "boxHighlight",
    name: "Box highlight",
    category: "emphasis",
    description: "The default editorial look: the spoken word sits on a solid block.",
    defaults: { intensity: 1.1, speed: 1 },
    source: "remotion-captions-kit (HighlightBox)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "underline",
    name: "Hairline underline",
    category: "style",
    description: "A thin rule draws under the active word.",
    defaults: { intensity: 1, speed: 1 },
    source: "Original",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "glow",
    name: "Glow",
    category: "emphasis",
    description: "A soft colour halo pulses behind the active word.",
    defaults: { intensity: 1.5, speed: 1 },
    source: "remotion-captions-themes (neon)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "outline",
    name: "Outline",
    category: "style",
    description: "Heavy stroke with a solid fill. Legible over busy footage.",
    defaults: { intensity: 1.2, speed: 1 },
    source: "remotion-captions-kit (PopHighlight)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "shake",
    name: "Shake",
    category: "motion",
    description: "A short deterministic shake on word entry, no random values.",
    defaults: { intensity: 1, speed: 1.3 },
    source: "Remocn (caption-bounce)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "glitch",
    name: "Glitch",
    category: "motion",
    description: "RGB-offset slices for one or two frames, seeded per word index.",
    defaults: { intensity: 1, speed: 1 },
    source: "Remocn (caption-glitch)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "wave",
    name: "Wave",
    category: "motion",
    description: "Words ride a slow sine wave. Motion depends only on the frame.",
    defaults: { intensity: 1, speed: 0.8 },
    source: "remotion-captioneer (Wave)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "blurReveal",
    name: "Blur reveal",
    category: "reveal",
    description: "Words sharpen out of a blur, documentary style.",
    defaults: { intensity: 1, speed: 0.8 },
    source: "Remocn (caption-blur)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "motionBlur",
    name: "Motion blur",
    category: "motion",
    description: "Three offset ghosts trail each word as it enters. Deterministic and cheap.",
    defaults: { intensity: 1, speed: 1.2 },
    source: "remotion-captioneer (MotionBlur)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "slot",
    name: "Slot",
    category: "motion",
    description: "Tight vertical slot slide with active word tint and crisp shadow.",
    defaults: { intensity: 1, speed: 1.2 },
    source: "Remocn (caption-slot)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "cube",
    name: "Cube",
    category: "motion",
    description: "3D perspective turn-in as each word enters the frame.",
    defaults: { intensity: 1, speed: 1.1 },
    source: "Remocn (caption-cube)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "stack",
    name: "Stack",
    category: "reveal",
    description: "Stacked editorial lines that settle into place and hold cleanly.",
    defaults: { intensity: 1, speed: 1 },
    source: "Remocn (caption-stack)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "weight",
    name: "Weight",
    category: "style",
    description: "Animates font weight from light resting type to heavy active emphasis.",
    defaults: { intensity: 1, speed: 1 },
    source: "Remocn (caption-weight)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "dimProgress",
    name: "Dim progress",
    category: "emphasis",
    description: "Upcoming words stay dimmed and brighten to full ink as they are spoken.",
    defaults: { intensity: 1, speed: 1 },
    source: "Remocn (caption-dim-progress)",
    license: "MIT",
    overlaySafe: true,
  },
  {
    id: "knockout",
    name: "Knockout",
    category: "emphasis",
    description: "High-contrast inverted pill highlights the spoken word.",
    defaults: { intensity: 1, speed: 1.1 },
    source: "Remocn (caption-knockout)",
    license: "MIT",
    overlaySafe: true,
  },
];

export const TEXT_EFFECTS = Object.freeze(
  RAW_EFFECTS.map((effect) => {
    const settingsSchema = z.object({
      ...baseSettings,
      ...(effect.extra || {}),
    });
    return Object.freeze({
      id: effect.id,
      name: effect.name,
      category: effect.category,
      description: effect.description,
      defaults: Object.freeze({ ...effect.defaults }),
      settingsSchema,
      source: effect.source,
      license: effect.license,
      overlaySafe: effect.overlaySafe,
      mp4Only: false,
      variantOf: null,
    });
  })
);

export const TEXT_EFFECT_IDS = TEXT_EFFECTS.map((effect) => effect.id);
export const DEFAULT_EFFECT_ID = "boxHighlight";

export function getEffect(effectId) {
  return TEXT_EFFECTS.find((effect) => effect.id === effectId) || TEXT_EFFECTS.find((effect) => effect.id === DEFAULT_EFFECT_ID);
}

export function isOverlaySafe(effectId) {
  return getEffect(effectId).overlaySafe;
}

export function effectSummaries() {
  return TEXT_EFFECTS.map(({ settingsSchema: _schema, ...effect }) => effect);
}

export const SCENE_EFFECTS = Object.freeze([
  {
    id: "progressBar",
    name: "Progress bar",
    description: "A hairline bar tracks the caption page across the frame.",
    overlaySafe: true,
    mp4Only: false,
    available: true,
    source: "Original",
    license: "MIT",
    settingKey: "progressBar",
  },
  {
    id: "shapes",
    name: "Geometric shapes",
    description: "Slowly drifting rules and squares built from pure frame math.",
    overlaySafe: true,
    mp4Only: false,
    available: true,
    source: "RVE remotion-templates (shapes)",
    license: "MIT",
    settingKey: "shapes",
  },
  {
    id: "stickers",
    name: "Stickers",
    description: "A deterministic sticker accent on emphasis words.",
    overlaySafe: true,
    mp4Only: false,
    available: true,
    source: "Original",
    license: "MIT",
    settingKey: "stickers",
  },
  {
    id: "lottie",
    name: "Lottie accent",
    description: "A bundled, licence-clean Lottie loop rendered by @remotion/lottie.",
    overlaySafe: true,
    mp4Only: false,
    available: true,
    source: "Original Lottie (generated for SUBSCRIPT)",
    license: "MIT",
    settingKey: "lottie",
  },
  {
    id: "zoomOnKeyword",
    name: "Zoom on keyword",
    description: "The whole caption block pushes in when an emphasis word is spoken.",
    overlaySafe: true,
    mp4Only: false,
    available: true,
    source: "remotion-captions-kit (kinetic)",
    license: "MIT",
    settingKey: "zoomOnKeyword",
  },
  {
    id: "textBehindSpeaker",
    name: "Text behind speaker",
    description: "Requires a person segmentation model that is not bundled.",
    overlaySafe: false,
    mp4Only: true,
    available: false,
    unavailableReason:
      "No commercially licensed person-segmentation model is bundled. See BLOCKERS.md #11.",
    source: "Reference only",
    license: "n/a",
    settingKey: "textBehindSpeaker",
  },
  {
    id: "soundEffects",
    name: "Sound effects",
    description: "Needs verified CC0 audio assets, which are not bundled.",
    overlaySafe: false,
    mp4Only: true,
    available: false,
    unavailableReason:
      "No licence-verified sound assets are bundled. See BLOCKERS.md #12.",
    source: "n/a",
    license: "n/a",
    settingKey: null,
  },
]);

export const SCENE_EFFECT_MAP = Object.freeze(
  Object.fromEntries(SCENE_EFFECTS.map((effect) => [effect.id, effect]))
);

export const TRANSITIONS = Object.freeze([
  { id: "none", label: "Cut" },
  { id: "fade", label: "Fade" },
  { id: "slide", label: "Slide" },
  { id: "wipe", label: "Wipe" },
]);

export function sceneEffectSummaries() {
  return SCENE_EFFECTS.map((effect) => ({ ...effect }));
}

export function validateEffectSettings(effectId, settings) {
  const effect = getEffect(effectId);
  return effect.settingsSchema.parse(settings || {});
}
