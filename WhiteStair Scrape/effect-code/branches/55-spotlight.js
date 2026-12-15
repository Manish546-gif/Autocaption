/**
 * WhiteStair production renderer branch: spotlight
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1284893-1287123
 * Condition: b.spotlight
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.spotlight) {
  const t = b.color || Et.Yb,
    n = b.spotlightContextColor || Et.z,
    r = b.spotlightTuckColor || Et.zv,
    i = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    a = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    l = sc(i, _d, a.length) || _c(b.miniHighlightPick, a.length) || void 0,
    u = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
    c = u && u.length === a.length ? u.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null,
    d = !f && !Ji && !pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    h = (e, t, n, r, a) => {
      var l;
      const u = "".concat(i, ":").concat(t),
        c = _d[u] || null,
        h = d && op === u,
        F = w(n, u, c, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (l = null === s || void 0 === s ? void 0 : s.end) && void 0 !== l ? l : (null === s || void 0 === s ? void 0 : s.start) || 0, c && c.transition),
        f = c && "number" === typeof c.dx ? c.dx : 0,
        g = c && "number" === typeof c.dy ? c.dy : 0,
        x = c && "number" === typeof c.scale && c.scale > 0 ? c.scale : 1,
        y = c && "number" === typeof c.rotation ? c.rotation : 0,
        C = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1;
      return (0, m.jsxs)("span", {
        "data-solo-key": u,
        "data-bp-main": r ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: d ? e => Qy(e, u) : void 0,
        onTouchStart: d ? e => Qy(e, u) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          transform: pc(f, g, x, y, p, D),
          transformOrigin: "center center"
        }, 1 !== C ? {
          fontSize: "".concat(C, "em")
        } : null), c && c.color ? {
          color: c.color,
          WebkitTextFillColor: c.color
        } : null), c && c.fontFamily ? {
          fontFamily: (0, It.oc)("'".concat(c.fontFamily, "', sans-serif"), n)
        } : null), c && c.textCase ? {
          textTransform: "none" === c.textCase ? "none" : c.textCase
        } : null), {}, {
          cursor: d ? "move" : "default",
          touchAction: "none",
          outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: d ? "auto" : "none"
        }),
        children: [F || e, h && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, u),
          onTouchStart: e => Vy(e, u),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      }, a);
    };
  return (0, m.jsx)(Et.rU, {
    text: e,
    heroColor: t,
    contextColor: n,
    tuckColor: r,
    heroPick: l,
    wordDelays: c,
    wrapWord: h
  }, i);
}
