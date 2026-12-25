import type { Look } from "./index";
export const looksneon: Look = (s, p, color) => ({
  textShadow:
    "0 0 .08em " +
    s.colors.glow +
    ",0 0 .26em " +
    s.colors.glow +
    ",0 0 .42em " +
    s.colors.glow,
  WebkitTextStroke: "0",
});
