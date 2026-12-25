import type { Effect } from "./index";
export const loopsshake: Effect = (p, t, color) => ({
  x: p * 0.045,
  y: Math.sin(t * 5) * 0.033,
});
