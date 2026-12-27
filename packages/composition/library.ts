export const moonNames = [
  "Angel Wings",
  "Big Head",
  "Body Assemble",
  "Body Flash",
  "Cinema Bars",
  "Clone Fan",
  "Colour Isolation",
  "Crash Zoom",
  "Ding Sparkle",
  "Dolly Zoom",
  "Dutch Tilt",
  "Echo Trail",
  "Fireball Burst",
  "Flame Eyes",
  "Flash In",
  "Freeze",
  "Handheld Drift",
  "Invisible Cloak",
  "Lens Flare",
  "Light Flash",
  "Light Sweep",
  "Lightning Eyes",
  "Manga Focus Lines",
  "Neon Outline",
  "Old Film",
  "Pixelate",
  "Pop Ring",
  "Privacy Mosaic",
  "Punch In",
  "Push In",
  "Rgb Border",
  "Rgb Split",
  "Run Cam",
  "Shake",
  "Slow Motion",
  "Snow",
  "Stardust Dissolve",
  "Stuck Frame",
  "Subject Pop Flash",
  "Symbol Rain",
  "Teleport",
  "Tv Off",
  "Tv On",
  "Vhs",
  "Vivid",
  "Whip",
  "White Flash",
  "Whoosh Lines",
] as const;
export type MoonName = (typeof moonNames)[number];
export const moonEffects = moonNames.map(
  (v) => ("Moonshot · " + v) as `Moonshot · ${MoonName}`,
);
export const needsSubject = (name: string) =>
  name === "Paste Up" ||
  name === "Person flash" ||
  /^(Moonshot · )(Angel Wings|Big Head|Body Assemble|Body Flash|Clone Fan|Colour Isolation|Dolly Zoom|Echo Trail|Flame Eyes|Flash In|Invisible Cloak|Lightning Eyes|Neon Outline|Privacy Mosaic|Stardust Dissolve|Subject Pop Flash|Teleport)$/.test(
    name,
  );
export type ReferenceItem = {
  file: string;
  label: string;
  kind: "fx" | "bg" | "motion" | "caption" | "tile";
  source: "Moonshot" | "Captions" | "Whitestair";
  frames: number;
};
export type MoonEvent = {
  name: MoonName;
  p: number;
  a: number;
  t: number;
  sample?: number;
};
export function sourceFrame(events: MoonEvent[], frame: number, fps: number) {
  let result = frame;
  for (const { name, t, a, sample } of events) {
    const start = Math.ceil(frame - t * fps - 1e-6),
      offset = frame - start;
    if (sample !== undefined) {
      // Preserve the lead-in and return to real time at the source edit.
      const hold = name === "Freeze" ? 9 : name === "Stuck Frame" ? 17 : 3;
      if (sample >= hold && sample < (name === "Slow Motion" ? 42 : 29)) {
        const first = start + Math.round((offset * hold) / sample);
        if (name === "Freeze" || name === "Stuck Frame") result = first;
        if (name === "Slow Motion")
          result = first + Math.floor((frame - first) * (1 - 0.5 * a));
      }
      continue;
    }
    if (name === "Freeze") result = start;
    if (name === "Slow Motion")
      result = start + Math.floor(offset * (1 - 0.8 * a));
    if (name === "Stuck Frame")
      result =
        start + (offset % Math.max(2, Math.round(fps * (0.5 - 0.4 * a))));
  }
  return result;
}
export const labelFor = (name: string) =>
  name
    .replace("Moonshot · ", "")
    .replace(/\b(Rgb|Tv|Vhs)\b/g, (v) => v.toUpperCase());
export const whitestairNames = [
  "Boxed",
  "Print",
  "Circle",
  "Phone",
  "Invert flash",
  "Flash",
  "Person flash",
  "Push in",
  "Shake",
  "Nudge",
  "Bounce",
  "Duotone",
  "Letterbox",
  "Spectrum",
  "Blur pulse",
  "Vibrant",
  "Tilt",
  "Film look",
  "Whip pan",
  "Ken Burns",
  "Breathe",
  "Glitch",
  "Fire flash",
  "Spotlight",
  "Fade",
] as const;
import type { CaptionDocument } from "../templates";
export function requiresMask(doc: CaptionDocument) {
  return !!(
    doc.depth ||
    doc.videoCues?.some((v) => needsSubject(v.name)) ||
    doc.mediaCues?.some((v) => v.file.startsWith("bg-"))
  );
}
