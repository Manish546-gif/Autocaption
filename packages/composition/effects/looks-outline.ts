import type { Look } from "./index";
export const looksoutline: Look = (s, p, color) => ({
  WebkitTextStroke: ".045em " + s.colors.stroke,
  paintOrder: "fill stroke",
  textShadow: "none",
});
