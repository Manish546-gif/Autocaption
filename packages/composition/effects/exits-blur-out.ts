import type { Effect } from "./index";
export const exitsblurout: Effect = (p, t, color) => ({
  blur: 14 * (1 - p),
  opacity: p,
});
