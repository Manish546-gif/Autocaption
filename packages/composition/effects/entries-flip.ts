import type { Effect } from "./index";
export const entriesflip: Effect = (p, t, color) => ({
  flip: 90 * (p - 1),
  opacity: p,
});
