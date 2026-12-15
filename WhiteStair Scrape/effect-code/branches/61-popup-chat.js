/**
 * WhiteStair production renderer branch: popupChat
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1293489-1293767
 * Condition: b.popupChat
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.popupChat) {
  const t = b.popupChatColor || "#5EE5AC",
    n = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    r = "left" === b.popupChatDirection ? " popup-chat-flipped" : "";
  return (0, m.jsx)("span", {
    className: "popup-chat-wrapper".concat(r),
    style: (0, o.A)({
      "--pc-color": t
    }, y(.05)),
    children: e
  }, n);
}
