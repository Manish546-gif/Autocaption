/**
 * WhiteStair public-preview renderer branch: tripleColors
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 68761-69201
 * Condition: e.tripleColors
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.tripleColors) {
  const t = e.tripleColors;
  return (0, U.jsxs)("div", {
    style: {
      fontFamily: e.fontFamily,
      color: "#FFFFFF",
      fontSize: "9px",
      fontWeight: e.fontWeight || 800,
      textAlign: "center",
      lineHeight: 1.3
    },
    children: [(0, U.jsx)("div", {
      children: c("this is")
    }), (0, U.jsx)("div", {
      style: {
        background: t.bg,
        color: t.text,
        padding: "1px 6px",
        borderRadius: "3px",
        display: "inline-block",
        margin: "1px 0"
      },
      children: c("sample")
    }), (0, U.jsx)("div", {
      children: c("text now")
    })]
  });
}
