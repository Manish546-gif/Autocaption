import type { Look } from "./index";
export const looksgradient: Look = (s, p, color) => ({
  backgroundImage:
    "linear-gradient(115deg," + color + "," + s.colors.gradient + ")",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textShadow: "none",
  WebkitTextStroke: "0",
});
