/**
 * WhiteStair public-preview renderer branch: customTextShadow
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 73739-74047
 * Condition: e.customCSS&&e.customCSS.textShadow&&!e.shineColors&&!e.fusionColors
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.customCSS && e.customCSS.textShadow && !e.shineColors && !e.fusionColors) return (0, U.jsx)("p", {
  style: {
    fontFamily: e.fontFamily,
    fontSize: "14px",
    fontWeight: e.fontWeight || 900,
    color: e.color,
    margin: 0,
    textShadow: e.customCSS.textShadow,
    letterSpacing: e.customCSS.letterSpacing || "normal"
  },
  children: c("this is sample")
});
