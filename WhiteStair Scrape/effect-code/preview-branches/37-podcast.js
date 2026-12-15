/**
 * WhiteStair public-preview renderer branch: podcast
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 49620-50306
 * Condition: e.podcast
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.podcast) {
  const u = e.color || "#FFFFFF",
    r = e.podcastGhostColor || "rgba(255,255,255,0.32)",
    i = e.fontFamily || "Montserrat",
    o = [{
      words: ["I'M NOT"],
      size: 17
    }, {
      words: ["GOING TO DO IT"],
      size: 11
    }, {
      words: ["BECAUSE"],
      size: 20
    }, {
      words: ["THERE ARE"],
      size: 17
    }],
    a = t ? n % 4 + 1 : 3;
  return (0, U.jsx)("div", {
    style: {
      fontFamily: i,
      fontWeight: e.fontWeight || 700,
      textAlign: "left",
      lineHeight: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      width: "100%",
      rowGap: "1px"
    },
    children: o.map((e, t) => (0, U.jsx)("span", {
      style: {
        display: "inline-block",
        color: t < a ? u : r,
        WebkitTextFillColor: t < a ? u : r,
        fontSize: "".concat(e.size, "px"),
        lineHeight: 1,
        letterSpacing: "-0.01em",
        transition: "color 0.2s linear"
      },
      children: e.words[0]
    }, t))
  });
}
