/**
 * WhiteStair public-preview renderer branch: impactGlow
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 36525-37398
 * Condition: e.impactGlow
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.impactGlow) {
  const t = e.impactAccent || "#E60000",
    n = e.impactColor || "#FFFFFF",
    u = Array.isArray(e.lineFonts) && e.lineFonts[0] || "Oswald";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(u, "', sans-serif"),
        fontWeight: 700,
        fontSize: "26px",
        letterSpacing: "0.5px",
        textTransform: "uppercase",
        color: t,
        WebkitTextFillColor: t,
        whiteSpace: "nowrap",
        textShadow: "-1px -1px 0 ".concat(t, "88, 1px 1px 0 #00000099, 0 0 8px ").concat(t, ", 0 0 16px ").concat(t, "99")
      },
      children: "MY FRIEND"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 700,
        fontSize: "16px",
        marginTop: "-1px",
        textTransform: "lowercase",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        textShadow: "0 0 7px rgba(255,255,255,0.85), 0 0 12px rgba(255,255,255,0.45)"
      },
      children: "knows the judge"
    })]
  });
}
