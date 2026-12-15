/**
 * WhiteStair public-preview renderer branch: shineColors
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 71813-72555
 * Condition: e.shineColors
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.shineColors) {
  const t = e.shineColors,
    n = "linear-gradient(105deg, ".concat(t.base, " 0%, ").concat(t.base, " 35%, ").concat(t.shine, " 50%, ").concat(t.base, " 65%, ").concat(t.base, " 100%)"),
    u = (u, i) => (0, U.jsx)("div", {
      style: (0, r.A)({
        fontFamily: e.fontFamily,
        fontSize: "13px",
        fontWeight: e.fontWeight || 700,
        background: n,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        textShadow: "0 0 4px ".concat(t.glow)
      }, i),
      children: u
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
