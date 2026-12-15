/**
 * WhiteStair public-preview renderer branch: boxed
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 62340-64703
 * Condition: e.boxed
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.boxed) {
  const t = e.boxedColors || {
      lineColor: "#c4ff4d",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#c4ff4d"
    },
    n = Array.isArray(e.lineFonts) ? e.lineFonts : ["Inter", "Playfair Display"],
    u = (() => {
      const e = String(t.lineColor || "#c4ff4d").replace("#", ""),
        n = 3 === e.length ? e.split("").map(e => e + e).join("") : e.padEnd(6, "0"),
        u = parseInt(n.slice(0, 2), 16) || 0,
        r = parseInt(n.slice(2, 4), 16) || 0,
        i = parseInt(n.slice(4, 6), 16) || 0;
      return "rgba(".concat(u, ",").concat(r, ",").concat(i, ",0.4)");
    })(),
    i = {
      position: "absolute",
      width: "3px",
      height: "3px",
      background: t.lineColor,
      borderRadius: "50%"
    };
  return (0, U.jsxs)("div", {
    style: {
      position: "relative",
      display: "inline-block",
      border: "1px solid ".concat(t.lineColor),
      background: t.boxBg,
      padding: "6px 14px 8px",
      textAlign: "left",
      lineHeight: 1.05
    },
    children: [(0, U.jsx)("span", {
      style: {
        position: "absolute",
        top: "-0.5px",
        left: "-200px",
        right: "-200px",
        height: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        bottom: "-0.5px",
        left: "-200px",
        right: "-200px",
        height: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        left: "-0.5px",
        top: "-200px",
        bottom: "-200px",
        width: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        right: "-0.5px",
        top: "-200px",
        bottom: "-200px",
        width: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        top: "-2px",
        left: "-2px"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        top: "-2px",
        right: "-2px"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        bottom: "-2px",
        left: "-2px"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        bottom: "-2px",
        right: "-2px"
      })
    }), (0, U.jsx)("div", {
      style: {
        fontFamily: n[0],
        fontSize: "7px",
        fontWeight: 300,
        color: t.line1Text,
        letterSpacing: "0.5px",
        marginBottom: "-1px",
        whiteSpace: "nowrap"
      },
      children: c("this is sample")
    }), (0, U.jsx)("div", {
      style: {
        fontFamily: n[1],
        fontStyle: "italic",
        fontWeight: 600,
        fontSize: "20px",
        lineHeight: 1.05,
        backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: "drop-shadow(0 0 4px ".concat(u, ")"),
        whiteSpace: "nowrap"
      },
      children: c("text")
    })]
  });
}
