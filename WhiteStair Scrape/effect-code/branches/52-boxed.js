/**
 * WhiteStair production renderer branch: boxed
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1277559-1281238
 * Condition: b.boxed
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.boxed) {
  const t = b.boxedColors || {
      lineColor: "#c4ff4d",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#c4ff4d"
    },
    n = El(e),
    r = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    i = vl(n, (null === s || void 0 === s ? void 0 : s.blockId) || null, _d),
    a = wl(n, i),
    l = a.small,
    u = a.large,
    c = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display"],
    d = c[0] || "Inter",
    p = c[1] || "Playfair Display",
    D = (() => {
      const e = String(t.lineColor || "#c4ff4d").replace("#", ""),
        n = 3 === e.length ? e.split("").map(e => e + e).join("") : e.padEnd(6, "0"),
        o = parseInt(n.slice(0, 2), 16) || 0,
        r = parseInt(n.slice(2, 4), 16) || 0,
        i = parseInt(n.slice(4, 6), 16) || 0;
      return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.4)");
    })();
  return (0, m.jsxs)("span", {
    className: "boxed-wrapper",
    style: (0, o.A)({
      position: "relative",
      display: "inline-block",
      padding: "10px 24px",
      boxSizing: "border-box",
      border: "1px solid ".concat(t.lineColor),
      background: t.boxBg,
      backdropFilter: pa.current ? "none" : "blur(3px)",
      WebkitBackdropFilter: pa.current ? "none" : "blur(3px)",
      boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)",
      overflow: "visible",
      textAlign: "left",
      lineHeight: 1.1
    }, y(0)),
    children: [(0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        top: "-1px",
        left: "-2000px",
        right: "-2000px",
        height: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        bottom: "-1px",
        left: "-2000px",
        right: "-2000px",
        height: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        left: "-1px",
        top: "-2000px",
        bottom: "-2000px",
        width: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        right: "-1px",
        top: "-2000px",
        bottom: "-2000px",
        width: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        top: "-2px",
        left: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        top: "-2px",
        right: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        bottom: "-2px",
        left: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        bottom: "-2px",
        right: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsxs)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        pointerEvents: "none"
      },
      children: [l.length > 0 && (0, m.jsx)("span", {
        className: "boxed-line1",
        style: (0, o.A)({
          fontFamily: d,
          fontSize: "0.24em",
          fontWeight: 300,
          color: t.line1Text,
          letterSpacing: "0.5px",
          marginBottom: (0, zt.sp)(e) ? "0.1em" : "-0.25em",
          whiteSpace: "nowrap"
        }, y(.04)),
        children: l.join(" ")
      }, "".concat(r, "_line1")), (0, m.jsx)("span", {
        className: "boxed-line2",
        style: (0, o.A)((0, o.A)((0, o.A)({
          fontFamily: p,
          fontStyle: "italic",
          fontWeight: 600,
          fontSize: "1em",
          lineHeight: (0, zt.sp)(e) ? 1.6 : 1.1,
          backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: "drop-shadow(0 0 10px ".concat(D, ") drop-shadow(0 0 20px ").concat(D, ")"),
          whiteSpace: "nowrap",
          display: "inline-block"
        }, (0, zt.Xr)(e, .45)), (0, zt.sp)(e) ? {
          paddingLeft: "0.12em",
          paddingRight: "0.22em",
          marginLeft: "-0.12em",
          marginRight: "-0.22em"
        } : null), y(.08)),
        children: u.join(" ")
      }, "".concat(r, "_line2"))]
    }, "".concat(r, "_content"))]
  }, r);
}
