/**
 * WhiteStair public-preview renderer branch: creator2
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 48037-48852
 * Condition: e.creator2
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.creator2) {
  const t = (0, B.fI)(e.creator2Color || "#1cd0ff"),
    n = (0, B.yg)(e.creator2Color || "#1cd0ff");
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.05
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.fontFamily || "Kanit", "', sans-serif"),
        fontStyle: "italic",
        fontWeight: 700,
        fontSize: "22px",
        letterSpacing: "1px",
        whiteSpace: "nowrap",
        padding: "0 5px 0 3px",
        filter: n,
        backgroundImage: t,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      },
      children: "Eye level"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "9px",
        fontWeight: 300,
        color: "#ffffff",
        letterSpacing: "0.3px",
        whiteSpace: "nowrap",
        marginTop: "-4px",
        textShadow: "1px 2px 3px rgba(0,0,0,0.8)"
      },
      children: "Connects with viewer"
    })]
  });
}
