import type { Look } from "./index";
export const lookshighlighter: Look = (s, p, color) => ({
  background:
    "linear-gradient(transparent 23%," +
    s.colors.background +
    " 23% 86%,transparent 86%)",
  paddingInline: ".08em",
});
