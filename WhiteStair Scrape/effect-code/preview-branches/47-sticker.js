/**
 * WhiteStair public-preview renderer branch: sticker
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 58797-59096
 * Condition: e.sticker
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.sticker) return (0, U.jsx)("div", {
  style: {
    fontSize: "24px",
    textAlign: "center"
  },
  children: (0, U.jsx)(m.wo, {
    text: "add picture",
    fillColor: e.color || "#f877a5",
    paperColor: e.stickerPaperColor || "#f7f4ec",
    outlineColor: e.stickerOutlineColor || "#1f1f1f",
    shadowColor: e.stickerShadowColor || "#141414",
    animate: !1
  })
});
