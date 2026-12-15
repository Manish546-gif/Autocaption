/**
 * WhiteStair production renderer branch: vogue
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1240088-1245285
 * Condition: b.vogue
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.vogue) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords.flat() : null,
    i = !f && !Ji && !pa.current,
    a = String(e).split(/\s+/).filter(Boolean),
    l = a.map((e, n) => {
      var o;
      return (null === (o = _d["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.vogueTier) || null;
    }),
    c = en(a, l.some(Boolean) ? l : null),
    p = [];
  for (let e = c.hero; e >= 0 && e <= c.heroEnd; e += 1) p.push(e);
  const D = b.vogueColor || Qt,
    h = b.vogueHeroColor || Xt,
    F = b.vogueAccentColor || Vt,
    g = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    x = g[0] || "Inter",
    C = g[1] || b.fontFamily || "Anton",
    A = g[2] || "Instrument Serif",
    v = c.kicker.map(e => a[e]),
    k = c.tail.map(e => a[e]),
    B = .5 * (e => {
      const t = e.join(" ").length;
      return Math.min(1, 20 / Math.max(1, t));
    })(v),
    S = 3.1 * (he = p.map(e => a[e]).join(""), Math.min(1, 6.5 / Math.max(1, Jt(he)))),
    j = 1.7 * (e => {
      const t = e.join(" ").length;
      return Math.min(1, 12 / Math.max(1, t));
    })(k),
    M = d && "default" !== d.id && d.cssClass ? d : null,
    T = M ? M.cssClass : "",
    I = !(!M || "char" !== M.type),
    z = M && M.delayBase || .04,
    W = ((u ? u.transitionAssignments : Ep) || {})[t],
    L = !W || "default" === W,
    P = (e, t) => {
      const n = _d[e];
      if (n && void 0 !== n.transition) {
        if ("none" === n.transition || "default" === n.transition || !n.transition) return {
          cls: "",
          anim: !1
        };
        const e = (0, Te.A5)(n.transition),
          t = e && e.cssClass;
        return {
          cls: t ? e.cssClass : "",
          anim: !!t,
          char: !!t && "char" === e.type,
          step: e && e.delayBase || .04
        };
      }
      return L ? {
        cls: t,
        anim: !0
      } : {
        cls: T,
        anim: !!T,
        char: I,
        step: z
      };
    },
    N = t => "kicker" === t ? {
      fontFamily: (0, It.oc)("'".concat(x, "', sans-serif"), e),
      fontWeight: 600,
      fontStyle: "normal",
      fontSize: "".concat(B, "em"),
      letterSpacing: "0.32em",
      textTransform: "uppercase",
      lineHeight: 1,
      color: D
    } : "hero" === t ? {
      fontFamily: (0, It.oc)("'".concat(C, "', sans-serif"), e),
      fontWeight: 400,
      fontStyle: "normal",
      fontSize: "".concat(S, "em"),
      letterSpacing: "-0.01em",
      textTransform: "uppercase",
      lineHeight: .86,
      color: h
    } : {
      fontFamily: (0, It.oc)("'".concat(A, "', serif"), e),
      fontWeight: 400,
      fontStyle: "italic",
      fontSize: "".concat(j, "em"),
      letterSpacing: "normal",
      textTransform: "none",
      lineHeight: 1,
      color: F
    },
    R = (e, l, u) => {
      var d, p, D;
      const h = a[e],
        F = "".concat(t, ":").concat(e),
        f = _d[F] || null,
        g = r && r[e] || null,
        x = i && op === F,
        C = w(h, F, f, null !== (d = g && g.start) && void 0 !== d ? d : n, null !== (p = g && g.end) && void 0 !== p ? p : null !== (D = null === s || void 0 === s ? void 0 : s.end) && void 0 !== D ? D : n, f && f.transition),
        b = P(F, "hero" === l ? "vogue-from-right" : "vogue-from-left"),
        A = b.cls,
        v = b.anim,
        k = b.char,
        B = b.step,
        S = "kicker" === l ? c.kicker[0] : "hero" === l ? c.hero : c.tail[0],
        j = r && r[S] || g,
        M = j ? Math.max(0, Number(j.start) - n) : 0,
        T = f && "number" === typeof f.scale ? f.scale : 1,
        I = f && "number" === typeof f.dx ? f.dx : 0,
        z = f && "number" === typeof f.dy ? f.dy : 0,
        W = ka.width || 360,
        L = ka.height || 640,
        R = N(l),
        O = f && f.color || R.color,
        _ = "tail" === l ? h : String(h).toUpperCase(),
        H = (0, m.jsx)("span", {
          className: v && !k ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: f && f.fontFamily ? (0, It.oc)("'".concat(f.fontFamily, "', sans-serif"), h) : R.fontFamily,
            fontWeight: R.fontWeight,
            fontStyle: R.fontStyle,
            letterSpacing: R.letterSpacing,
            lineHeight: R.lineHeight,
            color: O,
            WebkitTextFillColor: O,
            animationDelay: "".concat(M, "s")
          }, pa.current ? {
            filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.45))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.45)"
          }), y(M)),
          children: k ? E(_, M, B, n + M, null) : _
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": F,
        "data-bp-main": "hero" === l ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: i ? e => Xy(e, F) : void 0,
        onTouchStart: i ? e => Qy(e, F) : void 0,
        style: (0, o.A)((0, o.A)({}, f && f.textCase ? {
          textTransform: "none" === f.textCase ? "none" : f.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          fontSize: R.fontSize,
          lineHeight: R.lineHeight,
          marginRight: u ? "kicker" === l ? "0.3em" : "0.22em" : 0,
          transform: "translate(".concat(I / 100 * W, "px, ").concat(z / 100 * L, "px) scale(").concat(T, ") rotate(").concat(f && "number" === typeof f.rotation ? f.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: x ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }),
        children: [C, !C && (v ? (0, m.jsx)("span", {
          className: A,
          style: {
            display: "inline-flex"
          },
          children: H
        }) : H), x && (0, m.jsx)("span", {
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
    className: "vogue-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: 1
    },
    children: [c.kicker.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginBottom: "0.06em",
        paddingLeft: "".concat((.32 * B).toFixed(3), "em")
      },
      children: c.kicker.map((e, t) => R(e, "kicker", t < c.kicker.length - 1))
    }), p.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: p.map((e, t) => R(e, "hero", t < p.length - 1))
    }), c.tail.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        alignSelf: "flex-end",
        marginTop: "-1.05em",
        marginRight: "-0.4em",
        position: "relative",
        zIndex: 1,
        transform: "rotate(-4deg)",
        transformOrigin: "right center"
      },
      children: c.tail.map((e, t) => R(e, "tail", t < c.tail.length - 1))
    })]
  });
}
