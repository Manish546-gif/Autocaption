/**
 * WhiteStair public-preview renderer branch: smoothFusion
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 65455-66765
 * Condition: e.smoothFusion
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.smoothFusion) {
  const t = e.fusionColors || {
      peak: "#fdf955",
      mid: "#9cd843",
      dark: "#387320"
    },
    n = "linear-gradient(90deg, ".concat(t.dark, " 0%, ").concat(t.mid, " 35%, ").concat(t.peak, " 50%, ").concat(t.mid, " 65%, ").concat(t.dark, " 100%)"),
    u = (e.textCase || "capitalize").toLowerCase(),
    r = e => {
      const t = String(e);
      return "uppercase" === u ? t.toUpperCase() : "lowercase" === u ? t.toLowerCase() : "capitalize" === u ? t.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : t;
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
        fontFamily: e.fontFamily || "Outfit",
        color: "#FFFFFF",
        fontSize: "13px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: r("learn to")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "center",
        fontFamily: e.fontFamily || "Outfit",
        fontSize: "26px",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        background: n,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text"
      },
      children: r("create")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "flex-end",
        marginTop: "-2px",
        fontFamily: e.fontFamily || "Outfit",
        color: "#FFFFFF",
        fontSize: "13px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: r("captions")
    })]
  });
}
