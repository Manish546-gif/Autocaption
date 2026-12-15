/**
 * WhiteStair public-preview renderer branch: line2Shadow
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 73258-73739
 * Condition: e.linesPerBlock>1&&e.line2Style&&/textShadow/i.test(Object.keys(e.line2Style).join(","))
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.linesPerBlock > 1 && e.line2Style && /textShadow/i.test(Object.keys(e.line2Style).join(","))) {
  const t = e.line2Style.color || e.glowColor || e.color,
    n = e.line2Style.textShadow;
  return (0, U.jsxs)("div", {
    style: {
      textAlign: "center",
      lineHeight: 1.05,
      fontFamily: e.fontFamily,
      fontWeight: e.fontWeight || 900
    },
    children: [(0, U.jsx)("div", {
      style: {
        fontSize: "13px",
        color: e.color || "#FFFFFF"
      },
      children: c("this is")
    }), (0, U.jsx)("div", {
      style: {
        fontSize: "13px",
        color: t,
        textShadow: n
      },
      children: c("sample text")
    })]
  });
}
