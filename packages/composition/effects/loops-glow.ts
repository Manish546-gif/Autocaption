import type { Effect } from "./index";
export const loopsglow: Effect = (p, t, color) => ({
  shadow: "0 0 " + (0.16 + 0.13 * p) + "em " + color,
});
