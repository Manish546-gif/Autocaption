/**
 * WhiteStair public-preview renderer branch: hookStack
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 66765-67537
 * Condition: e.hookStack
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.hookStack) {
  const t = e.hookBoxColor || "#FF0000",
    n = "drop-shadow(0 1px 2px rgba(0,0,0,0.6))";
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1,
      fontFamily: "'Poppins', sans-serif"
    },
    children: [(0, U.jsxs)("span", {
      style: {
        fontWeight: 400,
        fontSize: "11px",
        letterSpacing: "-0.03em",
        color: "#fff",
        filter: n,
        marginBottom: "-1px"
      },
      children: ["the ", (0, U.jsx)("i", {
        style: {
          fontWeight: 500
        },
        children: "actual"
      })]
    }), (0, U.jsx)("span", {
      style: {
        fontWeight: 900,
        fontSize: "25px",
        letterSpacing: "-0.05em",
        lineHeight: .95,
        color: "#fff",
        background: t,
        borderRadius: "4px",
        padding: "0 5px 2px",
        margin: "1px 0"
      },
      children: "YouTube"
    }), (0, U.jsx)("span", {
      style: {
        fontWeight: 400,
        fontSize: "11px",
        letterSpacing: "-0.03em",
        color: "#fff",
        filter: n
      },
      children: "video"
    })]
  });
}
