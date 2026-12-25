import type { Effect } from "./index";
export const entriesblurin: Effect = (p, t, color) => ({
  blur: (1 - p) * 18,
  opacity: p,
});
