/**
 * WhiteStair public-preview renderer branch: hind
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 56496-57327
 * Condition: e.hind
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.hind) {
  const u = e.hindColors && e.hindColors.accents || A.i6,
    r = e.hindColors && e.hindColors.highlightFont || A.X9,
    i = e.hindColor || u[(t ? n : 0) % u.length],
    o = "0 0 6px rgba(255,255,255,0.9), 0 0 14px rgba(255,255,255,0.6)",
    a = "0 0 7px ".concat(i, ", 0 0 16px ").concat(i),
    s = ["this", "is"],
    l = ["sample", "text", "now"],
    D = (e, t) => e.map((e, n) => (0, U.jsx)("span", {
      style: n === t ? {
        fontFamily: "'".concat(r, "', serif"),
        fontStyle: "italic",
        fontWeight: 700,
        fontSize: "1.55em",
        color: i,
        textShadow: a,
        margin: "0 .12em",
        display: "inline-block",
        lineHeight: 1
      } : {
        color: "#FFFFFF",
        textShadow: o,
        margin: "0 .12em",
        display: "inline-block"
      },
      children: c(e)
    }, n));
  return (0, U.jsxs)("div", {
    style: {
      fontFamily: "'Poppins', sans-serif",
      fontWeight: 500,
      fontSize: "11px",
      textAlign: "center",
      lineHeight: 1.25
    },
    children: [(0, U.jsx)("div", {
      children: D(s, -1)
    }), (0, U.jsx)("div", {
      children: D(l, l.length - 1)
    })]
  });
}
