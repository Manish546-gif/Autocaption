/**
 * WhiteStair public-preview renderer branch: multiLine
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 74578-75147
 * Condition: e.linesPerBlock>1
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.linesPerBlock > 1) {
  const t = Array.isArray(e.lineFonts) ? e.lineFonts : [e.fontFamily, e.fontFamily],
    n = t[0] || e.fontFamily,
    u = t[1] || e.fontFamily,
    r = /caveat|pacifico|kalam|dancing/i.test(String(u));
  return (0, U.jsxs)("div", {
    style: {
      textAlign: "center",
      color: e.color || "#FFFFFF",
      fontWeight: e.fontWeight || 800,
      lineHeight: 1.05,
      WebkitTextStroke: "0.3px rgba(0,0,0,0.3)"
    },
    children: [(0, U.jsx)("div", {
      style: {
        fontFamily: n,
        fontSize: "13px"
      },
      children: c("this is")
    }), (0, U.jsx)("div", {
      style: {
        fontFamily: u,
        fontSize: r ? "18px" : "13px",
        fontWeight: r ? 600 : e.fontWeight || 800
      },
      children: c("sample text")
    })]
  });
}
