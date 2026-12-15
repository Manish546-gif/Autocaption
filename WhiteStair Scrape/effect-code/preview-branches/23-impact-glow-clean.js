/**
 * WhiteStair public-preview renderer branch: impactGlowClean
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 35579-36525
 * Condition: e.impactGlow&&"clean"===e.impactVariant
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.impactGlow && "clean" === e.impactVariant) {
  const t = e.impactAccent || "#FFFFFF",
    n = e.impactColor || "#FFFFFF",
    u = "0 2px 6px rgba(0,0,0,0.55)";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsxs)("span", {
      style: {
        display: "flex",
        alignItems: "baseline",
        gap: "2px",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        style: {
          fontFamily: "'Inter', sans-serif",
          fontWeight: 800,
          fontSize: "26px",
          letterSpacing: "-1.2px",
          color: t,
          WebkitTextFillColor: t,
          textShadow: u
        },
        children: "Anime"
      }), (0, U.jsx)("span", {
        style: {
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: "12px",
          letterSpacing: "-0.3px",
          color: n,
          WebkitTextFillColor: n,
          textShadow: u
        },
        children: "has"
      })]
    }), (0, U.jsx)("span", {
      style: {
        alignSelf: "flex-start",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 700,
        fontSize: "12px",
        letterSpacing: "-0.3px",
        marginTop: "-1px",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        textShadow: u
      },
      children: "helped me"
    })]
  });
}
