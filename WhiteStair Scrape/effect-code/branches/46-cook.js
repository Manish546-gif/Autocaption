/**
 * WhiteStair production renderer branch: cook
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1257366-1258498
 * Condition: b.cook
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.cook) {
  var fe;
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (fe = h.current) || void 0 === fe ? void 0 : fe.blockId) || "none",
    n = !f && !Ji && !pa.current,
    o = ka.width || 360,
    r = ka.height || 640,
    i = (b.fontSize || 120) * (o / 360),
    a = (null === s || void 0 === s ? void 0 : s.start) || 0,
    l = ((null === s || void 0 === s ? void 0 : s.lineWords) && s.lineWords[0] || (null === s || void 0 === s ? void 0 : s.words) || []).map(e => {
      var t;
      return e ? Math.max(0, (null !== (t = e.start) && void 0 !== t ? t : 0) - a) : 0;
    }),
    c = d && d.id && "default" !== d.id && Bt.Zq[d.id] || Bt.nX,
    p = e => {
      const n = _d["".concat(t, ":").concat(e)];
      return n && void 0 !== n.transition ? "none" !== n.transition && "default" !== n.transition && n.transition ? Bt.Zq[n.transition] || Bt.nX : "cook-in-fade" : c;
    },
    D = pa.current && !(null !== u && void 0 !== u && u.isOverlay),
    F = D ? Math.max(0, oa - a) : 0,
    g = D ? e => ({
      "--cap-delay": "".concat(e - F, "s")
    }) : null;
  return (0, m.jsx)(Bt.H3, {
    text: e,
    layout: b.cookLayout || "word",
    frameW: o,
    frameH: r,
    fontFamily: b.fontFamily || "Archivo Black",
    fontSize: i,
    textCase: b.textCase || "uppercase",
    blockId: t,
    wordOverrides: _d,
    editable: n,
    selectedKey: op,
    onWordDown: Xy,
    onWordTouchDown: Qy,
    onWordResize: Vy,
    maskId: "cook-mask-".concat(t),
    wordDelays: l,
    wordAnimClass: p,
    capSeekFor: g
  });
}
