import type { Effect } from "./index";
export const entrieszoomburst: Effect = (p, t, color) => ({
  scale: 1 + 1.1 * (1 - p) ** 3,
  opacity: p,
  blur: 7 * (1 - p),
});
