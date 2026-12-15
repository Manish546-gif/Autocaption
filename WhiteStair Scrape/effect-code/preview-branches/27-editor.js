/**
 * WhiteStair public-preview renderer branch: editor
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 39906-40664
 * Condition: e.editor
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.editor) {
  const t = (0, w.pX)(e);
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      fontSize: "22px",
      fontFamily: w.Rh,
      lineHeight: w.fE,
      WebkitFontSmoothing: "antialiased"
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)({
        fontSize: "".concat(w.jD, "em"),
        fontWeight: w.x5,
        letterSpacing: w.I8,
        marginBottom: "".concat(w.S, "em"),
        whiteSpace: "nowrap",
        filter: t.l1Filter
      }, Array.isArray(e.lineFonts) && e.lineFonts[0] ? {
        fontFamily: "'".concat(e.lineFonts[0], "', ").concat(w.Rh)
      } : null),
      children: (0, U.jsx)("span", {
        style: (0, w.SR)(t.l1Fill),
        children: c("Stop Searching")
      })
    }), (0, U.jsx)("span", {
      style: {
        fontWeight: w.Ok,
        letterSpacing: w.pi,
        whiteSpace: "nowrap",
        filter: t.l2Filter
      },
      children: (0, U.jsx)("span", {
        style: (0, w.SR)(t.l2Fill),
        children: c("Editing")
      })
    })]
  });
}
