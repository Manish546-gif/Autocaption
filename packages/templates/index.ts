import { graphics, backgrounds } from "./graphics";
import { effectNames } from "../composition/videoEffects";
import { z } from "zod";
import { entries, exits, loops, looks } from "../composition/effects";
import { collection } from "./collection";
import catalog from "./catalog.json";
import { families } from "./fonts";
export { families };
import { referenceTemplates } from "./references";
export const motions = [
  "fade",
  "rise",
  "slide",
  "pop",
  "scale",
  "blur",
  "cut",
] as const;
const color = z.string().regex(/^#[0-9a-fA-F]{6}$/);
const amount = z.number().int().min(0).max(2000);
export function keys<T extends object>(v: T) {
  return Object.keys(v) as [keyof T & string, ...(keyof T & string)[]];
}
export const templateSchema = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/),
    version: z.number().int().positive(),
    name: z.string().min(1).max(50),
    category: z.string().min(1).max(40),
    font: z.strictObject({
      family: z.enum(families),
      weight: z.union([z.literal(400), z.literal(700), z.literal(800)]),
      size: z.number().int().min(28).max(210),
      uppercase: z.boolean(),
    }),
    colors: z.strictObject({
      text: color,
      highlight: color,
      stroke: color,
      shadow: color,
      background: color,
    }),
    layout: z.strictObject({
      position: z.number().int().min(10).max(90),
      wordsPerLine: z.number().int().min(1).max(8),
      maxLines: z.number().int().min(1).max(3),
      align: z.enum(["left", "center", "right"]),
    }),
    stroke: z.number().int().min(0).max(14),
    shadow: z.enum(["none", "soft", "hard"]),
    background: z.enum(["none", "box"]),
    animation: z.strictObject({
      in: z.enum(motions),
      out: z.enum(["fade", "cut"]),
      enterMs: amount,
      exitMs: amount,
      easing: z.enum(["linear", "ease-out"]),
    }),
    highlight: z.enum(["karaoke", "emphasis", "none"]),
    emphasisScale: z.number().min(1).max(2),
    grouping: z.enum(["phrase", "fact", "word"]),
    maxDurationMs: z.number().int().min(0).max(10000),
    mode: z.enum(["split", "follow", "build", "stack"]).optional(),
    treatment: z
      .strictObject({
        focus: z.number().int().min(0).max(2),
        look: z.enum(keys(looks)),
        entry: z.enum(keys(entries)),
      })
      .optional(),
    depthEffect: z.discriminatedUnion("enabled", [
      z.strictObject({ enabled: z.literal(false) }),
      z.strictObject({
        enabled: z.literal(true),
        behindWords: z.union([
          z.enum(["auto", "manual"]),
          z.array(z.number().int().min(0).max(23)).min(1).max(24),
        ]),
      }),
    ]),
  })
  .refine(
    (t) =>
      t.grouping !== "word" ||
      (t.layout.wordsPerLine === 1 && t.layout.maxLines === 1),
    "One word mode needs one slot",
  );
