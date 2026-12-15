/**
 * WhiteStair public-preview renderer branch: spotlight
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 58117-58797
 * Condition: e.spotlight
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.spotlight) {
  const t = e.color || "#2864f1",
    n = e.spotlightContextColor || "#15191f";
  return (0, U.jsxs)("div", {
    style: {
      position: "relative",
      display: "inline-block",
      fontFamily: e.fontFamily,
      textAlign: "center",
      lineHeight: .9
    },
    children: [(0, U.jsx)("div", {
      style: {
        fontSize: "7px",
        fontWeight: 800,
        color: n,
        textTransform: "capitalize",
        letterSpacing: "-0.3px",
        marginBottom: "-1px"
      },
      children: "make your"
    }), (0, U.jsx)("div", {
      style: {
        fontSize: "27px",
        fontWeight: 900,
        color: t,
        textTransform: "capitalize",
        letterSpacing: "-1.5px",
        lineHeight: .85
      },
      children: "reel"
    }), (0, U.jsx)("div", {
      style: {
        fontSize: "7px",
        fontWeight: 800,
        color: n,
        textTransform: "capitalize",
        letterSpacing: "-0.3px",
        marginTop: "-1px"
      },
      children: "go viral"
    })]
  });
}
