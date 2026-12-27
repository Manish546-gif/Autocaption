import type { CSSProperties } from "react";
import { storyNames, storyAt, type StoryEvent } from "./story";
import { measured, whitestairAmount } from "./referenceMotion";
import { moonEffects, type MoonEvent, type MoonName } from "./library";
export const videoEffects = {
  Stories: storyNames,
  Moonshot: moonEffects,
  Camera: [
    "Push in",
    "Shake",
    "Nudge",
    "Bounce",
    "Tilt",
    "Whip pan",
    "Ken Burns",
    "Breathe",
  ],
  Light: [
    "Invert flash",
    "Flash",
    "Person flash",
    "Spectrum",
    "Fire flash",
    "Spotlight",
    "Fade",
  ],
  Grade: ["Duotone", "Vibrant", "Film look", "Blur pulse", "Glitch"],
  Frame: ["Letterbox", "Boxed", "Print", "Circle", "Phone"],
} as const;
export type VideoEffect =
  (typeof videoEffects)[keyof typeof videoEffects][number];
export const effectNames = Object.values(videoEffects).flat() as [
  VideoEffect,
  ...VideoEffect[],
];
export type VideoCue = {
  name: VideoEffect;
  startMs: number;
  endMs: number;
  strength: number;
  reference?: boolean;
  copy?: string[];
};
export function videoStyle(cues: VideoCue[], ms: number) {
  const transform: string[] = [],
    filters: string[] = [],
    layers: CSSProperties[] = [];
  const frame: CSSProperties = { overflow: "hidden" };
  const moon: MoonEvent[] = [];
  const stories: StoryEvent[] = [];
  let flash = 0;
  let backing: string | undefined;
  for (const cue of cues) {
    if (ms < cue.startMs || ms >= cue.endMs) continue;
    const p = (ms - cue.startMs) / (cue.endMs - cue.startMs),
      a = cue.strength / 100;
    const match = cue.reference ? whitestairAmount(cue.name, p) : undefined;
    const story = storyAt(cue, p);
    if (story) {
      stories.push(story);
      continue;
    }
    const wave = Math.sin(p * Math.PI),
      pulse = a * wave,
      hit = a * (1 - p) ** 4;
    const step = Math.floor(ms * 0.03);
    const scale = (s: number) => transform.push("scale(" + (1 + s) + ")");
    const pan = (x: number, y: number) =>
      transform.push("translate(" + x + "%," + y + "%)");
    const tint = (background: string, opacity: number) =>
      layers.push({ background, opacity });
    if (cue.name.startsWith("Moonshot · ")) {
      const name = cue.name.slice("Moonshot · ".length) as MoonName;
      const t = (ms - cue.startMs) / 1000;
      const { index, motion, amount } = measured(name, p);
      const gain = amount * a;
      moon.push({
        name,
        a: gain,
        p,
        t,
        sample: cue.reference ? index : undefined,
      });
      if (motion) {
        const [zoom, degrees, x, y] = motion;
        pan((x * a) / 100, (y * a) / 100);
        transform.push("rotate(" + (degrees * a) / 100 + "deg)");
        scale((zoom * a) / 1000);
        if (name === "Whip")
          filters.push("blur(" + ((5 * zoom) / 160) * a + "px)");
      }
      switch (name) {
        case "Cinema Bars":
          frame.clipPath = "inset(" + gain * 8.2 + "% 0)";
          break;
        case "Vivid":
          filters.push(
            "saturate(" +
              (1 + 1.25 * gain) +
              ") contrast(" +
              (1 + 0.25 * gain) +
              ")",
          );
          tint("linear-gradient(#f4377144,transparent,#1ca3f439)", gain);
          break;
        case "Light Flash":
          tint("white", 0.92 * gain);
          break;
        case "White Flash":
          tint("white", gain * 0.61);
          break;
        case "Body Flash":
          flash = Math.max(flash, gain * 0.7);
          break;
        case "Flash In":
          flash = Math.max(flash, gain);
          tint("#fff", a * 0.65 * Math.max(0, 1 - Math.abs(index - 6) / 3));
          break;
        case "Light Sweep": {
          const location = (index - 9) / 16;
          tint(
            "linear-gradient(107deg,transparent " +
              (160 * location - 42) +
              "%,#fff9 " +
              (160 * location - 30) +
              "%,transparent " +
              (160 * location - 18) +
              "%)",
            Math.min(a, gain * 2),
          );
          break;
        }
        case "Tv On":
        case "Tv Off": {
          const k = 1 - gain;
          transform.push(
            "scale(" +
              Math.max(0.001, Math.min(1, 4 * k)) +
              "," +
              Math.max(0.001, k) +
              ")",
          );
          filters.push("brightness(" + (1 + (1 - k) * a * 5) + ")");
          break;
        }
      }
    }
    switch (cue.name) {
      case "Push in":
        scale(0.19 * pulse);
        break;
      case "Shake":
        scale(0.09 * pulse);
        pan(
          3 * pulse * Math.sin(step * 7.13),
          2 * pulse * Math.cos(step * 5.5),
        );
        break;
      case "Nudge":
        scale(0.07 * pulse);
        pan(3 * pulse * Math.sin(2 * Math.PI * p), 0);
        break;
      case "Bounce":
        scale(0.11 * pulse);
        pan(0, -4 * pulse * Math.abs(Math.sin(3 * Math.PI * p)));
        break;
      case "Tilt":
        scale(0.24 * pulse);
        transform.push("rotate(" + 6 * pulse + "deg)");
        break;
      case "Whip pan":
        scale(0.32 * pulse);
        pan(10 * pulse * Math.sin(2 * Math.PI * p), 0);
        filters.push("blur(" + 10 * pulse ** 4 + "px)");
        break;
      case "Ken Burns":
        scale(a * (0.09 + 0.14 * p));
        pan((p - 0.5) * 7 * a, (0.5 - p) * 5 * a);
        break;
      case "Breathe":
        scale(0.045 * a * Math.sin((ms - cue.startMs) * 0.0015) ** 2);
        break;
      case "Invert flash":
        filters.push("invert(" + (match === undefined ? hit : a * match) + ")");
        break;
      case "Flash":
        tint("white", match === undefined ? hit : a * match);
        break;
      case "Person flash":
        flash = Math.max(
          flash,
          match === undefined ? hit : Math.sqrt(match) * a,
        );
        break;
      case "Spectrum":
        filters.push("hue-rotate(" + 360 * a * p + "deg)");
        break;
      case "Fire flash":
        tint(
          "radial-gradient(ellipse at 25% 95%,#fff0b0,#fe4c00 45%,transparent 83%)",
          hit,
        );
        break;
      case "Spotlight":
        tint(
          "radial-gradient(ellipse at 50% 35%,transparent 19%,#070513 76%)",
          a * 0.94,
        );
        break;
      case "Fade":
        tint("black", a * (1 - (match ?? wave)));
        break;
      case "Duotone":
        filters.push("grayscale(" + a + ")");
        if (!cue.reference)
          layers.push({
            background: "linear-gradient(145deg,#ff9955,#651ccb)",
            mixBlendMode: "color",
            opacity: a,
          });
        break;
      case "Vibrant":
        filters.push(
          "saturate(" + (1 + a) + ") contrast(" + (1 + a * 0.14) + ")",
        );
        break;
      case "Film look":
        filters.push(
          "sepia(" +
            0.33 * a +
            ") saturate(" +
            (1 - 0.22 * a) +
            ") contrast(" +
            (1 + 0.17 * a) +
            ")",
        );
        tint("radial-gradient(ellipse,#f5ce880a 30%,#1709189c)", a);
        break;
      case "Blur pulse":
        filters.push("blur(" + 12 * pulse ** 3 + "px)");
        break;
      case "Glitch":
        scale(0.055 * pulse);
        pan(Math.sin(step * 7.1) * 2 * pulse, 0);
        filters.push("hue-rotate(" + Math.sin(step * 5) * pulse * 35 + "deg)");
        tint(
          "repeating-linear-gradient(0deg,transparent 0 3px,#08ffec 4px,#ef147a 6px)",
          pulse * 0.3,
        );
        break;
      case "Letterbox":
        frame.clipPath =
          "inset(" + a * (match === undefined ? 13 : 12 * match) + "% 0)";
        break;
      case "Boxed":
      case "Print":
      case "Phone":
      case "Circle": {
        const phone = cue.name === "Phone",
          circle = cue.name === "Circle",
          box = cue.name === "Boxed";
        backing = box
          ? "linear-gradient(#ddcea955 1px,transparent 1px) 0 0 / 5% 2.8125%,linear-gradient(90deg,#ddcea955 1px,transparent 1px) 0 0 / 5% 2.8125%,#fcf5d7"
          : circle
            ? "linear-gradient(#faf1f5,#e2e7fc)"
            : "#ebe9fc";
        const amount = a * (match ?? 0.94 + 0.06 * (1 - (1 - p) ** 4));
        if (circle) {
          frame.clipPath = "circle(" + (65 - 49 * amount) + "% at 50% 40%)";
          pan(16 * amount, 29 * amount);
        } else {
          const y = box ? 28 : phone ? 14 : 12,
            x = box ? 8 : phone ? 17 : 8;
          frame.clipPath =
            "inset(" + y * amount + "% " + x * amount + "% round 6% / 3.375%)";
          if (phone && amount > 0) {
            layers.push({
              border: "solid .85em #0a090c",
              borderRadius: "6% / 3.375%",
              inset: y * amount + "% " + x * amount + "%",
              width: "auto",
              height: "auto",
            });
            layers.push({
              background: "#080809",
              top: y * amount + 1 + "%",
              left: "40%",
              width: "20%",
              height: "2.3%",
              borderRadius: "999px",
            });
          }
        }
        break;
      }
    }
  }
  return {
    stories,
    moon,
    backing,
    frame: { ...frame, transform: transform.join(" ") || undefined },
    filter: filters.join(" ") || undefined,
    layers,
    flash,
  };
}
