/**
 * WhiteStair production renderer branch: story
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1204932-1209351
 * Condition: b.story
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.story) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = !f && !Ji && !pa.current,
    a = String(e).split("\n"),
    l = b.storyColor || Ht.Yn,
    c = b.storyAccentColor || Ht.X4,
    p = (e, t) => {
      const n = String(e),
        o = rs(b, t, "none");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    D = "0.24em",
    h = d && "default" !== d.id && d.cssClass ? d : null,
    F = h ? h.cssClass : "",
    g = !(!h || "char" !== h.type),
    x = h && h.delayBase || .04,
    C = ((u ? u.transitionAssignments : Ep) || {})[t],
    A = !C || "default" === C,
    v = (e, t) => A ? t ? "anim-slide-up" : 0 === e ? "anim-slide-left" : "anim-slide-right" : null,
    k = (e, t, n) => {
      const o = e => {
          if ("none" === e.transition || "default" === e.transition || !e.transition) return {
            cls: "",
            anim: !1
          };
          const t = (0, Te.A5)(e.transition),
            n = t && t.cssClass;
          return {
            cls: n ? t.cssClass : "",
            anim: !!n,
            char: !!n && "char" === t.type,
            step: t && t.delayBase || .04
          };
        },
        r = _d[e];
      if (r && void 0 !== r.transition) return o(r);
      const i = _d[t];
      return i && void 0 !== i.transition ? o(i) : n ? {
        cls: n,
        anim: !0,
        role: !0
      } : {
        cls: F,
        anim: !!F,
        char: g,
        step: x
      };
    },
    B = String(a[0] || "").split(/\s+/).filter(Boolean),
    S = String(a[1] || "").split(/\s+/).filter(Boolean),
    j = Fc(t, _d, B.length + S.length) || Oc(b, B.length + S.length),
    M = t => ({
      fontFamily: (0, It.oc)("'".concat(b.fontFamily || "Playfair Display", "', serif"), e),
      fontWeight: b.fontWeight || 400,
      fontStyle: t ? "italic" : "normal",
      letterSpacing: "normal"
    }),
    T = (e, u, d, h) => {
      var F, f, g;
      let x = u;
      for (let t = 0; t < d; t += 1) x += String(a[t]).split(/\s+/).filter(Boolean).length;
      const C = j ? j.has(x) : 0 === d && u === h.length - 1,
        A = "".concat(t, ":").concat(x),
        B = "".concat(t, ":line").concat(d),
        S = _d[A] || null,
        T = r && r[d] && r[d][u] || null,
        I = i && op === A,
        z = w(e, A, S, null !== (F = T && T.start) && void 0 !== F ? F : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = T && T.end) && void 0 !== f ? f : null !== (g = null === s || void 0 === s ? void 0 : s.end) && void 0 !== g ? g : (null === s || void 0 === s ? void 0 : s.start) || 0, S && S.transition),
        W = k(A, B, v(d, C)),
        L = W.cls,
        P = W.anim,
        N = W.char,
        R = W.step,
        O = T ? Math.max(0, Number(T.start) - n) : 0,
        _ = S && "number" === typeof S.scale ? S.scale : 1,
        H = S && "number" === typeof S.dx ? S.dx : 0,
        G = S && "number" === typeof S.dy ? S.dy : 0,
        U = ka.width || 360,
        Z = ka.height || 640,
        q = S && S.fontFamily || void 0,
        Y = S && S.color || (C ? c : l),
        K = (0, m.jsx)("span", {
          className: P && !N ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block"
          }, M(C)), q ? {
            fontFamily: (0, It.oc)("'".concat(q, "', sans-serif"), e)
          } : null), kc(b, d) ? {
            fontSize: kc(b, d)
          } : null), {}, {
            color: Y,
            WebkitTextFillColor: Y,
            animationDelay: "".concat(O, "s")
          }, pa.current ? {
            filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.35))"
          } : {
            textShadow: "0 2px 6px rgba(0,0,0,0.35)"
          }), y(O)),
          children: N ? E(p(e, d), O, R, n + O, null) : p(e, d)
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": A,
        "data-bp-main": C ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: i ? e => Xy(e, A) : void 0,
        onTouchStart: i ? e => Qy(e, A) : void 0,
        style: (0, o.A)((0, o.A)({}, S && S.textCase ? {
          textTransform: "none" === S.textCase ? "none" : S.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: u < h.length - 1 ? D : 0,
          transform: "translate(".concat(H / 100 * U, "px, ").concat(G / 100 * Z, "px) scale(").concat(_, ") rotate(").concat(S && "number" === typeof S.rotation ? S.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }),
        children: [z, !z && (0, m.jsx)(m.Fragment, {
          children: P ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: K
          }) : K
        }), I && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, A),
          onTouchStart: e => Vy(e, A),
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
      }, A);
    },
    I = j ? j.has(0) : 1 === B.length;
  return (0, m.jsxs)("span", {
    className: "story-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
      textAlign: "left",
      lineHeight: 1.1
    },
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: B.map((e, t) => T(e, t, 0, B))
    }), S.length > 0 && (0, m.jsxs)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: [(0, m.jsx)("span", {
        "aria-hidden": "true",
        style: (0, o.A)((0, o.A)({
          display: "inline-block",
          visibility: "hidden",
          marginRight: D
        }, M(I)), kc(b, 0) ? {
          fontSize: kc(b, 0)
        } : null),
        children: p(B[0] || "", 0)
      }), S.map((e, t) => T(e, t, 1, S))]
    })]
  });
}
