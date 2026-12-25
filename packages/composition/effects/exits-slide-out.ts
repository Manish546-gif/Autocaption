import type { Effect } from "./index";
export const exitsslideout: Effect = (p, t, color) => ({
  x: 1 - p,
  opacity: p,
});
