import type { Effect } from "./index";
export const turn: Effect = (p) => ({
  rotate: 30 * (p - 1),
  x: 1 - p,
  y: 0.4 * (p - 1),
  opacity: p,
});