export type Template = z.infer<typeof templateSchema>;
const clickStack = {
  ...catalog[5],
  id: "click-stack",
  name: "Click Stack",
  font: { ...catalog[5].font, size: 70 },
  layout: { ...catalog[5].layout, position: 50 },
  colors: { ...catalog[5].colors, highlight: "#FF9800" },
  emphasisScale: 2.0,
  animation: { ...catalog[5].animation, in: "cut", out: "cut" },
  treatment: { focus: 1, entry: "none", look: "none" },
  stroke: 0,
};
const estate = {
  ...clickStack,
  id: "estate-split",
  name: "Estate Split",
  category: "Depth",
  mode: "split",
  layout: { ...clickStack.layout, position: 35, wordsPerLine: 6, maxLines: 1 },
  colors: { ...clickStack.colors, highlight: "#FF560C" },
  depthEffect: { enabled: true, behindWords: [3, 5] },
};
const spatial = [
  ["wall-type", "Wall Type", "#E53425", "Anton", "none"],
  ["horizon", "Horizon", "#FFDA26", "Inter", "none"],
  ["orbital", "Orbital", "#8AB5FF", "Montserrat", "none"],
  ["signature", "Signature", "#FFF5D8", "Montserrat", "handwritten"],
  ["press-room", "Press Room", "#F65544", "Poppins", "none"],
].map(([id, name, highlight, family, look]) => ({
  ...estate,
  id,
  name,
  category: "Spatial",
  font: {
    ...estate.font,
    family,
    uppercase: family !== "Poppins" && look === "none",
    weight: family === "Anton" ? 400 : 800,
    size: family === "Anton" ? 194 : 150,
  },
  layout: { ...estate.layout, wordsPerLine: 4, position: 23 },
  emphasisScale: 1.8,
  colors: { ...estate.colors, highlight },
  depthEffect: { enabled: true, behindWords: "auto" },
  treatment: { focus: 0, entry: "none", look },
}));
const glass = ["Frost", "Marker Sweep", "Running Light"].map((name, i) => ({
  ...clickStack,
  id: ["frost", "marker-sweep", "running-light"][i],
  name,
  category: "Follow",
  mode: "follow",
  highlight: "karaoke",
  layout: { ...clickStack.layout, position: 72, wordsPerLine: 4, maxLines: 2 },
  colors: {
    ...clickStack.colors,
    highlight: ["#FFFFFF", "#132117", "#FFEB74"][i],
  },
  font: { ...clickStack.font, family: "Inter", weight: 700, size: 74 },
  emphasisScale: 1,
  treatment: { focus: 0, look: "none", entry: "none" },
}));
export const templates = z
  .array(templateSchema)
  .min(1)
  .refine((items) => new Set(items.map((t) => t.id)).size === items.length)
  .parse([
    ...catalog,
    ...collection,
    clickStack,
    estate,
    ...spatial,
    ...glass,
    ...referenceTemplates,
  ]);
export const typefaces = families;
const num = (min: number, max: number) => z.number().min(min).max(max);
export const wordStyle = z
  .strictObject({
    templateId: z
      .string()
      .max(50)
      .refine((id) => templates.some((t) => t.id === id)),
    look: z.enum(keys(looks)),
    font: z
      .strictObject({
        family: z.enum(typefaces),
        weight: num(100, 900).int(),
        size: num(20, 300),
        italic: z.boolean(),
        uppercase: z.boolean(),
        letterSpacing: num(-0.1, 0.35),
      })
      .partial(),
    colors: z
      .strictObject({
        text: color,
        highlight: color,
        stroke: color,
        shadow: color,
        glow: color,
        gradient: color,
        background: color,
      })
      .partial(),
    stroke: num(0, 18),
    shadow: z.enum(["none", "soft", "hard"]),
    animation: z
      .strictObject({
        in: z.enum(keys(entries)),
        out: z.enum(keys(exits)),
        loop: z.enum(keys(loops)),
        easing: z.enum(["linear", "ease-out", "ease-in-out", "spring"]),
        durationMs: amount,
        delayMs: amount,
        exitMs: amount,
        periodMs: num(100, 4000),
        intensity: num(0, 2),
      })
      .partial(),
    transform: z
      .strictObject({
        x: num(-1200, 1200),
        y: num(-1200, 1200),
        rotate: num(-180, 180),
        scale: num(0.25, 3),
        skew: num(-45, 45),
      })
      .partial(),
    layer: z.enum(["front", "behind"]),
    emphasis: z.boolean(),
  })
  .partial();
export type WordStyle = z.infer<typeof wordStyle>;
export const stylePack = z.strictObject({
  name: z.string().trim().min(1).max(45),
  version: z.literal(1),
  template: templateSchema.refine((t) =>
    templates.some((v) => v.id === t.id && v.version === t.version),
  ),
  styles: z.array(wordStyle).min(1).max(5000),
});
export type StylePack = z.infer<typeof stylePack>;
export const point = z.strictObject({
  at: num(0, 1),
  x: num(-1200, 1200),
  y: num(-1200, 1200),
  scale: num(0.1, 4),
  rotate: num(-360, 360),
  opacity: num(0, 1),
  color,
  easing: z.enum(["linear", "ease", "spring", "cubic-bezier"]),
});
export type Point = z.infer<typeof point>;
const keyframes = z
  .array(point)
  .max(120)
  .refine((v) => v.every((p, i) => !i || v[i - 1].at < p.at))
  .optional();
