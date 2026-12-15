/**
 * WhiteStair public-preview renderer branch: solo
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 55218-55841
 * Condition: e.solo
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.solo) {
  const t = [[{
    w: "this"
  }], [{
    w: "is",
    accent: !0
  }], [{
    w: "sample"
  }], [{
    w: "text"
  }, {
    w: "now"
  }]];
  return (0, U.jsx)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1,
      fontFamily: e.fontFamily,
      fontWeight: 700
    },
    children: t.map((e, t) => (0, U.jsx)("div", {
      style: {
        display: "flex",
        gap: "0.25em"
      },
      children: e.map((e, t) => (0, U.jsx)("span", {
        style: e.accent ? {
          color: "#FACC15",
          fontStyle: "italic",
          fontSize: "17px",
          textShadow: "0 1px 3px rgba(0,0,0,0.6)",
          whiteSpace: "nowrap",
          lineHeight: 1
        } : {
          color: "#FFFFFF",
          fontSize: "11px",
          textShadow: "0 1px 3px rgba(0,0,0,0.6)",
          whiteSpace: "nowrap",
          lineHeight: 1
        },
        children: c(e.w)
      }, t))
    }, t))
  });
}
