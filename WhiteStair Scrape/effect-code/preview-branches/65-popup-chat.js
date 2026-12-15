/**
 * WhiteStair public-preview renderer branch: popupChat
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 71397-71813
 * Condition: e.popupChat
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.popupChat) {
  const u = e.popupChatColor || "#5EE5AC",
    r = "left" === e.popupChatDirection ? " popup-chat-flipped" : "";
  return (0, U.jsx)("div", {
    className: "popup-chat-wrapper preview-size".concat(r),
    style: {
      "--pc-color": u,
      background: u,
      fontFamily: e.fontFamily,
      fontSize: "12px",
      fontWeight: e.fontWeight || 800,
      color: e.color || "#FFFFFF",
      letterSpacing: "-0.3px",
      whiteSpace: "nowrap",
      lineHeight: 1.2
    },
    children: c("this is sample")
  }, t ? n : "idle");
}
