/**
 * WhiteStair public-preview renderer branch: scatter
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 57748-58117
 * Condition: e.scatter
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.scatter) return (0, U.jsx)("div", {
  style: {
    fontSize: "26px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  children: (0, U.jsx)(f.Z4, {
    text: "you've been asking how to do this text effect",
    fontFamily: e.fontFamily || "Anton",
    highlightColor: e.color || "#fde047",
    secondaryColor: e.scatterSecondaryColor || "#ffffff",
    hugeColor: e.scatterHugeColor || "#fef08a",
    animate: !1
  })
});
