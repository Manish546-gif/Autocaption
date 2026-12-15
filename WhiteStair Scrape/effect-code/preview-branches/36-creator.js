/**
 * WhiteStair public-preview renderer branch: creator
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 48852-49620
 * Condition: e.creator
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.creator) {
  const t = (0, b.JQ)(e.creatorColor || "#2baeff"),
    n = e.creatorLine1Color || "#ffffff",
    u = {
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.02,
      fontFamily: "'".concat(e.fontFamily || "Montserrat", "', sans-serif"),
      fontWeight: 900
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontSize: "18px",
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        padding: "0 1px",
        color: n
      },
      children: c("TURN 1 IDEA")
    }), (0, U.jsx)("span", {
      style: (0, r.A)({
        fontSize: "22px",
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        marginTop: "-0.2em",
        padding: "0 1px",
        backgroundImage: t
      }, u),
      children: c("INTO 5 HOOKS")
    })]
  });
}