export const captionWord = z.strictObject({
  id: z.uuid(),
  text: z.string().trim().min(1).max(512),
  startMs: z.number().int().nonnegative(),
  endMs: z.number().int().positive(),
  emphasis: z.boolean().optional(),
  styleOverride: wordStyle.optional(),
  mixStyle: wordStyle.optional(),
  sourceId: z.uuid().optional(),
  keyframes,
  boundary: z.enum(["auto", "break", "join"]).optional(),
});
export type CaptionWord = z.infer<typeof captionWord>;
const overlay = captionWord
  .extend({
    kind: z.enum(["text", "emoji"]),
    graphic: z.enum(graphics).optional(),
    accent: color.optional(),
    x: num(0, 100),
    y: num(0, 100),
    size: num(20, 250),
    color,
  })
  .refine((o) => o.startMs < o.endMs);
export type Overlay = z.infer<typeof overlay>;
export const mixOptions = z.strictObject({
  pack: z
    .string()
    .refine((id) => templates.some((t) => t.id === id && t.category === "Mix")),
  intensity: z.enum(["Subtle", "Balanced", "Wild"]),
  behind: z.boolean(),
});
export type MixOptions = z.infer<typeof mixOptions>;
export const documentSchema = z
  .strictObject({
    template: templateSchema,
    mix: mixOptions.optional(),
    maskProvider: z.enum(["veed", "modnet"]).optional(),
    mediaCues: z
      .array(
        z
          .strictObject({
            file: z
              .string()
              .max(180)
              .regex(/^(bg|motion|tile)-[a-z0-9-]+\.(mp4|jpg|webp)$/),
            label: z.string().trim().min(1).max(120),
            frames: z.number().int().min(1).max(180000),
            startMs: z.number().int().nonnegative(),
            endMs: z.number().int().positive(),
            size: num(5, 100),
            y: num(0, 100),
          })
          .refine((v) => v.endMs > v.startMs),
      )
      .max(100)
      .optional(),
    videoCues: z
      .array(
        z
          .strictObject({
            name: z.enum(effectNames),
            reference: z.boolean().optional(),
            copy: z.array(z.string().max(60)).max(8).optional(),
            startMs: z.number().int().nonnegative(),
            endMs: z.number().int().positive(),
            strength: num(1, 100),
          })
          .refine((v) => v.endMs > v.startMs),
      )
      .max(100)
      .optional(),
    protectWords: z.boolean().optional(),
    depthMode: z.enum(["overlap", "clear"]).optional(),
    followHead: z.boolean().optional(),
    depthCaptionY: num(10, 90).optional(),
    backdrop: z.enum(backgrounds).optional(),
    depthOverlap: num(0, 100).optional(),
    showDepthTitles: z.boolean().optional(),
    separateHeadline: z.boolean().optional(),
    depth: z.boolean().optional(),
    overlays: z
      .array(overlay)
      .max(500)
      .refine((items) => new Set(items.map((i) => i.id)).size === items.length)
      .optional(),
    words: z.array(captionWord).min(1).max(50000),
  })
  .superRefine(({ template: t, words }, ctx) => {
    if (!templates.some((v) => v.id === t.id && v.version === t.version))
      ctx.addIssue({ code: "custom", message: "Unknown template version" });
    const seen = new Set();
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (
        seen.has(w.id) ||
        w.startMs >= w.endMs ||
        (i > 0 && w.startMs < words[i - 1].endMs)
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Check word order, IDs and timing",
        });
        break;
      }
      seen.add(w.id);
    }
  });
export type CaptionDocument = z.infer<typeof documentSchema>;
