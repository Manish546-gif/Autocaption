/**
 * WhiteStair public-preview renderer branch: gradientColors
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 74047-74578
 * Condition: Array.isArray(e.gradientColors)&&e.gradientColors.length>=2
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (Array.isArray(e.gradientColors) && e.gradientColors.length >= 2) {
  const t = "vertical" === e.gradientDirection ? "180deg" : "90deg",
    n = e.glowColor;
  return (0, U.jsx)("p", {
    style: {
      fontFamily: e.fontFamily,
      fontSize: "13px",
      fontWeight: e.fontWeight || 900,
      backgroundImage: "linear-gradient(".concat(t, ", ").concat(e.gradientColors.join(", "), ")"),
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      textShadow: n ? "0 0 4px ".concat(n, ", 0 0 8px ").concat(n) : "none",
      margin: 0,
      textAlign: "center"
    },
    children: c("this is sample")
  });
}
