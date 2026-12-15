/**
 * WhiteStair public-preview renderer branch: cyber
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 40664-41444
 * Condition: e.cyber
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.cyber) {
  const t = e.cyberL1Color || "#00a3e0",
    n = e.cyberL2Color || "#ffffff";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .9
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.cyberL1Font || "Bebas Neue", "', sans-serif"),
        fontWeight: 700,
        fontSize: "24px",
        letterSpacing: "1px",
        whiteSpace: "nowrap",
        padding: "0 3px",
        filter: (0, v.ZI)(t),
        backgroundImage: (0, v.uQ)(t),
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      },
      children: c("MAIN LAOKI")
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.cyberL2Font || "Montserrat", "', sans-serif"),
        fontSize: "13px",
        fontWeight: 500,
        color: n,
        letterSpacing: "0.5px",
        whiteSpace: "nowrap",
        marginTop: "-5px",
        filter: (0, v.FM)(n)
      },
      children: c("HOON")
    })]
  });
}
