/**
 * WhiteStair production renderer branch: sticker
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1287123-1289378
 * Condition: b.sticker
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.sticker) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    r = sc(t, _d, n.length) || _c(b.miniHighlightPick, n.length) || void 0,
    i = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
    a = i && i.length === n.length ? i.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null,
    l = !f && !Ji && !pa.current,
    u = ka.width || 360,
    c = ka.height || 640,
    d = n.map((e, n) => {
      var o;
      return (null === (o = _d["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color) || null;
    }),
    p = (e, n, r, i, a) => {
      var d;
      const p = "".concat(t, ":").concat(n),
        D = _d[p] || null,
        h = l && op === p,
        F = w(r, p, D, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (d = null === s || void 0 === s ? void 0 : s.end) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, D && D.transition),
        f = D && "number" === typeof D.dx ? D.dx : 0,
        g = D && "number" === typeof D.dy ? D.dy : 0,
        x = D && "number" === typeof D.scale && D.scale > 0 ? D.scale : 1,
        y = D && "number" === typeof D.rotation ? D.rotation : 0,
        C = D && "number" === typeof D.sizeMul && D.sizeMul > 0 ? D.sizeMul : 1;
      return (0, m.jsxs)("span", {
        "data-solo-key": p,
        "data-bp-main": i ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: l ? e => Qy(e, p) : void 0,
        onTouchStart: l ? e => Qy(e, p) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          transform: pc(f, g, x, y, u, c),
          transformOrigin: "center center"
        }, 1 !== C ? {
          fontSize: "".concat(C, "em")
        } : null), D && D.fontFamily ? {
          fontFamily: (0, It.oc)("'".concat(D.fontFamily, "', sans-serif"), r)
        } : null), {}, {
          cursor: l ? "move" : "default",
          touchAction: "none",
          outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: l ? "auto" : "none"
        }),
        children: [F || e, h && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, p),
          onTouchStart: e => Vy(e, p),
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
  return (0, m.jsx)(vt.wo, {
    text: e,
    fontFamily: b.fontFamily || vt.SO,
    fillColor: b.color || vt.mO,
    paperColor: b.stickerPaperColor || vt.xg,
    outlineColor: b.stickerOutlineColor || vt.Pj,
    shadowColor: b.stickerShadowColor || vt.Vc,
    heroPick: r,
    wordDelays: a,
    wordColors: d,
    wrapWord: p
  }, t);
}
