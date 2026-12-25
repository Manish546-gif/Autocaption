import type { Effect } from "./index";
export const entriesdropin: Effect = (p, t, color) => ({
  y: (p - 1) * 1.25 + 0.18 * Math.sin(2 * Math.PI * p),
  opacity: p,
});
