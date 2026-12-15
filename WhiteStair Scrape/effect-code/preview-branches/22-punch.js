/**
 * WhiteStair public-preview renderer branch: punch
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 34660-35579
 * Condition: e.punch
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.punch) {
  const t = e.punchAccent || "#FFED00",
    n = e.punchColor || "#FFFFFF";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .9
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 700,
        fontSize: "25px",
        letterSpacing: "0.5px",
        textTransform: "uppercase",
        color: t,
        WebkitTextFillColor: t,
        whiteSpace: "nowrap",
        textShadow: "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 2px 2px 5px rgba(0,0,0,0.8)"
      },
      children: "PTA HOTA"
    }), (0, U.jsxs)("span", {
      style: {
        fontFamily: "'Merriweather', serif",
        fontWeight: 700,
        fontStyle: "italic",
        fontSize: "14px",
        textTransform: "lowercase",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        marginTop: "1px",
        textShadow: "-1px -1px 0 #222, 1px -1px 0 #222, -1px 1px 0 #222, 1px 1px 0 #222, 2px 2px 4px rgba(0,0,0,0.6)"
      },
      children: ["they can ", (0, U.jsx)("span", {
        style: {
          color: t,
          WebkitTextFillColor: t
        },
        children: "see"
      })]
    })]
  });
}
