/**
 * WhiteStair production renderer branch: dynPoster
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1160555-1166635
 * Condition: b.dynPoster
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.dynPoster) {
  var se;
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
  const l = hn.cC.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, hn.rU)(0),
    u = (0, hn.FY)(l, a, (0, hn.hi)(t, _d, a.length)).slots,
    c = b.posterHeroColor || hn.Xp,
    d = b.posterSubColor || hn.lE,
    p = b.posterBoxColor || hn.Kp,
    D = b.posterBoxTextColor || (0, hn.pG)(p),
    h = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    F = h[0] || hn.lV,
    g = h[1] || hn.D6,
    x = ka.width || 360,
    C = ka.height || 640,
    A = "drop-shadow(0 0.06em 0.16em rgba(0,0,0,0.65))",
    E = e => {
      const t = String(e),
        n = (b.textCase || "none").toLowerCase();
      return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
    },
    v = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    k = e => Math.max(0, Number(null === e || void 0 === e ? void 0 : e.start) - n) || 0,
    B = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (se = Qi.current) || void 0 === se ? void 0 : se.currentTime) || 0,
    S = function (e, a) {
      var l, u;
      let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if (!e) return null;
      const p = v(e),
        h = "".concat(t, ":").concat(p),
        f = _d[h] || null,
        b = f && "number" === typeof f.sizeMul && f.sizeMul > 0 ? f.sizeMul : 1,
        k = "hero" === a ? String(null !== (l = e.word) && void 0 !== l ? l : "").toUpperCase() : E(null !== (u = e.word) && void 0 !== u ? u : ""),
        B = w(k, h, f, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, f && f.transition),
        S = i && (op === h || lp.includes(h)),
        j = f && "number" === typeof f.scale ? f.scale : 1,
        M = f && "number" === typeof f.dx ? f.dx : 0,
        T = f && "number" === typeof f.dy ? f.dy : 0,
        I = Number(s.delay) || 0,
        z = Number.isFinite(Number(s.seek)) ? Number(s.seek) : I,
        W = f && f.color || ("hero" === a ? c : "boxed" === a ? D : d),
        L = f && f.fontFamily || ("hero" === a ? F : "boxed" === a ? hn.KZ : g),
        P = s.anim || ("hero" === a ? hn.rs : "boxed" === a ? hn.Vu : hn.Wq);
      return (0, m.jsxs)("span", {
        "data-solo-key": h,
        "data-bp-unit": "1",
        "data-bp-main": "hero" === a ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, h) : void 0,
        onTouchStart: i ? e => Qy(e, h) : void 0,
        style: (0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline"
        }, f && f.textCase ? {
          textTransform: "none" === f.textCase ? "none" : f.textCase
        } : null), {}, {
          transform: "translate(".concat(M / 100 * x, "px, ").concat(T / 100 * C, "px) scale(").concat(j, ") rotate(").concat(f && "number" === typeof f.rotation ? f.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }),
        children: [B, !B && (0, m.jsx)("span", {
          className: "word-span ".concat(P),
          style: (0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)("'".concat(L, "', sans-serif"), e.word),
            fontWeight: "hero" === a ? 400 : "boxed" === a ? hn.vW : hn.Oz,
            fontSize: "".concat(b, "em"),
            letterSpacing: "hero" === a ? "0.005em" : "-0.02em",
            lineHeight: "hero" === a ? .9 : 1.1,
            color: W,
            WebkitTextFillColor: W,
            whiteSpace: "nowrap"
          }, "boxed" === a ? null : {
            filter: A
          }), {}, {
            animationDelay: "".concat(pa.current ? z : I, "s")
          }, y(z)),
          children: k
        }), S && op === h && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, h),
          onTouchStart: e => Vy(e, h),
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
      }, h);
    },
    j = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!e.length) return null;
      const n = (0, hn.sU)(e),
        o = (hn.pV - 1) / 2 * .9 + .05;
      return (0, m.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap",
          fontSize: "".concat(n, "em"),
          lineHeight: .9,
          padding: "".concat(o, "em 0")
        },
        children: (0, m.jsx)("span", {
          style: {
            display: "inline-block",
            transform: "scaleY(".concat(hn.pV, ")"),
            transformOrigin: "50% 50%"
          },
          children: e.map((e, n) => 0 === n ? S(e, "hero", t || {
            delay: k(e)
          }) : [" ", S(e, "hero", t || {
            delay: k(e)
          })])
        })
      });
    },
    M = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hn.Wq;
      return e.length ? (0, m.jsx)("span", {
        style: {
          display: "flex",
          justifyContent: e.length > 1 ? "space-between" : "center",
          gap: "0.6em",
          width: "100%",
          fontSize: "".concat(hn.Ex, "em"),
          lineHeight: 1.1,
          marginTop: "".concat(t, "em"),
          marginBottom: "".concat(n, "em"),
          whiteSpace: "nowrap"
        },
        children: e.map(e => S(e, "sub", {
          delay: k(e),
          anim: o
        }))
      }) : null;
    },
    T = (e, t) => {
      if (!e.length) return null;
      const n = k(e[0]);
      return (0, m.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center"
        },
        children: (0, m.jsxs)("span", {
          style: {
            display: "inline-block",
            position: "relative",
            fontSize: "".concat(t, "em"),
            padding: "".concat(hn.l7, "em ").concat(hn.k2, "em"),
            lineHeight: 1.1,
            whiteSpace: "nowrap"
          },
          children: [(0, m.jsx)("span", {
            "aria-hidden": "true",
            className: hn.AK,
            style: (0, o.A)({
              position: "absolute",
              inset: 0,
              background: p,
              animationDelay: "".concat(n, "s")
            }, y(n))
          }), (0, m.jsx)("span", {
            style: {
              position: "relative",
              display: "inline-block"
            },
            children: e.map((e, t) => {
              const o = Math.max(n + .08, k(e));
              return 0 === t ? S(e, "boxed", {
                delay: o
              }) : [" ", S(e, "boxed", {
                delay: o
              })];
            })
          })]
        })
      });
    };
  return (0, m.jsxs)("span", {
    className: "poster-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "stretch",
      textAlign: "center",
      lineHeight: 1
    },
    children: [2 === l && T(u.box || [], hn.Rg), (1 === l || 3 === l) && M(u.top || [], 0, .1, hn.Wq), (1 === l || 4 === l) && j(u.hero || []), 3 === l && (() => {
      const e = u.hero || [],
        t = (0, hn.kV)(B, e),
        n = t >= 0 ? e[t] : null;
      return n ? (0, m.jsx)("span", {
        style: {
          display: "block"
        },
        children: j([n], (0, o.A)({
          delay: 0,
          seek: k(n)
        }, t > 0 ? {
          anim: "poster-still"
        } : null))
      }, "pdrot_".concat(t)) : null;
    })(), 1 === l && M(u.bottom || [], .1, 0, hn.IE), 4 === l && (0, m.jsx)("span", {
      style: {
        display: "block",
        marginTop: "0.15em"
      },
      children: T(u.box || [], hn.pW)
    })]
  }, "".concat(t, "_pd").concat(l));
}
