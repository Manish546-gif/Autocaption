/**
 * WhiteStair public-preview renderer branch: tornPaper
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 59250-59529
 * Condition: e.tornPaper
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.tornPaper) return (0, U.jsx)("div", {
  style: {
    fontSize: "15px",
    textAlign: "center"
  },
  children: (0, U.jsx)(E.eY, {
    text: "torn paper",
    fontFamily: e.fontFamily || "Chewy",
    fillColor: e.color || "#6b4b53",
    paperColor: e.tornPaperColor || "#f4efe2",
    shadowColor: e.tornShadowColor || "rgba(0,0,0,0.30)"
  })
});
