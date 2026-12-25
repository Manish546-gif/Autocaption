import type { Look } from "./index";
export const looksextruded: Look = (s, p, color) => ({
  textShadow: Array.from(
    { length: 8 },
    (_, i) =>
      (i + 1) * 0.012 + "em " + (i + 1) * 0.014 + "em " + s.colors.shadow,
  ).join(","),
});
