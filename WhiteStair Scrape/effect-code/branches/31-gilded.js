/**
 * WhiteStair production renderer branch: gilded
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1128197-1131742
 * Condition: b.gilded
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.gilded) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.end) || 0,
    i = !f && !Ji && !pa.current,
    a = Array.isArray(null === s || void 0 === s ? void 0 : s.words) && s.words.length ? s.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
      word: e,
      start: n,
      end: r
    }));
  if (!a.length) return null;
  const l = b.color || Ot.Rh,
    u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    c = u[0] || b.fontFamily || Ot.Jk,
    d = u[1] || Ot.y_,
    p = ka.width || 360,
    D = ka.height || 640,
    h = sc(t, _d, a.length),
    F = (0, Ot.Vs)(a, h, e => e.word),
    g = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    x = "drop-shadow(0 3px 10px rgba(0,0,0,0.35))",
    C = (e, a, u) => {
      var s;
      const h = g(e),
        F = "".concat(t, ":").concat(h),
        f = _d[F] || null,
        C = f && "number" === typeof f.sizeMul && f.sizeMul > 0 ? f.sizeMul : 1,
        A = a ? String(e.word).toUpperCase() : (0, Ot.Qj)(e.word),
        E = w(A, F, f, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, f && f.transition),
        v = i && (op === F || lp.includes(F)),
        k = f && "number" === typeof f.scale ? f.scale : 1,
        B = f && "number" === typeof f.dx ? f.dx : 0,
        S = f && "number" === typeof f.dy ? f.dy : 0,
        j = f && f.color || l,
        M = Math.max(0, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n);
      let T = a ? "luxe-up-far" : "gilded-in";
      if (f && void 0 !== f.transition) {
        const e = "none" !== f.transition && "default" !== f.transition && f.transition ? (0, Te.A5)(f.transition) : null;
        T = e && e.cssClass ? e.cssClass : "";
      }
      const I = (0, m.jsx)("span", {
        className: "word-span",
        style: (0, o.A)({
          display: "inline-block",
          whiteSpace: "nowrap",
          fontFamily: (0, It.oc)("'".concat(f && f.fontFamily || (a ? c : d), "', serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
          fontWeight: b.fontWeight || Ot.Bk,
          fontSize: "".concat((a ? Ot.N$ : Ot.o4) * C, "em"),
          letterSpacing: a ? "-0.02em" : "0.01em",
          lineHeight: .95,
          color: j,
          WebkitTextFillColor: j,
          filter: x,
          WebkitTextStroke: "".concat(Ot.ak, "em ").concat(j),
          animationDelay: "".concat(M, "s")
        }, y(M)),
        children: A
      });
      return (0, m.jsxs)("span", {
        "data-solo-key": F,
        "data-bp-unit": "1",
        "data-bp-main": a ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, F) : void 0,
        onTouchStart: i ? e => Qy(e, F) : void 0,
        style: {
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          marginLeft: u > 0 ? a ? "0.2em" : "0.28em" : 0,
          transform: "translate(".concat(B / 100 * p, "px, ").concat(S / 100 * D, "px) scale(").concat(k, ") rotate(").concat(f && "number" === typeof f.rotation ? f.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: v ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        },
        children: [E || (T ? (0, m.jsx)("span", {
          className: T,
          style: {
            display: "inline-flex"
          },
          children: I
        }) : I), v && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, F),
          onTouchStart: e => Vy(e, F),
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
      }, F);
    };
  return (0, m.jsxs)("span", {
    className: "gilded-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center"
    },
    children: [F.main.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: F.main.map((e, t) => C(e, !0, t))
    }), F.line.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: F.main.length ? "".concat(Math.round(D * Ot.EX), "px") : 0
      },
      children: F.line.map((e, t) => C(e, !1, t))
    })]
  });
}
