import type { Effect } from "./index";
export const loopswiggle: Effect = (p, t, color) => ({ rotate: p * 6 });
