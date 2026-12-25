import type { Effect } from "./index";
export const entriespop: Effect = (p, t, color) => ({
  scale: 1 + 0.32 * Math.sin(Math.PI * p) - 0.48 * (1 - p),
  opacity: Math.min(1, p * 4),
});
