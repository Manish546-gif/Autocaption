import type { Effect } from "./index";
export const entriesslideside: Effect = (p, t, color) => ({
  x: (p - 1) * 1.1,
  opacity: p,
});
