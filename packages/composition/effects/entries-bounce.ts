import type { Effect } from "./index";
export const entriesbounce: Effect = (p, t, color) => ({
  y: -Math.abs(Math.sin(2.5 * Math.PI * p)) * (1 - p) * 0.75,
  scale: 0.65 + 0.35 * p,
  opacity: p,
});
