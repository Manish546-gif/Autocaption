/**
 * WhiteStair public-preview renderer branch: handwritten
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 64703-65096
 * Condition: e.handwritten
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.handwritten) {
  const t = e.color || "#FFFFFF";
  return (0, U.jsxs)("div", {
    style: {
      fontFamily: "'Mynerve', cursive",
      fontSize: "19px",
      color: t,
      letterSpacing: "0.015em",
      whiteSpace: "nowrap",
      filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.35))"
    },
    children: ["this is", " ", (0, U.jsx)(z.Ay, {
      ov: {
        hwUnderline: !0
      },
      markColor: e.handwrittenMarkColor || "#2f6bff",
      animate: !1,
      children: (0, U.jsx)("span", {
        children: "sample"
      })
    })]
  });
}
