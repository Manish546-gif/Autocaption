/**
 * WhiteStair public-preview renderer branch: smooth
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 67537-68761
 * Condition: e.smooth
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.smooth) {
  const t = e.smoothColors || {
      main: e.color || "#ef4444",
      glow: e.color || "#ef4444"
    },
    n = t.main || e.color || "#ef4444",
    u = t.glow || n,
    r = Array.isArray(e.lineFonts) ? e.lineFonts : [],
    i = t.line1 || "#FFFFFF",
    o = t.line3 || "#FFFFFF",
    a = (e.textCase || "capitalize").toLowerCase(),
    s = e => {
      const t = String(e);
      return "uppercase" === a ? t.toUpperCase() : "lowercase" === a ? t.toLowerCase() : "capitalize" === a ? t.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : t;
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "stretch",
      lineHeight: 1,
      gap: 0
    },
    children: [(0, U.jsx)("div", {
      style: {
        alignSelf: "flex-start",
        marginBottom: "-2px",
        fontFamily: r[0] || "Outfit",
        color: i,
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: s("learn to")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "center",
        fontFamily: r[1] || "Poppins",
        color: n,
        fontSize: "26px",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        textShadow: "0 0 4px ".concat(u, "99, 0 0 9px ").concat(u, "55")
      },
      children: s("create")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "flex-end",
        marginTop: "-2px",
        fontFamily: r[2] || "Outfit",
        color: o,
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: s("captions")
    })]
  });
}
