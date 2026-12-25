import type { Effect } from "./index";
export const spring: Effect = (p) => ({
  x: -1.6 * Math.cos(p * 10) * (1 - p) ** 2,
  opacity: Math.min(1, p * 5),
});
