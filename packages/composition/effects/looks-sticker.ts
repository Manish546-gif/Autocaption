import type { Look } from "./index";
export const lookssticker: Look = (s, p, color) => ({
  backgroundColor: s.colors.background,
  padding: ".04em .22em",
  borderRadius: ".26em",
  boxShadow: "0 .07em " + s.colors.shadow + ",inset 0 0 0 .028em " + color,
});
