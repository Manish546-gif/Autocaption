/**
 * WhiteStair public-preview renderer branch: slidingHighlight
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 70864-71397
 * Condition: e.slidingHighlight
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.slidingHighlight) {
  const u = e.slidingHighlightColor || "#63c69f",
    r = e.slidingHighlightBg || "rgba(144, 219, 187, 0.35)";
  return (0, U.jsxs)("div", {
    className: "sliding-highlight-wrapper",
    style: {
      position: "relative",
      display: "inline-block",
      padding: "2px 8px",
      fontFamily: e.fontFamily,
      fontSize: "14px",
      fontWeight: 800,
      color: e.color || "#8b928f",
      letterSpacing: "-0.5px",
      whiteSpace: "nowrap",
      lineHeight: 1.25
    },
    children: [(0, U.jsx)("div", {
      className: "sliding-highlight-box preview-size",
      style: {
        "--sh-color": u,
        "--sh-bg": r
      }
    }), c("this is sample")]
  }, t ? n : "idle");
}
