import type { Look } from "./index";
export const looksunderline: Look = (s, p, color) => ({
  background:
    "linear-gradient(" +
    s.colors.glow +
    "," +
    s.colors.glow +
    ") no-repeat left 95% / " +
    p * 100 +
    "% .085em",
});
