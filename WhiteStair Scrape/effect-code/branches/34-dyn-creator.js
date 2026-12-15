/**
 * WhiteStair production renderer branch: dynCreator
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1153992-1160555
 * Condition: b.dynCreator
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.dynCreator) {
  var ue;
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
  const l = pn.n2.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, pn.PF)(0),
    u = (0, pn.hn)(l, a).slots,
    c = (0, dn.lb)(b.dynCreatorGradFrom, b.dynCreatorGradTo, b.dynCreatorColor || pn.rX),
    d = c.from,
    p = c.to,
    D = b.dynCreatorSubColor || pn.WY,
    h = (0, dn.EH)(d, p),
    F = (0, dn.i4)(d, p),
    g = (0, dn.JC)(d, p),
    x = (0, dn.ul)(d, p),
    C = (0, dn.Y3)(D, h),
    A = (0, dn.wq)(D, h),
    E = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    v = E[0] || dn.jh,
    k = E[1] || dn.i9,
    B = E[2] || pn.HP,
    S = ka.width || 360,
    j = ka.height || 640,
    M = e => "head" === e ? 0 : "script" === e || "scriptMain" === e ? 1 : 2,
    T = e => 0 === e ? rs(b, 0, "none") || "none" : String(Array.isArray(b.lineCases) && b.lineCases[e] || "none").toLowerCase(),
    I = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      const n = String(e),
        o = T(t);
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    z = e => (0, dn.yY)(T(e)),
    W = z(0),
    L = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (ue = Qi.current) || void 0 === ue ? void 0 : ue.currentTime) || 0,
    P = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    N = function (e, a) {
      var l;
      let u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if (!e) return null;
      const s = P(e),
        c = "".concat(t, ":").concat(s),
        d = _d[c] || null,
        p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
        f = M(a),
        E = d && d.textCase ? null : {
          textTransform: z(f) ? "capitalize" : "none"
        },
        T = w(I(null !== (l = null === e || void 0 === e ? void 0 : e.word) && void 0 !== l ? l : e, f), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, d && d.transition),
        W = i && (op === c || lp.includes(c)),
        L = d && "number" === typeof d.scale ? d.scale : 1,
        N = d && "number" === typeof d.dx ? d.dx : 0,
        R = d && "number" === typeof d.dy ? d.dy : 0,
        O = Number(u.delay) || 0,
        _ = "head" === a || "scriptMain" === a,
        H = "head" === a ? {
          fontFamily: (0, It.oc)("'".concat(d && d.fontFamily || v, "', sans-serif"), e.word),
          fontWeight: b.fontWeight || dn.WI,
          letterSpacing: dn.TN
        } : "scriptMain" === a || "script" === a ? {
          fontFamily: (0, It.oc)("'".concat(d && d.fontFamily || k, "', cursive"), e.word),
          fontWeight: dn.Ly
        } : {
          fontFamily: (0, It.oc)("'".concat(d && d.fontFamily || B, "', sans-serif"), e.word),
          fontWeight: pn.mw,
          letterSpacing: pn.lS
        },
        G = _ ? (0, o.A)((0, o.A)({
          backgroundImage: F,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent"
        }, pa.current ? {
          filter: x
        } : {
          textShadow: g
        }), (0, dn.kB)("scriptMain" === a ? pn.uD : pn.V7)) : (() => {
          const e = d && d.color || ("script" === a ? D : pn.JZ),
            t = "script" === a && d && d.color;
          return (0, o.A)({
            color: e,
            WebkitTextFillColor: e
          }, "script" === a ? pa.current ? {
            filter: t ? (0, dn.wq)(e, h) : A
          } : {
            textShadow: t ? (0, dn.Y3)(e, h) : C
          } : null);
        })(),
        U = (0, m.jsx)("span", {
          className: "word-span",
          style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            fontSize: "".concat((u.sizeEm || 1) * p, "em"),
            lineHeight: pn.nT,
            animationDelay: "".concat(O, "s")
          }, H), G), E), y(O)),
          children: I(e.word, f)
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        "data-bp-main": "head" === a || "scriptMain" === a ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, c) : void 0,
        onTouchStart: i ? e => Qy(e, c) : void 0,
        style: (0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline"
        }, d && d.textCase ? {
          textTransform: "none" === d.textCase ? "none" : d.textCase
        } : null), {}, {
          transform: "translate(".concat(N / 100 * S, "px, ").concat(R / 100 * j, "px) scale(").concat(L, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: W ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }),
        children: [T || U, W && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, c),
          onTouchStart: e => Vy(e, c),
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
      }, c);
    },
    R = e => {
      const t = Number(null === e || void 0 === e ? void 0 : e.start);
      return Number.isFinite(t) ? Math.max(0, t - n) : 0;
    },
    O = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      return (e || []).map((e, i) => {
        const a = r ? (0, o.A)((0, o.A)({}, n), r(e, i)) : n;
        return 0 === i ? N(e, t, a) : [" ", N(e, t, a)];
      });
    },
    _ = (e, t) => (0, m.jsx)("span", {
      className: "creator-dyn-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: pn.nT
      },
      children: e
    }, t);
  if (3 === l) {
    const e = u.carousel || [],
      o = (0, pn.SA)(L, e, n),
      r = o >= 0 ? e[o] : null;
    return _((0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: N(r, "thin", {
        sizeEm: pn.Ei
      })
    }), "".concat(t, "_l3_").concat(o));
  }
  if (2 === l) {
    const e = R,
      n = u.line1 || [],
      o = u.main || [],
      r = u.line3 || [];
    return _((0, m.jsxs)(m.Fragment, {
      children: [n.length > 0 && (0, m.jsx)("span", {
        className: pn.W8,
        style: {
          display: "block",
          whiteSpace: "nowrap",
          lineHeight: 0
        },
        children: O(n, "thin", {
          sizeEm: pn.Kf
        }, t => ({
          delay: e(t)
        }))
      }), o.length > 0 && (0, m.jsx)("span", {
        className: pn.v6,
        style: {
          display: "block",
          whiteSpace: "nowrap",
          lineHeight: 0,
          marginTop: "".concat(pn.UN, "em"),
          wordSpacing: "".concat(pn.aG, "em")
        },
        children: O(o, "scriptMain", {
          sizeEm: pn.$5
        }, t => ({
          delay: e(t)
        }))
      }), r.length > 0 && (0, m.jsx)("span", {
        className: pn.eR,
        style: {
          display: "block",
          whiteSpace: "nowrap",
          lineHeight: 0,
          marginTop: "".concat(pn.sU, "em"),
          wordSpacing: "".concat(pn.qK, "em")
        },
        children: O(r, "thin", {
          sizeEm: pn.Kf
        }, t => ({
          delay: e(t)
        }))
      })]
    }), "".concat(t, "_l2"));
  }
  const H = u.line1 || [],
    G = u.line2 || [],
    U = (0, dn.a_)(H.map(e => I(e.word)), W),
    Z = H.map(e => I(e.word)).map(e => W ? e.replace(/\b\w/g, e => e.toUpperCase()) : e).join(" ");
  return _((0, m.jsxs)(m.Fragment, {
    children: [H.length > 0 && (0, m.jsx)("span", {
      className: pn.aL,
      style: {
        display: "block",
        whiteSpace: "nowrap",
        lineHeight: dn.Ik,
        marginBottom: "".concat((0, dn.sP)(Z), "em"),
        position: "relative",
        zIndex: 2
      },
      children: O(H, "head", {
        sizeEm: U
      }, e => ({
        delay: R(e)
      }))
    }), G.length > 0 && (0, m.jsx)("span", {
      className: pn.hW,
      style: {
        display: "block",
        whiteSpace: "nowrap",
        lineHeight: dn.Ik,
        marginTop: "".concat(dn.fZ, "em"),
        position: "relative",
        zIndex: 1
      },
      children: O(G, "script", {
        sizeEm: dn.l2
      }, e => ({
        delay: R(e)
      }))
    })]
  }), "".concat(t, "_l").concat(l));
}
