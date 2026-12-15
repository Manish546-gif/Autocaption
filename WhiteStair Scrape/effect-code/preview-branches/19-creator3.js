/**
 * WhiteStair public-preview renderer branch: creator3
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 32125-33025
 * Condition: e.creator3
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.creator3) {
  const t = (0, S.Tf)(e.creator3Color || "#76ff03"),
    n = (0, S.Dy)(e.creator3Color || "#76ff03");
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', 'Times New Roman', serif"),
        fontWeight: 900,
        fontSize: "25px",
        whiteSpace: "nowrap",
        padding: "0 3px",
        filter: n,
        backgroundImage: t,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      },
      children: "captions"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'Allura', cursive",
        fontSize: "19px",
        whiteSpace: "nowrap",
        marginTop: "-10px",
        backgroundImage: "linear-gradient(180deg, #ffffff 0%, #d0d0d0 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.8))"
      },
      children: "styles"
    })]
  });
}
