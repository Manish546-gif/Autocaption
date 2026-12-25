import type { Effect } from "./index";
const reveal: Effect = (p) => ({ opacity: Math.min(1, p * 5) });
export const kinetic = {
  "rise-letters": reveal,
  cascade: reveal,
  scatter: reveal,
  scramble: reveal,
  sweep: reveal,
  draw: reveal,
  shutter: reveal,
  stretch: (p) => ({
    scale: 1 - 0.14 * (1 - p),
    skew: 12 * (1 - p),
    opacity: Math.min(1, p * 4),
  }),
  inflate: (p) => ({
    scale: 1 + (1 - p) * (0.38 * Math.sin(p * Math.PI * 2) - 0.42 * (1 - p)),
    y: (1 - p) * 0.26,
    opacity: Math.min(1, p * 4),
  }),
  roll: (p) => ({ flip: 92 * (1 - p), y: 0.65 * (1 - p), opacity: p }),
} satisfies Record<string, Effect>;
