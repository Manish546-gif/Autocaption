import type { Effect } from "./index";
export const entriesslideup: Effect = (p, t, color) => ({
  y: (1 - p) * 0.8,
  opacity: p,
});
