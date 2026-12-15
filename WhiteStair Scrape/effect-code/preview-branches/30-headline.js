/**
 * WhiteStair public-preview renderer branch: headline
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 42221-43152
 * Condition: "headline"===e.id
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if ("headline" === e.id) {
  const t = e.line2Style && e.line2Style.color || e.headlineGlow && e.headlineGlow.color || "#FFAA00";
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .95,
      textTransform: "uppercase"
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'Inter', sans-serif",
        fontWeight: 800,
        fontSize: "9px",
        letterSpacing: "0.02em",
        color: e.color || "#FFFFFF",
        textShadow: "0 1px 3px rgba(0,0,0,0.6)",
        marginBottom: "2px",
        whiteSpace: "nowrap"
      },
      children: "Stop scrolling and"
    }), (0, U.jsx)("span", {
      style: {
        display: "inline-block",
        transform: "scaleY(1.15)",
        transformOrigin: "50% 100%",
        filter: (0, k.xW)(t)
      },
      children: (0, U.jsx)("span", {
        style: {
          fontFamily: "'Anton', sans-serif",
          fontSize: "26px",
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
          backgroundImage: (0, k.R1)("Earn more", t, null),
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent"
        },
        children: "Earn more"
      })
    })]
  });
}
