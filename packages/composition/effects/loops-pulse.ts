import type { Effect } from "./index";
export const loopspulse: Effect = (p, t, color) => ({ scale: 1 + 0.09 * p });
