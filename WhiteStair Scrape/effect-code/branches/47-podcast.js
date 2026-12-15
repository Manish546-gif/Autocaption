/**
 * WhiteStair production renderer branch: podcast
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1258498-1261846
 * Condition: b.podcast
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.podcast) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = s && "number" === typeof s.podcastShape ? s.podcastShape : -1,
    a = i >= 0 && Ku[i] || Qu,
    l = b.color || "#FFFFFF",
    u = b.podcastGhostColor || "rgba(255,255,255,0.32)",
    c = e => {
      const t = b.textCase;
      return "lowercase" === t ? String(e).toLowerCase() : "none" === t ? String(e) : String(e).toUpperCase();
    },
    p = !f && !Ji && !pa.current,
    D = ka.width || 360,
    h = ka.height || 640,
    F = r && r.length ? r : String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean).map(e => ({
      word: e
    }))),
    g = oa,
    x = d && "default" !== d.id && d.cssClass && "char" !== d.type ? d.cssClass : "";
  let C = 0;
  const A = F.map((e, r) => {
    const i = void 0 !== a[r] ? a[r] : 1,
      d = e.map(e => {
        var r;
        const a = C;
        C += 1;
        const d = "".concat(t, ":").concat(a),
          F = _d[d] || null,
          f = p && op === d,
          A = w(e && (e.word || e.text) || "", d, F, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (r = null === s || void 0 === s ? void 0 : s.end) && void 0 !== r ? r : (null === s || void 0 === s ? void 0 : s.start) || 0, F && F.transition),
          E = e && "number" === typeof e.start ? e.start : null,
          v = null === E || g >= E ? l : u,
          k = F && F.color || v,
          B = F && "number" === typeof F.scale ? F.scale : 1,
          S = F && "number" === typeof F.rotation ? F.rotation : 0,
          j = F && "number" === typeof F.dx ? F.dx : 0,
          M = F && "number" === typeof F.dy ? F.dy : 0,
          T = F && F.fontFamily || void 0,
          I = F && "number" === typeof F.sizeMul ? F.sizeMul : 1;
        let z = x;
        if (F && void 0 !== F.transition) if ("none" !== F.transition && "default" !== F.transition && F.transition) {
          const e = (0, Te.A5)(F.transition);
          z = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        } else z = "";
        const W = null !== E ? Math.max(0, E - n) : 0,
          L = (0, m.jsx)("span", {
            className: z ? "word-span" : void 0,
            style: (0, o.A)({
              display: "inline-block",
              color: k,
              WebkitTextFillColor: k,
              fontFamily: (0, It.oc)(T, e.word, b.fontFamily),
              fontSize: "".concat(i * I, "em"),
              lineHeight: 1,
              transition: pa.current ? "none" : "color 0.12s linear"
            }, z ? (0, o.A)({
              animationDelay: "".concat(W, "s")
            }, y(W)) : null),
            children: c(e.word)
          }),
          P = z ? (0, m.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: L
          }) : L;
        return (0, m.jsxs)("span", {
          "data-solo-key": d,
          onMouseDown: p ? e => Xy(e, d) : void 0,
          onTouchStart: p ? e => Qy(e, d) : void 0,
          style: (0, o.A)((0, o.A)({}, F && F.textCase ? {
            textTransform: "none" === F.textCase ? "none" : F.textCase
          } : null), {}, {
            display: "flex",
            lineHeight: 1,
            position: "relative",
            marginRight: "0.26em",
            transform: "translate(".concat(j / 100 * D, "px, ").concat(M / 100 * h, "px) scale(").concat(B, ") rotate(").concat(S, "deg)"),
            transformOrigin: "center center",
            cursor: p ? "move" : "default",
            touchAction: "none",
            outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: F ? 2 : 1,
            pointerEvents: p ? "auto" : "none"
          }),
          children: [A, !A && (0, m.jsx)(m.Fragment, {
            children: P
          }), f && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, d),
            onTouchStart: e => Vy(e, d),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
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
        }, d);
      });
    return (0, m.jsx)("span", {
      style: {
        display: "flex",
        flexWrap: "nowrap",
        whiteSpace: "nowrap",
        justifyContent: "flex-start",
        alignItems: "flex-end",
        lineHeight: 1
      },
      children: d
    }, "pl_".concat(r));
  });
  return (0, m.jsx)("span", {
    className: "podcast-block",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
      textAlign: "left",
      lineHeight: 1,
      rowGap: "0.02em",
      maxWidth: "92%"
    },
    children: A
  }, t);
}
