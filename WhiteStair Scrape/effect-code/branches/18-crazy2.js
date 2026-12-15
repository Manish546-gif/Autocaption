/**
 * WhiteStair production renderer branch: crazy2
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1053439-1057407
 * Condition: b.crazy2
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.crazy2) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = b.crazy2Color || fn.il,
    a = b.crazy2SubColor || fn.JJ,
    l = !b.crazy2WordByWord,
    u = !f && !Ji && !pa.current,
    c = ka.width || 360,
    d = ka.height || 640,
    p = (e, t) => {
      const n = String(e),
        o = rs(b, t, "lowercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    D = String(e).split("\n"),
    h = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    F = (e, t, n) => n > 1 ? 0 === t ? "anim-crazy2-left" : "anim-crazy2-right" : 1 === e ? "anim-crazy2-left" : "anim-crazy2-right";
  let x = 0;
  const y = (e, D, f, y, C) => {
      var A, E, v;
      const k = "".concat(t, ":").concat(x);
      x += 1;
      const B = _d[k] || null,
        S = r && r[D] && r[D][f] || null,
        j = S ? Math.max(0, S.start - n) : 0,
        M = u && op === k,
        T = w(e, k, B, null !== (A = S && S.start) && void 0 !== A ? A : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (E = S && S.end) && void 0 !== E ? E : null !== (v = null === s || void 0 === s ? void 0 : s.end) && void 0 !== v ? v : (null === s || void 0 === s ? void 0 : s.start) || 0, B && B.transition),
        I = 1 === D,
        z = B && "number" === typeof B.scale ? B.scale : 1,
        W = B && "number" === typeof B.rotation ? B.rotation : 0,
        L = B && "number" === typeof B.dx ? B.dx : 0,
        P = B && "number" === typeof B.dy ? B.dy : 0,
        N = B && "number" === typeof B.sizeMul ? B.sizeMul : 1,
        R = B && B.fontFamily || void 0,
        O = B && B.color || (I ? i : a),
        _ = S && Number.isFinite(Number(S.start)) ? Number(S.start) : n,
        H = g ? _ - oa : 0,
        G = (0, It.oc)("'".concat(R || h[D] || b.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e),
        U = (0, o.A)((0, o.A)({
          fontFamily: G,
          fontWeight: 800,
          fontSize: "".concat(1 * N, "em"),
          lineHeight: .68,
          letterSpacing: "-0.03em",
          color: O,
          WebkitTextFillColor: O,
          backgroundImage: "none"
        }, pa.current ? {
          filter: (0, fn.CZ)(O, I)
        } : {
          textShadow: (0, fn.Fl)(O, I)
        }), (0, zt.Xr)(e));
      let Z = null;
      if (B && B.transition && "none" !== B.transition && "default" !== B.transition) {
        const e = (0, Te.A5)(B.transition);
        e && e.cssClass && (Z = e);
      }
      const q = (e, t, n) => Z ? Z.cssClass : F(e, t, n),
        Y = (Z ? "char" === Z.type : l) ? (0, m.jsx)("span", {
          className: q(D, f, C),
          style: (0, o.A)({
            display: "inline-flex"
          }, U),
          children: (0, Te.p$)(p(e, D)).map((e, t) => (0, m.jsx)("span", {
            className: "char-span",
            style: (0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(j + t * fn.So, "s")
            }, g ? {
              "--cap-delay": "".concat(H + t * fn.So, "s")
            } : null),
            children: e
          }, t))
        }) : (0, m.jsx)("span", {
          className: q(D, f, C),
          style: {
            display: "inline-flex"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(j, "s")
            }, U), g ? {
              "--cap-delay": "".concat(H, "s")
            } : null),
            children: p(e, D)
          })
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": k,
        "data-bp-main": I ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: u ? e => Xy(e, k) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({}, B && B.textCase ? {
          textTransform: "none" === B.textCase ? "none" : B.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: y ? 0 : "0.25em"
        }, L || P || 1 !== z || W ? {
          transform: "translate(".concat(L / 100 * c, "px, ").concat(P / 100 * d, "px) scale(").concat(z, ") rotate(").concat(W, "deg)")
        } : null), {}, {
          transformOrigin: "center center",
          cursor: u ? "move" : "default",
          outline: M ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: B ? 2 : 1,
          pointerEvents: u ? "auto" : "none"
        }),
        children: [T, !T && (0, m.jsx)(m.Fragment, {
          children: Y
        }), M && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, k),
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
            zIndex: 30
          },
          title: "Resize word"
        })]
      }, k);
    },
    C = e => {
      const t = String(D[e] || "").trim().split(/\s+/).filter(Boolean);
      return t.length ? (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          lineHeight: .68,
          marginBottom: e < 2 ? "0.06em" : 0
        },
        children: t.map((n, o) => y(n, e, o, o === t.length - 1, t.length))
      }, e) : null;
    };
  return (0, m.jsxs)("span", {
    className: "crazy2-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .72,
      textAlign: "center"
    },
    children: [C(0), C(1), C(2)]
  });
}
