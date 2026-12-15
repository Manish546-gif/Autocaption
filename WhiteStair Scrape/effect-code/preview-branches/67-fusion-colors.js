/**
 * WhiteStair public-preview renderer branch: fusionColors
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 72555-73258
 * Condition: e.fusionColors
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.fusionColors) {
  const t = e.fusionColors,
    n = "linear-gradient(90deg, ".concat(t.dark, " 0%, ").concat(t.mid, " 35%, ").concat(t.peak, " 50%, ").concat(t.mid, " 65%, ").concat(t.dark, " 100%)"),
    u = (t, u) => (0, U.jsx)("div", {
      style: (0, r.A)({
        fontFamily: e.fontFamily,
        fontSize: "13px",
        fontWeight: e.fontWeight || 700,
        background: n,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text"
      }, u),
      children: t
    });
  return !!e.line2Style ? (0, U.jsxs)("div", {
    style: {
      textAlign: "center",
      lineHeight: 1.1
    },
    children: [(0, U.jsx)("div", {
      style: {
        fontFamily: e.fontFamily,
        fontSize: "11px",
        fontWeight: e.fontWeight || 700,
        color: "#FFFFFF"
      },
      children: c("this is")
    }), u(c("sample text"))]
  }) : u(c("this is sample"), {
    textAlign: "center"
  });
}
