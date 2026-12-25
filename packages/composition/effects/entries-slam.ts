import type { Effect } from "./index";
export const slam: Effect = (p) => ({
  scale: 1 + 1.6 * (1 - p) ** 5,
  y: -0.16 * Math.sin(p * 13) * (1 - p),
  blur: 13 * (1 - p) ** 3,
  opacity: Math.min(1, p * 4),
});
