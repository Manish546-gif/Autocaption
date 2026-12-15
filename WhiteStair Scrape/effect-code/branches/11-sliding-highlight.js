/**
 * WhiteStair production renderer branch: slidingHighlight
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1043179-1043598
 * Condition: b.slidingHighlight
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.slidingHighlight) {
  const t = b.slidingHighlightColor || "#63c69f",
    n = b.slidingHighlightBg || "rgba(144, 219, 187, 0.35)",
    o = b.slidingHighlightText || b.color || "#8b928f",
    r = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
  return (0, m.jsxs)("span", {
    className: "sliding-highlight-wrapper",
    style: {
      color: o,
      WebkitTextFillColor: o
    },
    children: [(0, m.jsx)("div", {
      className: "sliding-highlight-box",
      style: {
        "--sh-color": t,
        "--sh-bg": n
      }
    }), e]
  }, r);
}
