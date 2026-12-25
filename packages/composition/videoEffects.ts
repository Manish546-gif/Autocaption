import type { CSSProperties } from "react";
export const videoEffects = {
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
};
export function videoStyle(cues: VideoCue[], ms: number) {
  const transform: string[] = [],
    filters: string[] = [],
    layers: CSSProperties[] = [];
  const frame: CSSProperties = { overflow: "hidden" };
  let flash = 0;
  for (const cue of cues) {
    if (ms < cue.startMs || ms >= cue.endMs) continue;
    const p = (ms - cue.startMs) / (cue.endMs - cue.startMs),
      a = cue.strength / 100;
    const wave = Math.sin(p * Math.PI),
      pulse = a * wave,
      hit = a * (1 - p) ** 4;
    const step = Math.floor(ms * 0.03);
    const scale = (s: number) => transform.push("scale(" + (1 + s) + ")");
    const pan = (x: number, y: number) =>
      transform.push("translate(" + x + "%," + y + "%)");
    const tint = (background: string, opacity: number) =>
      layers.push({ background, opacity });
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
        filters.push("invert(" + hit + ")");
        break;
      case "Flash":
        tint("white", hit);
        break;
      case "Person flash":
        flash = Math.max(flash, hit);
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
        tint("black", a * (1 - wave));
        break;
      case "Duotone":
        filters.push("grayscale(" + a + ")");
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
        frame.clipPath = "inset(" + a * 13 + "% 0)";
        break;
      case "Boxed":
        frame.clipPath = "inset(" + a * 7 + "% round 3%)";
        break;
      case "Print":
        scale(-0.14 * a);
        frame.border = "solid " + a * 1.5 + "em #fbf3de";
        frame.borderBottomWidth = a * 5 + "em";
        transform.push("rotate(" + -3 * a + "deg)");
        break;
      case "Circle":
        frame.clipPath = "circle(" + (80 - 46 * a) + "% at 50% 42%)";
        break;
      case "Phone":
        frame.clipPath = "inset(4% 8% round 8%)";
        layers.push({
          background: "#080809",
          top: "5%",
          left: "40%",
          width: "20%",
          height: "2.3%",
          borderRadius: "999px",
        });
        break;
    }
  }
  return {
    frame: { ...frame, transform: transform.join(" ") || undefined },
    filter: filters.join(" ") || undefined,
    layers,
    flash,
  };
}
