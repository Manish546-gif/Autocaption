import type { Effect } from "./index";
export const entriesglitch: Effect = (p, t, color) => ({
  x: Math.sin(34 * p) * 0.22 * (1 - p),
  skew: Math.sin(48 * p) * 24 * (1 - p),
  shadow: p < 1 ? "-.06em 0 #00ffff,.06em 0 #ff1166" : undefined,
});
