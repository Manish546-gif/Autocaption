/**
 * WhiteStair reference source extracted from:
 * https://whitestair.com/static/js/app.69c28a9a.chunk.js
 * Webpack module: 7038
 * Generated: 2026-12-15T11:53:37.910Z
 *
 * This is de-minified reference code. Production names remain minified because the
 * deployed site does not publish source maps. Review licensing before redistribution.
 * Extract: Dy, the production caption renderer. It contains every template-specific branch.
 */

const Dy = function (e) {
  var t, n, i, a;
  let u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
  if (!e) return null;
  const s = u ? u.block : Xx || Lm.current,
    c = u ? u.settings : zF,
    d = u ? u.transition : _m,
    p = u ? u.wordByWord : qm,
    D = u ? u.captionScale : Ux,
    h = u ? {
      current: u.block
    } : Lm,
    F = u ? u.transitionAssignments || {} : Ep,
    f = !!u && !u.overlayEditable,
    g = pa.current && !(null !== u && void 0 !== u && u.isOverlay),
    x = g ? Math.max(0, oa - (null !== (t = null === s || void 0 === s ? void 0 : s.start) && void 0 !== t ? t : 0)) : 0,
    y = e => g ? {
      "--cap-delay": "".concat(e - x, "s")
    } : null,
    C = (null === s || void 0 === s ? void 0 : s.theme) || null || c || {},
    b = (0, o.A)((0, o.A)({}, (0, Fe.gh)(C.id) || {}), Object.fromEntries(Object.entries(C).filter(e => null !== (0, l.A)(e, 2)[1]))),
    E = (e, t, n, r, i) => i ? (0, m.jsx)("span", {
      className: "char-span",
      style: (0, o.A)((0, o.A)({}, i), {}, {
        animationDelay: "".concat(t, "s")
      }, g ? {
        "--cap-delay": "".concat(r - oa, "s")
      } : null),
      children: String(e)
    }) : (0, Te.p$)(String(e)).map((e, i) => (0, m.jsx)("span", {
      className: "char-span",
      style: (0, o.A)({
        animationDelay: "".concat(t + i * n, "s")
      }, g ? {
        "--cap-delay": "".concat(r + i * n - oa, "s")
      } : null),
      children: e
    }, i)),
    v = e => e && e.backgroundImage && "none" !== e.backgroundImage ? {
      backgroundImage: e.backgroundImage,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    } : null,
    w = (e, t, n, r, i, a) => {
      var l, c;
      const d = n && n.themeId && n.themeId !== b.id ? (0, Fe.gh)(n.themeId) : null;
      if (!d) return null;
      const p = Nc((0, o.A)((0, o.A)({}, d), n.themeOverrides || {}), n.textCase);
      let D = [{
          word: e,
          start: r,
          end: i
        }],
        h = e;
      const F = n && n.groupId;
      if (F) {
        const e = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
          n = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : [],
          o = n.map((e, t) => t).filter(t => {
            var n;
            return (null === (n = _d["".concat(e, ":").concat(t)]) || void 0 === n ? void 0 : n.groupId) === F;
          });
        if (o.length > 1) {
          if ("".concat(e, ":").concat(o[0]) !== t) return (0, m.jsx)("span", {
            style: {
              display: "none"
            }
          });
          D = o.map(e => {
            var t, o, a, l, u;
            return {
              word: String((null === (t = n[e]) || void 0 === t ? void 0 : t.word) || ""),
              start: null !== (o = null === (a = n[e]) || void 0 === a ? void 0 : a.start) && void 0 !== o ? o : r,
              end: null !== (l = null === (u = n[e]) || void 0 === u ? void 0 : u.end) && void 0 !== l ? l : i
            };
          }), h = D.map(e => e.word).join(" ");
        }
      }
      const f = null !== (l = null === n || void 0 === n ? void 0 : n.mainWordRange) && void 0 !== l ? l : null === n || void 0 === n ? void 0 : n.mainWordIdx,
        g = Rc(p, f),
        x = a || "pop-in",
        y = Number(null === s || void 0 === s ? void 0 : s.start),
        C = Number(null === s || void 0 === s ? void 0 : s.end),
        A = Uc(g) ? Number(null === (c = D[0]) || void 0 === c ? void 0 : c.start) : NaN,
        E = !(Number.isFinite(A) && Number.isFinite(y) && A > y + .001) || oa + .001 >= A,
        v = Number.isFinite(y) ? y : r,
        w = Number.isFinite(C) ? C : i,
        k = {
          block: {
            blockId: "".concat((null === s || void 0 === s ? void 0 : s.blockId) || "none", "_pw").concat(t),
            start: v,
            end: w,
            lineWords: qc(g, D, f),
            captionPos: {
              x: 50,
              y: 50
            },
            captionScale: 1
          },
          settings: g,
          transition: (0, Te.A5)(x),
          wordByWord: !0,
          captionScale: 1,
          focused: !1,
          transitionAssignments: {},
          isOverlay: !0 === (null === u || void 0 === u ? void 0 : u.isOverlay)
        };
      return (0, m.jsx)("span", {
        className: "pw-crisp",
        style: {
          fontFamily: (0, It.oc)(g.fontFamily, h, b.fontFamily),
          color: g.color || void 0,
          WebkitTextFillColor: "currentcolor",
          textShadow: "none",
          WebkitTextStroke: "0"
        },
        children: (0, m.jsx)("span", {
          style: E ? void 0 : {
            visibility: "hidden"
          },
          children: hy.current ? hy.current(Zc(g, D, f), k) : h
        }, E ? "pw-in" : "pw-pre")
      });
    };
  if (b.noCaption || "no-caption" === C.id || "no-caption" === (null === s || void 0 === s ? void 0 : s.themeId)) {
    return !u && !Ji && !pa.current && jl ? (0, m.jsx)("span", {
      style: {
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "12px",
        fontWeight: 600,
        letterSpacing: "0.04em",
        opacity: .85
      },
      children: "No caption"
    }) : null;
  }
  const k = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (n = h.current) || void 0 === n ? void 0 : n.blockId) || "none",
    B = (0, Te.Lr)(null === d || void 0 === d ? void 0 : d.id),
    S = B ? We(B) : Lp[k];
  if (!u && (0, Te.Q9)(null === d || void 0 === d ? void 0 : d.id) && Cs(b) && Array.isArray(S) && S.length > 1) {
    const t = k,
      n = ka.width || 360,
      o = ka.height || 640,
      r = ze(S, n, o),
      i = Ie(r),
      a = "capPath_".concat(t).concat(B ? "_".concat(B) : ""),
      l = B ? 1 : .6 * (D || 1);
    let u = Math.max(10, Math.round((b.fontSize || 36) * l * Math.min(1, n / 340)));
    const c = b.color || "#FFFFFF",
      d = b.fontFamily || "Arial",
      p = e => {
        const t = b.textCase;
        return "uppercase" === t ? e.toUpperCase() : "lowercase" === t ? e.toLowerCase() : e;
      },
      h = (null === s || void 0 === s ? void 0 : s.start) || 0,
      F = (null === s || void 0 === s ? void 0 : s.end) || h + 2;
    let f = [];
    const g = null === s || void 0 === s ? void 0 : s.lineWords;
    if (Array.isArray(g) && g.length ? g.forEach(e => (e || []).forEach(e => f.push(e))) : Array.isArray(null === s || void 0 === s ? void 0 : s.words) && s.words.length && (f = s.words.slice()), !f.length) {
      const t = String(e).split(/\s+/).filter(Boolean),
        n = t.length ? (F - h) / t.length : 0;
      f = t.map((e, t) => ({
        word: e,
        start: h + t * n
      }));
    }
    const x = B ? "middle" : "start",
      y = B ? "50%" : .4 * u;
    if (B) {
      const e = f.map(e => {
          var t, n;
          return p(String(null !== (t = null !== (n = null === e || void 0 === e ? void 0 : e.word) && void 0 !== n ? n : null === e || void 0 === e ? void 0 : e.text) && void 0 !== t ? t : ""));
        }).join(" "),
        t = f.reduce((e, t) => {
          var n, o;
          return e + String(null !== (n = null !== (o = null === t || void 0 === t ? void 0 : t.word) && void 0 !== o ? o : null === t || void 0 === t ? void 0 : t.text) && void 0 !== n ? n : "").length + 1;
        }, -1),
        n = ((e, t) => {
          const n = "".concat(t, "\0").concat(e),
            o = cc.get(n);
          if (void 0 !== o) return o;
          let r = 0;
          try {
            dc || "undefined" === typeof document || (dc = document.createElement("canvas").getContext("2d")), dc && (dc.font = t, r = dc.measureText(e).width || 0);
          } catch (i) {
            r = 0;
          }
          return ("undefined" === typeof document || !document.fonts || "loaded" === document.fonts.status) && cc.set(n, r), r;
        })(e, "700 ".concat(u, "px ").concat(d)),
        o = Math.max(Math.max(0, t) * u * .52, n),
        i = .94 * (e => {
          if (!e || e.length < 2) return 0;
          let t = 0;
          for (let n = 1; n < e.length; n++) {
            const o = e[n].x - e[n - 1].x,
              r = e[n].y - e[n - 1].y;
            t += Math.hypot(o, r);
          }
          return t;
        })(r);
      o > i && o > 0 && (u = Math.max(10, Math.floor(u * (i / o))));
    }
    return (0, m.jsxs)("svg", {
      "data-drawn-path": "1",
      width: n,
      height: o,
      viewBox: "0 0 ".concat(n, " ").concat(o),
      style: {
        position: "absolute",
        inset: 0,
        overflow: "visible",
        pointerEvents: "none"
      },
      children: [(0, m.jsx)("defs", {
        children: (0, m.jsx)("path", {
          id: a,
          d: i,
          fill: "none"
        })
      }), (0, m.jsx)("text", {
        fill: c,
        fontFamily: d,
        fontSize: u,
        fontWeight: 700,
        dominantBaseline: "middle",
        textAnchor: x,
        style: {
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.55))"
        },
        children: (0, m.jsx)("textPath", {
          href: "#".concat(a),
          startOffset: y,
          children: f.map((e, t) => {
            var n, o;
            const r = e && Number.isFinite(e.start) ? e.start : h,
              i = oa >= r - 1e-4,
              a = p(String(null !== (n = null !== (o = null === e || void 0 === e ? void 0 : e.word) && void 0 !== o ? o : null === e || void 0 === e ? void 0 : e.text) && void 0 !== n ? n : ""));
            return (0, m.jsxs)("tspan", {
              opacity: i ? 1 : 0,
              children: [t > 0 ? " " : "", a]
            }, "dp_".concat(t));
          })
        })
      })]
    });
  }
  const j = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (i = h.current) || void 0 === i ? void 0 : i.blockId) || "none",
    M = !(!d || "default" === d.id || !d.cssClass),
    T = e => {
      if (!M || b.disableTransitions) return e;
      const t = "".concat(j, "_").concat(d.id);
      return (0, m.jsx)("span", {
        className: d.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, m.jsx)("span", {
          className: "block-anim-target",
          style: (0, o.A)({
            display: "inline-block"
          }, y(0)),
          children: e
        })
      }, t);
    },
    I = (null === s || void 0 === s ? void 0 : s.start) || 0,
    z = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    W = p && M && !b.disableTransitions && z,
    L = M && !b.disableTransitions && "char" === (null === d || void 0 === d ? void 0 : d.type),
    P = M && !b.disableTransitions && "char" !== (null === d || void 0 === d ? void 0 : d.type) && W,
    N = {
      n: 0
    },
    R = {
      n: 0
    },
    O = (null === d || void 0 === d ? void 0 : d.delayBase) || .04,
    _ = (null === d || void 0 === d ? void 0 : d.delayBase) || .06,
    H = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "w",
        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      if (L) return function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "c",
          r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        return (0, Te.p$)(String(e)).map((e, i) => {
          const a = N.n++ * O;
          return (0, m.jsx)("span", {
            className: "char-span",
            style: (0, o.A)((0, o.A)({}, r), {}, {
              animationDelay: "".concat(a, "s")
            }, y(a)),
            children: e
          }, "".concat(n, "_").concat(t, "_").concat(i));
        });
      }(e, t, n, r);
      if (!P) return e;
      const i = W && z ? z[t] || [] : null,
        a = String(e).split(/\s+/).filter(Boolean);
      return a.length ? a.map((e, l) => {
        const u = i && i[l],
          s = u ? Math.max(0, u.start - I) : R.n * _;
        return R.n += 1, (0, m.jsxs)("span", {
          className: "word-span",
          style: (0, o.A)((0, o.A)({}, r), {}, {
            fontSize: kc(b, t),
            animationDelay: "".concat(s, "s")
          }, y(s)),
          children: [e, l < a.length - 1 ? " " : ""]
        }, "".concat(n, "_").concat(t, "_").concat(l));
      }) : e;
    },
    G = e => L || P ? (0, m.jsx)("span", {
      className: d.cssClass,
      style: {
        display: "inline"
      },
      children: e
    }, "".concat(j, "_").concat(d.id, "_u")) : T(e),
    U = function (e, t, n) {
      const r = kc(b, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
      return r && (t = (0, o.A)((0, o.A)({}, t), {}, {
        fontSize: r
      })), !M || b.disableTransitions ? (0, m.jsx)("span", {
        style: t,
        children: e
      }, n) : (0, m.jsx)("span", {
        className: d.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, m.jsx)("span", {
          className: "block-anim-target",
          style: (0, o.A)((0, o.A)({}, t), y(0)),
          children: e
        })
      }, "".concat(j, "_").concat(d.id, "_").concat(n));
    },
    Z = (L || W) && "anim-blur" !== (null === d || void 0 === d ? void 0 : d.cssClass),
    q = t => (0, o.A)((0, o.A)({
      backgroundImage: t.backgroundImage,
      backgroundColor: "transparent",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    }, t.textShadow ? {
      textShadow: t.textShadow
    } : {}), (0, zt.Xr)(e));
  if (!f && null !== s && void 0 !== s && s.blockId && yc(b) && !b.disableTransitions) return function () {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      i = !Ji && !pa.current,
      a = ka.width || 360,
      l = ka.height || 640,
      u = b.color || "#FFFFFF",
      c = String(e).split("\n").map(e => e.replace(/\r/g, "")),
      D = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      h = (p || !!b.handwritten) && D && void 0 !== (null === s || void 0 === s ? void 0 : s.start),
      F = d && "default" !== d.id && d.cssClass ? d : null,
      f = b.line2Style || null,
      g = Array.isArray(b.lineFonts) ? b.lineFonts : null,
      x = b.handwritten ? (0, Cn.hC)(c.flatMap(e => e.split(/\s+/).filter(Boolean)), t, _d) : null,
      C = !!b.bubble,
      A = !!b.tornPaper,
      E = C || A,
      v = b.textCase || (C ? "capitalize" : "none"),
      w = e => "uppercase" === v ? e.toUpperCase() : "lowercase" === v ? e.toLowerCase() : "capitalize" === v ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e;
    let k = "all";
    const B = (e, t, n) => C ? (0, m.jsx)(Sn.Ty, {
        text: e,
        fillColor: t,
        outlineColor: (0, Fe.h3)(b),
        textCase: "none"
      }) : (0, m.jsx)(yn.eY, {
        text: e,
        fontFamily: n || b.fontFamily || "Archivo Black",
        fillColor: t,
        paperColor: b.tornPaperColor || yn.Ph,
        shadowColor: b.tornShadowColor || yn.Xt,
        textCase: "none",
        layer: k,
        castShadow: "all" === k
      }),
      S = t => {
        const n = (0, zt.Xr)(e);
        if (b.shineColors) {
          const e = !(null === f || void 0 === f || !f.shineColors);
          return e && 0 === t ? {
            color: u,
            WebkitTextFillColor: u
          } : (0, o.A)((0, o.A)({}, (e => ({
            backgroundImage: "linear-gradient(105deg, ".concat(e.base, " 0%, ").concat(e.base, " 32%, ").concat(e.shine, " 42%, ").concat(e.base, " 52%, ").concat(e.base, " 82%, ").concat(e.shine, " 92%, ").concat(e.base, " 100%)"),
            backgroundColor: "transparent",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            textShadow: "0 0 8px ".concat(e.glow, ", 0 0 20px ").concat(e.glow)
          }))(e ? f.shineColors : b.shineColors)), n);
        }
        if (b.fusionColors) {
          const e = !(null === f || void 0 === f || !f.fusionColors);
          return e && 0 === t ? {
            color: u,
            WebkitTextFillColor: u
          } : (0, o.A)((0, o.A)({}, $c(e ? f.fusionColors : b.fusionColors)), n);
        }
        if (Array.isArray(b.gradientColors) && b.gradientColors.length >= 2 && !f) return (0, o.A)((0, o.A)({}, (e => {
          const t = e.gradientColors || [],
            n = "vertical" === e.gradientDirection ? "180deg" : "90deg",
            r = e.glowEffect ? e.glowColor || t[0] : null;
          return (0, o.A)({
            backgroundImage: "linear-gradient(".concat(n, ", ").concat(t.join(", "), ")"),
            backgroundColor: "transparent",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          }, r ? {
            textShadow: "0 0 8px ".concat(r, ", 0 0 18px ").concat(r)
          } : {});
        })(b)), n);
        if (f && t > 0) {
          const e = f.color || u;
          let t = {
            color: e,
            WebkitTextFillColor: e,
            textTransform: f.textCase || f.textTransform || void 0
          };
          if (f.textShadow) if (pa.current) {
            const e = Vs(f.textShadow);
            e && (t = (0, o.A)((0, o.A)({}, t), {}, {
              filter: e,
              display: "inline-block"
            }));
          } else t = (0, o.A)((0, o.A)({}, t), {}, {
            textShadow: f.textShadow
          });
          return t;
        }
        return {
          color: u,
          WebkitTextFillColor: u
        };
      };
    let j = 0,
      M = 0;
    const T = (e, t, n, r) => {
        if (n && "char" === n.type) {
          const t = n.delayBase || .04;
          return (0, m.jsx)("span", {
            className: n.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, Te.p$)(e).map((e, n) => {
              const i = M++ * t;
              return (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)((0, o.A)({}, r), {}, {
                  animationDelay: "".concat(i, "s")
                }, y(i)),
                children: e
              }, n);
            })
          });
        }
        return n ? (0, m.jsx)("span", {
          className: n.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)({}, r), {}, {
              display: "inline-block",
              animationDelay: "".concat(t, "s")
            }, y(t)),
            children: e
          })
        }) : (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)({}, r), {}, {
            display: "inline-block"
          }),
          children: e
        });
      },
      I = (e, t, n, r, i) => {
        const a = w(e);
        if (n && "char" === n.type) {
          const e = n.delayBase || .04,
            t = A ? "0.2em" : "0em";
          return (0, m.jsx)("span", {
            className: n.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, Te.p$)(a).map((n, a) => {
              const l = M++ * e;
              return " " === n ? (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  display: "inline-block",
                  width: A ? "0.25em" : "0.32em",
                  animationDelay: "".concat(l, "s")
                }, y(l))
              }, a) : (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  display: "inline-block",
                  verticalAlign: "baseline",
                  marginLeft: t,
                  marginRight: t,
                  animationDelay: "".concat(l, "s")
                }, y(l)),
                children: B(n, r, i)
              }, a);
            })
          });
        }
        return n ? (0, m.jsx)("span", {
          className: n.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(t, "s")
            }, y(t)),
            children: B(a, r, i)
          })
        }) : B(a, r, i);
      },
      z = function (e, r) {
        const d = "paper" === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "all"),
          p = String(e).split(/\s+/).filter(Boolean),
          C = D && D[r] || [],
          A = [];
        return p.forEach((e, n) => {
          var o;
          let i = n;
          for (let t = 0; t < r; t += 1) i += String(c[t]).split(/\s+/).filter(Boolean).length;
          const a = "".concat(t, ":").concat(i),
            l = null === (o = _d[a]) || void 0 === o ? void 0 : o.groupId,
            u = A[A.length - 1];
          l && u && u.gid === l ? (u.words.push(e), u.keys.push(a), u.timings.push(C[n] || null)) : A.push({
            gid: l,
            words: [e],
            keys: [a],
            timings: [C[n] || null],
            first: n
          });
        }), A.map((e, c) => {
          var p;
          const D = e.keys[0],
            C = e.words.join(" "),
            v = Number(String(D).slice(String(D).lastIndexOf(":") + 1)),
            w = _d[D] || null,
            k = i && e.keys.some(e => e === op || lp.includes(e)),
            B = i && e.keys.includes(op),
            M = e.timings[0],
            z = e.timings[e.timings.length - 1];
          let W;
          W = h && M ? Math.max(0, M.start - n) : j * ((null === F || void 0 === F ? void 0 : F.delayBase) || .06), j += e.words.length;
          let L = F;
          if (w && void 0 !== w.transition) if (w.transition && "none" !== w.transition && "default" !== w.transition) {
            const e = (0, Te.A5)(w.transition);
            L = e && e.cssClass ? e : null;
          } else L = null;
          const P = w && "number" === typeof w.scale ? w.scale : 1,
            N = w && "number" === typeof w.rotation ? w.rotation : 0,
            R = w && "number" === typeof w.dx ? w.dx : 0,
            O = w && "number" === typeof w.dy ? w.dy : 0,
            _ = "translate(".concat(R / 100 * a, "px, ").concat(O / 100 * l, "px) scale(").concat(P, ") rotate(").concat(N, "deg)"),
            H = g && g[r] || (f && r > 0 ? f.fontFamily : void 0) || void 0,
            G = w && w.fontFamily || H || void 0;
          let U = w && w.color ? {
            color: w.color,
            WebkitTextFillColor: w.color
          } : S(r);
          U = (0, o.A)((0, o.A)({}, U), {}, {
            fontFamily: (0, It.oc)(G, C, b.fontFamily)
          });
          const Z = kc(b, r);
          let q;
          Z && (U = (0, o.A)((0, o.A)({}, U), {}, {
            fontSize: Z
          }));
          const Y = w && w.themeId && w.themeId !== b.id ? (0, Fe.gh)(w.themeId) : null,
            K = Y ? Nc(Rc((0, o.A)((0, o.A)({}, Y), w.themeOverrides || {}), null !== (p = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== p ? p : null === w || void 0 === w ? void 0 : w.mainWordIdx), null === w || void 0 === w ? void 0 : w.textCase) : null;
          if (w && w.alive) {
            const e = Ji || pa.current ? Math.floor(Math.max(0, oa - n) / ed) % Jc.length : sD % Jc.length;
            q = (0, m.jsxs)("span", {
              style: {
                position: "relative",
                display: "inline-block"
              },
              children: [(0, m.jsx)("span", {
                "aria-hidden": "true",
                style: {
                  visibility: "hidden",
                  display: "inline-block",
                  whiteSpace: "nowrap"
                },
                children: C
              }), (0, m.jsx)("span", {
                style: (0, o.A)((0, o.A)({
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                  transform: _,
                  transformOrigin: "center center"
                }, U), {}, {
                  fontFamily: (0, It.oc)("'".concat(Jc[e], "'"), C)
                }),
                children: C
              })]
            });
          } else if (K) {
            var Q, X, V, $, J, ee;
            const o = null !== (Q = M && M.start) && void 0 !== Q ? Q : n,
              r = null !== (X = z && z.end) && void 0 !== X ? X : null !== (V = null === s || void 0 === s ? void 0 : s.end) && void 0 !== V ? V : n,
              i = e.words.map((t, n) => {
                var i, a;
                return {
                  word: t,
                  start: null !== (i = e.timings[n] && e.timings[n].start) && void 0 !== i ? i : o,
                  end: null !== (a = e.timings[n] && e.timings[n].end) && void 0 !== a ? a : r
                };
              }),
              a = Number(null === s || void 0 === s ? void 0 : s.start),
              l = Number(null === s || void 0 === s ? void 0 : s.end),
              u = Uc(K) ? Number(null === ($ = i[0]) || void 0 === $ ? void 0 : $.start) : NaN,
              c = !(Number.isFinite(u) && Number.isFinite(a) && u > a + .001) || oa + .001 >= u,
              d = {
                block: {
                  blockId: "".concat(t, "_pw").concat(v),
                  start: Number.isFinite(a) ? a : o,
                  end: Number.isFinite(l) ? l : r,
                  lineWords: qc(K, i, null !== (J = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== J ? J : null === w || void 0 === w ? void 0 : w.mainWordIdx),
                  captionPos: {
                    x: 50,
                    y: 50
                  },
                  captionScale: 1
                },
                settings: K,
                transition: (0, Te.A5)(L ? L.id : "pop-in"),
                wordByWord: !0,
                captionScale: 1,
                focused: !1,
                transitionAssignments: {},
                isOverlay: !1
              };
            q = (0, m.jsx)("span", {
              className: "pw-crisp",
              style: {
                fontFamily: (0, It.oc)(K.fontFamily, C, b.fontFamily),
                color: K.color || void 0,
                WebkitTextFillColor: "currentcolor",
                textShadow: "none",
                WebkitTextStroke: "0"
              },
              children: (0, m.jsx)("span", {
                style: c ? void 0 : {
                  visibility: "hidden"
                },
                children: hy.current ? hy.current(Zc(K, i, null !== (ee = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== ee ? ee : null === w || void 0 === w ? void 0 : w.mainWordIdx), d) : C
              }, c ? "pw-in" : "pw-pre")
            });
          } else if (E) q = I(C, W, L, w && w.color || u, G);else if (b.handwritten) {
            const e = (0, Cn.Hc)(b, w, x && x.has(v), "".concat(t, ":").concat(v), x);
            e.hwBold && (U = (0, o.A)((0, o.A)({}, U), {}, {
              WebkitTextStroke: "0.05em currentColor",
              paintOrder: "stroke fill",
              textShadow: "none"
            })), e.hwHighlight && (U = (0, o.A)((0, o.A)({}, U), {}, {
              textShadow: "none"
            })), q = (0, m.jsx)(Cn.Ay, {
              ov: e,
              markColor: w && w.hwMarkColor || b.handwrittenMarkColor || "#2f6bff",
              animate: !0,
              drawDelay: W,
              seek: y(W),
              children: T(C, W, L, U)
            }), L || (q = (0, m.jsx)("span", {
              className: "hw-pop",
              style: (0, o.A)({
                display: "inline-block",
                animationDelay: "".concat(W, "s")
              }, y(W)),
              children: q
            }));
          } else q = T(C, W, L, U);
          return (0, m.jsxs)("span", (0, o.A)((0, o.A)({}, d ? {
            "aria-hidden": "true"
          } : {
            "data-solo-key": D,
            "data-bp-main": f && r > 0 ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? t => Qy(t, D, e.keys) : void 0,
            onTouchStart: i ? t => Qy(t, D, e.keys) : void 0
          }), {}, {
            style: (0, o.A)((0, o.A)((0, o.A)({}, w && w.textCase ? {
              textTransform: "none" === w.textCase ? "none" : w.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative"
            }, e.keys.length > 1 ? {
              whiteSpace: "pre"
            } : null), {}, {
              touchAction: "none",
              fontFamily: (0, It.oc)(G, C, b.fontFamily),
              marginInlineEnd: c < A.length - 1 ? "".concat((0, zt.vL)(e.words[e.words.length - 1]), "em") : 0,
              transform: w && w.alive ? "none" : _,
              transformOrigin: "center center",
              cursor: i ? "move" : "default",
              touchAction: "none",
              outline: k && !d ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              zIndex: w ? 2 : 1,
              pointerEvents: i && !d ? "auto" : "none"
            }),
            children: [q, B && !d && (0, m.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => Vy(e, D),
              onTouchStart: e => Vy(e, D),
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
              title: "Resize"
            })]
          }), d ? "p_".concat(D) : D);
        });
      },
      W = (e, t) => {
        const n = j,
          o = M;
        k = "paper";
        const r = z(e, t, "paper");
        k = "fill", j = n, M = o;
        const i = z(e, t, "fill");
        return k = "all", (0, m.jsxs)("span", {
          style: {
            position: "relative",
            display: "inline-block",
            whiteSpace: "nowrap"
          },
          children: [(0, m.jsx)("span", {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              whiteSpace: "nowrap",
              pointerEvents: "none",
              filter: "drop-shadow(0 0.07em 0.05em ".concat(b.tornShadowColor || yn.Xt, ")")
            },
            children: r
          }), i]
        });
      };
    return (0, m.jsx)("span", {
      style: {
        display: "inline-block",
        textAlign: "center",
        lineHeight: 1.3
      },
      children: c.map((e, t) => (0, m.jsxs)(r.Fragment, {
        children: [A ? W(e, t) : z(e, t), t < c.length - 1 && (0, m.jsx)("br", {})]
      }, "ewl_".concat(t)))
    }, "ew_".concat(t));
  }();
  if (b.cursive) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = String(e).split("\n"),
      r = [];
    n.forEach((e, t) => {
      String(e).split(/\s+/).filter(Boolean).forEach((e, n) => r.push({
        w: e,
        li: t,
        i: n
      }));
    });
    const i = new Set(r.map((e, t) => t).filter(e => {
      var n;
      return !(null === (n = _d["".concat(t, ":").concat(e)]) || void 0 === n || !n.cursive);
    }));
    if (!i.size && void 0 !== b.cursivePick && null !== b.cursivePick) {
      const e = _c(b.cursivePick, r.length);
      if (e) for (let t = e[0]; t <= e[1]; t += 1) i.add(t);
    }
    i.size || i.add((0, mn.td)(r.map(e => e.w), t));
    const a = (0, mn.en)(b),
      l = (0, mn.hm)(b),
      u = e => {
        if (pa.current && e.textShadow && "none" !== e.textShadow) {
          const t = Vs(e.textShadow);
          if (t) return (0, o.A)((0, o.A)({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      c = !Ji && !pa.current && !f,
      p = d && "default" !== d.id && d.cssClass ? d : null,
      D = (null === s || void 0 === s ? void 0 : s.start) || 0,
      h = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      F = ka.width || 360,
      g = ka.height || 640;
    let C = 0,
      A = 0;
    const E = (e, n, r) => {
      var d, f, E;
      const v = "".concat(t, ":").concat(n),
        k = _d[v] || null,
        B = i.has(n),
        S = c && op === v;
      let j = p;
      if (k && void 0 !== k.transition) if (k.transition && "none" !== k.transition && "default" !== k.transition) {
        const e = (0, Te.A5)(k.transition);
        j = e && e.cssClass ? e : null;
      } else j = null;
      const M = h && h[e.li] ? h[e.li][e.i] : null,
        T = w(e.w, v, k, null !== (d = M && M.start) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = M && M.end) && void 0 !== f ? f : null !== (E = null === s || void 0 === s ? void 0 : s.end) && void 0 !== E ? E : (null === s || void 0 === s ? void 0 : s.start) || 0, k && k.transition),
        I = M ? Math.max(0, (Number(M.start) || D) - D) : 0,
        z = b.cursiveGlow ? 0 : M ? I : A * ((null === p || void 0 === p ? void 0 : p.delayBase) || .06);
      A += 1;
      const W = k && "number" === typeof k.dx ? k.dx : 0,
        L = k && "number" === typeof k.dy ? k.dy : 0,
        P = k && "number" === typeof k.scale && k.scale > 0 ? k.scale : 1,
        N = k && "number" === typeof k.rotation ? k.rotation : 0,
        R = W || L || 1 !== P || N ? "translate(".concat(W / 100 * F, "px, ").concat(L / 100 * g, "px) scale(").concat(P, ") rotate(").concat(N, "deg)") : void 0;
      let O,
        _ = B ? (0, o.A)({}, l) : (0, o.A)({}, a);
      if (B && b.cursiveGlow && (_ = (0, o.A)((0, o.A)({}, _), {}, {
        fontSize: "1.3em",
        fontWeight: 500
      })), k && k.color && (_ = (0, o.A)((0, o.A)({}, _), {}, {
        color: k.color,
        WebkitTextFillColor: k.color
      })), _.fontFamily = (0, It.oc)(B ? _.fontFamily : (null === k || void 0 === k ? void 0 : k.fontFamily) || b.fontFamily, e.w, b.fontFamily), _ = u(_), j && "char" === j.type) {
        const t = j.delayBase || .04;
        O = (0, m.jsx)("span", {
          className: j.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, m.jsx)("span", {
            style: _,
            children: (0, Te.p$)(e.w).map((e, n) => {
              const r = C++ * t;
              return (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  display: "inline",
                  animationDelay: "".concat(r, "s")
                }, y(r)),
                children: e
              }, n);
            })
          })
        });
      } else O = j ? (0, m.jsx)("span", {
        className: j.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, m.jsx)("span", {
          className: "word-span",
          style: (0, o.A)((0, o.A)({}, _), {}, {
            animationDelay: "".concat(z, "s")
          }, y(z)),
          children: e.w
        })
      }) : (0, m.jsx)("span", {
        style: _,
        children: e.w
      });
      return (0, m.jsx)("span", {
        "data-solo-key": v,
        onMouseDown: c ? e => Qy(e, v) : void 0,
        onTouchStart: c ? e => Qy(e, v) : void 0,
        style: (0, o.A)((0, o.A)({}, k && k.textCase ? {
          textTransform: "none" === k.textCase ? "none" : k.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: r ? 0 : "0.3em",
          transform: R,
          transformOrigin: "center",
          outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          touchAction: c ? "none" : void 0,
          cursor: c ? "pointer" : "default",
          pointerEvents: c ? "auto" : "none"
        }),
        children: T || (B && b.cursiveGlow ? (() => {
          const t = ((e, t) => {
              const n = String(e || "#ffffff").replace("#", ""),
                o = 3 === n.length ? n.split("").map(e => e + e).join("") : n.padEnd(6, "f"),
                r = e => parseInt(o.slice(e, e + 2), 16) || 255;
              return "rgba(".concat(r(0), ",").concat(r(2), ",").concat(r(4), ",").concat(t, ")");
            })(k && k.color || b.cursiveColor || "#FFFFFF", .95),
            n = pa.current,
            r = n ? Math.max(0, Math.min(1, (x - I) / .35)) : null,
            i = (i, a) => (0, m.jsx)("span", {
              "aria-hidden": "true",
              "data-export-keep": "1",
              className: n ? void 0 : "cursive-glow-layer",
              style: (0, o.A)((0, o.A)({}, _), {}, {
                position: "absolute",
                left: 0,
                top: 0,
                pointerEvents: "none",
                color: t,
                WebkitTextFillColor: t,
                textShadow: "none",
                filter: "blur(".concat(i, "em)")
              }, n ? {
                opacity: r,
                animation: "none"
              } : {
                animationDelay: "".concat(I, "s")
              }),
              children: e.w
            }, a);
          return (0, m.jsxs)("span", {
            style: {
              position: "relative",
              display: "inline-block"
            },
            children: [i(.06, "g1"), i(.18, "g2"), i(.42, "g3"), (0, m.jsx)("span", {
              style: {
                position: "relative"
              },
              children: O
            })]
          });
        })() : O)
      }, v);
    };
    let v = 0;
    return (0, m.jsx)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.15,
        gap: "0.05em"
      },
      children: n.map((e, t) => {
        const n = String(e).split(/\s+/).filter(Boolean);
        if (!n.length) return null;
        const o = n.map((e, t) => {
          const o = r[v],
            i = E(o, v, t === n.length - 1);
          return v += 1, i;
        });
        return (0, m.jsx)("span", {
          style: {
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            alignItems: "baseline",
            justifyContent: "center"
          },
          children: o
        }, "cline_".concat(t));
      })
    }, "cursive_".concat(t));
  }
  if (b.smoothFusion) {
    const t = (e, t, n) => {
        const o = parseInt(e.slice(1), 16),
          r = parseInt(t.slice(1), 16),
          i = o >> 16 & 255,
          a = o >> 8 & 255,
          l = 255 & o,
          u = r >> 16 & 255,
          s = r >> 8 & 255,
          c = 255 & r;
        return "#" + [Math.round(i + (u - i) * n), Math.round(a + (s - a) * n), Math.round(l + (c - l) * n)].map(e => e.toString(16).padStart(2, "0")).join("");
      },
      n = n => {
        const r = n.peak,
          i = n.mid,
          a = n.dark,
          l = t(i, r, .7),
          u = t(i, a, .5);
        return (0, o.A)({
          backgroundImage: "linear-gradient(90deg, ".concat(l, " 0%, ").concat(i, " 22%, ").concat(r, " 45%, ").concat(r, " 58%, ").concat(u, " 82%, ").concat(a, " 100%)"),
          backgroundColor: "transparent",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: "none",
          display: "inline-block",
          letterSpacing: "-0.02em"
        }, (0, zt.Xr)(e));
      },
      r = b.fusionColors || {
        peak: "#fdf955",
        mid: "#9cd843",
        dark: "#387320"
      },
      i = "#FFFFFF",
      a = "#FFFFFF",
      u = String(e).split("\n").filter(e => void 0 !== e);
    let c = "",
      D = "",
      h = "";
    if (u.length >= 3) {
      var Y = [u[0], u[1], u[2]];
      c = Y[0], D = Y[1], h = Y[2];
    } else if (2 === u.length) {
      var K = (0, l.A)(u, 2);
      c = K[0], D = K[1];
    } else 1 === u.length && (D = u[0]);
    const F = (e, t) => {
        const n = String(e),
          o = rs(b, t, "capitalize");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
      },
      g = e => {
        if (pa.current && e.textShadow && "none" !== e.textShadow) {
          const t = Vs(e.textShadow);
          if (t) return (0, o.A)((0, o.A)({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      x = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      C = t => (0, It.oc)(x[t], e, b.fontFamily),
      A = (t, n) => g({
        display: "inline-block",
        color: t,
        WebkitTextFillColor: t,
        fontSize: "56%",
        fontWeight: 600,
        letterSpacing: "0.05em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        fontFamily: (0, It.oc)(n, e),
        padding: "0 0.25em",
        textShadow: "0 1px 6px rgba(0,0,0,0.55)"
      }),
      E = e => ({
        color: e,
        WebkitTextFillColor: e
      }),
      v = {
        display: "inline-block",
        fontSize: "1.32em",
        fontWeight: 900,
        lineHeight: 1.04,
        whiteSpace: "nowrap",
        letterSpacing: "-0.02em",
        fontFamily: C(1),
        padding: "0 0.1em"
      },
      k = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      B = !Ji && !pa.current && !f,
      S = d && "default" !== d.id && d.cssClass ? d : null;
    let j = 0,
      M = 0,
      T = 0;
    const I = (Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : []).flat(),
      z = Number(null === s || void 0 === s ? void 0 : s.start) || 0,
      W = e => (0, m.jsx)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "stretch",
          lineHeight: 1,
          gap: 0
        },
        children: e
      }, "smoothfusion_".concat(k)),
      L = (e, t, n) => (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, A(e)), {}, {
          alignSelf: t,
          [n]: "-0.05em",
          visibility: "hidden"
        }),
        children: "\xa0"
      }),
      P = (e, t, i, a, l, u) => {
        var c;
        const d = _d[t] || null,
          D = I[u] || null,
          h = D ? Number(D.start) : NaN,
          F = !(!p || !Number.isFinite(h)),
          f = B && op === t,
          g = w(e, t, d, Number.isFinite(h) ? h : (null === s || void 0 === s ? void 0 : s.start) || 0, D && Number.isFinite(Number(D.end)) ? Number(D.end) : null !== (c = null === s || void 0 === s ? void 0 : s.end) && void 0 !== c ? c : (null === s || void 0 === s ? void 0 : s.start) || 0, d && d.transition);
        let x = S;
        if (d && void 0 !== d.transition) if (d.transition && "none" !== d.transition && "default" !== d.transition) {
          const e = (0, Te.A5)(d.transition);
          x = e && e.cssClass && "char" !== e.type ? e : null;
        } else x = null;
        const C = d && "number" === typeof d.dx ? d.dx : 0,
          b = d && "number" === typeof d.dy ? d.dy : 0,
          A = d && "number" === typeof d.scale && d.scale > 0 ? d.scale : 1,
          v = d && d.color ? d.color : null,
          k = d && "number" === typeof d.rotation ? d.rotation : 0,
          T = ka.width || 360,
          W = ka.height || 640,
          L = C || b || 1 !== A || k ? "translate(".concat(C / 100 * T, "px, ").concat(b / 100 * W, "px) scale(").concat(A, ") rotate(").concat(k, "deg)") : void 0;
        a = v || a;
        const P = M * ((null === S || void 0 === S ? void 0 : S.delayBase) || .06);
        M += 1;
        const N = F ? Math.max(0, h - z) : P;
        let R;
        if (x && "char" === x.type) {
          const t = x.delayBase || .04;
          let l = 0;
          const u = () => {
            const e = j++ * t;
            return F ? N + l++ * t : e;
          };
          R = i ? (0, m.jsx)("span", {
            className: x.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, m.jsx)("span", {
              className: v ? void 0 : "clip-text-gradient",
              style: v ? {
                color: v,
                WebkitTextFillColor: v,
                display: "inline-block"
              } : (0, o.A)((0, o.A)({}, n(r)), {}, {
                display: "inline-block"
              }),
              children: (0, Te.p$)(e).map((e, t) => {
                const n = u();
                return (0, m.jsx)("span", {
                  className: "char-span",
                  style: (0, o.A)({
                    display: "inline",
                    animationDelay: "".concat(n, "s")
                  }, y(n)),
                  children: e
                }, t);
              })
            })
          }) : (0, m.jsx)("span", {
            className: x.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, Te.p$)(e).map((e, t) => {
              const n = u();
              return (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)((0, o.A)({}, E(a)), {}, {
                  animationDelay: "".concat(n, "s")
                }, y(n)),
                children: e
              }, t);
            })
          });
        } else if (x) {
          const t = v ? {
            color: v,
            WebkitTextFillColor: v
          } : i ? $c(r) : E(a);
          R = (0, m.jsx)("span", {
            className: x.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, m.jsx)("span", {
              className: "word-span",
              style: (0, o.A)((0, o.A)({}, t), {}, {
                display: "inline-block",
                animationDelay: "".concat(N, "s")
              }, y(N)),
              children: e
            })
          });
        } else {
          const t = v ? {
            color: v,
            WebkitTextFillColor: v,
            display: "inline-block"
          } : i ? n(r) : (0, o.A)((0, o.A)({}, E(a)), {}, {
            display: "inline-block"
          });
          R = (0, m.jsx)("span", {
            style: t,
            children: e
          });
        }
        return (0, m.jsxs)("span", {
          "data-solo-key": t,
          "data-bp-main": i ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: B ? e => Xy(e, t) : void 0,
          onTouchStart: B ? e => Qy(e, t) : void 0,
          style: (0, o.A)((0, o.A)({}, d && d.textCase ? {
            textTransform: "none" === d.textCase ? "none" : d.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: l ? "0.28em" : 0,
            transform: L,
            transformOrigin: "center",
            outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            cursor: B ? "move" : "default",
            touchAction: "none",
            pointerEvents: B ? "auto" : "none"
          }),
          children: [g || R, f && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, t),
            onTouchStart: e => Vy(e, t),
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
        }, t);
      },
      N = (e, t, n, o) => {
        const r = String(e).split(/\s+/).filter(Boolean);
        return r.map((e, i) => {
          const a = T++;
          return P(F(e, o), "".concat(k, ":").concat(a), t, n, i < r.length - 1, a);
        });
      },
      R = c ? N(c, !1, i, 0) : null,
      O = D ? N(D, !0, "#FFFFFF", 1) : null,
      _ = h ? N(h, !1, a, 2) : null;
    return W((0, m.jsxs)(m.Fragment, {
      children: [R ? (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, A(i, C(0))), {}, {
          alignSelf: "flex-start",
          textAlign: "left",
          marginBottom: "-0.05em"
        }),
        children: R
      }, "sfl0") : L(i, "flex-start", "marginBottom"), O ? (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, v), {}, {
          alignSelf: "center",
          textAlign: "center"
        }),
        children: O
      }, "sfl1") : (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, v), {}, {
          alignSelf: "center",
          textAlign: "center",
          visibility: "hidden"
        }),
        children: "\xa0"
      }, "sfl1"), _ ? (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, A(a, C(2))), {}, {
          alignSelf: "flex-end",
          textAlign: "right",
          marginTop: "-0.05em"
        }),
        children: _
      }, "sfl2") : L(a, "flex-end", "marginTop")]
    }));
  }
  if (b.shineColors) {
    var Q;
    const t = t => (0, o.A)({
        backgroundImage: "linear-gradient(105deg, ".concat(t.base, " 0%, ").concat(t.base, " 32%, ").concat(t.shine, " 42%, ").concat(t.base, " 52%, ").concat(t.base, " 82%, ").concat(t.shine, " 92%, ").concat(t.base, " 100%)"),
        backgroundColor: "transparent",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        textShadow: "0 0 8px ".concat(t.glow, ", 0 0 20px ").concat(t.glow),
        letterSpacing: "1px",
        display: "inline-block",
        padding: "0 4px",
        filter: "none"
      }, (0, zt.Xr)(e)),
      n = b.shineColors,
      i = {
        color: b.color || "#FFFFFF",
        WebkitTextFillColor: b.color || "#FFFFFF"
      };
    if (null !== (Q = b.line2Style) && void 0 !== Q && Q.shineColors) {
      const n = String(e).split("\n"),
        a = b.line2Style.shineColors,
        l = b.line2Style.textCase || b.line2Style.textTransform || "lowercase";
      return Z ? G((0, m.jsx)(m.Fragment, {
        children: n.map((e, o) => (0, m.jsxs)(r.Fragment, {
          children: [0 === o ? (0, m.jsx)("span", {
            style: i,
            children: H(e, o, "sh1_".concat(o), i)
          }) : (0, m.jsx)("span", {
            style: {
              textTransform: l
            },
            children: H(e, o, "sh2_".concat(o), q(t(a)))
          }), o < n.length - 1 && (0, m.jsx)("br", {})]
        }, o))
      })) : (0, m.jsx)(m.Fragment, {
        children: n.map((e, u) => (0, m.jsxs)(r.Fragment, {
          children: [0 === u ? U(e, (0, o.A)({
            display: "inline-block",
            letterSpacing: "-1px"
          }, i), "sh1_".concat(u), u) : U(e, (0, o.A)((0, o.A)({}, t(a)), {}, {
            textTransform: l
          }), "sh2_".concat(u), u), u < n.length - 1 && (0, m.jsx)("br", {})]
        }, u))
      });
    }
    return Z ? G(H(e, 0, "sh", q(t(n)))) : U(e, t(n), "sh");
  }
  if (Array.isArray(b.gradientColors) && b.gradientColors.length >= 2 && !b.line2Style) {
    const t = "vertical" === b.gradientDirection ? "180deg" : "90deg",
      n = b.gradientColors,
      i = b.glowEffect ? b.glowColor || n[0] : null,
      a = (0, o.A)((0, o.A)({
        backgroundImage: "linear-gradient(".concat(t, ", ").concat(n.join(", "), ")"),
        backgroundColor: "transparent",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        display: "inline-block",
        filter: "none"
      }, i ? {
        textShadow: "0 0 8px ".concat(i, ", 0 0 18px ").concat(i)
      } : {}), (0, zt.Xr)(e)),
      l = String(e).split("\n");
    return Z ? G((0, m.jsx)(m.Fragment, {
      children: l.map((e, t) => (0, m.jsxs)(r.Fragment, {
        children: [H(e, t, "grad_".concat(t), q(a)), t < l.length - 1 && (0, m.jsx)("br", {})]
      }, t))
    })) : (0, m.jsx)(m.Fragment, {
      children: l.map((e, t) => (0, m.jsxs)(r.Fragment, {
        children: [U(e, a, "grad_".concat(t), t), t < l.length - 1 && (0, m.jsx)("br", {})]
      }, t))
    });
  }
  if (b.fusionColors) {
    var X;
    const t = (e, t, n) => {
        const o = parseInt(e.slice(1), 16),
          r = parseInt(t.slice(1), 16),
          i = o >> 16 & 255,
          a = o >> 8 & 255,
          l = 255 & o,
          u = r >> 16 & 255,
          s = r >> 8 & 255,
          c = 255 & r;
        return "#" + [Math.round(i + (u - i) * n), Math.round(a + (s - a) * n), Math.round(l + (c - l) * n)].map(e => e.toString(16).padStart(2, "0")).join("");
      },
      n = n => {
        const r = n.peak,
          i = n.mid,
          a = n.dark,
          l = t(i, r, .7),
          u = t(i, a, .5);
        return (0, o.A)({
          backgroundImage: "linear-gradient(90deg, ".concat(l, " 0%, ").concat(i, " 22%, ").concat(r, " 45%, ").concat(r, " 58%, ").concat(u, " 82%, ").concat(a, " 100%)"),
          backgroundColor: "transparent",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: "none",
          letterSpacing: "-1px",
          display: "inline-block",
          padding: "0 6px"
        }, (0, zt.Xr)(e));
      },
      i = b.fusionColors,
      a = {
        color: b.color || "#FFFFFF",
        WebkitTextFillColor: b.color || "#FFFFFF"
      };
    if (null !== (X = b.line2Style) && void 0 !== X && X.fusionColors) {
      const t = String(e).split("\n"),
        i = b.line2Style.fusionColors,
        l = b.line2Style.textCase || b.line2Style.textTransform || "lowercase";
      return Z ? G((0, m.jsx)(m.Fragment, {
        children: t.map((e, o) => (0, m.jsxs)(r.Fragment, {
          children: [0 === o ? (0, m.jsx)("span", {
            style: a,
            children: H(e, o, "fu1_".concat(o), a)
          }) : (0, m.jsx)("span", {
            style: {
              textTransform: l
            },
            children: H(e, o, "fu2_".concat(o), q(n(i)))
          }), o < t.length - 1 && (0, m.jsx)("br", {})]
        }, o))
      })) : (0, m.jsx)(m.Fragment, {
        children: t.map((e, u) => (0, m.jsxs)(r.Fragment, {
          children: [0 === u ? U(e, (0, o.A)({
            display: "inline-block",
            letterSpacing: "-1px"
          }, a), "fu1_".concat(u), u) : U(e, (0, o.A)((0, o.A)({}, n(i)), {}, {
            textTransform: l
          }), "fu2_".concat(u), u), u < t.length - 1 && (0, m.jsx)("br", {})]
        }, u))
      });
    }
    return Z ? G(H(e, 0, "fu", q(n(i)))) : U(e, n(i), "fu");
  }
  if (b.smooth) {
    const t = b.smoothColors || {
        main: b.color || "#ef4444",
        glow: b.color || "#ef4444"
      },
      n = t.main || b.color || "#ef4444",
      r = t.glow || n,
      i = t.line1 || "#FFFFFF",
      a = t.line3 || "#FFFFFF",
      u = String(e).split("\n").filter(e => void 0 !== e);
    let c = "",
      d = "",
      D = "";
    if (u.length >= 3) {
      var V = [u[0], u[1], u[2]];
      c = V[0], d = V[1], D = V[2];
    } else if (2 === u.length) {
      var $ = (0, l.A)(u, 2);
      c = $[0], d = $[1];
    } else 1 === u.length && (d = u[0]);
    const h = u.length >= 3 ? [0, 1, 2] : 2 === u.length ? [0, 1, -1] : [-1, 0, -1],
      F = Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : null,
      g = Number(null === s || void 0 === s ? void 0 : s.start),
      x = (e, t) => {
        const n = h[e];
        if (!p && !b.hookStack || !F || n < 0 || !Number.isFinite(g)) return t;
        const o = F[n],
          r = o && o[0] ? Number(o[0].start) : NaN;
        return Number.isFinite(r) ? Math.max(0, r - g) : t;
      },
      C = x(0, 0),
      A = x(1, .2),
      E = x(2, .4),
      v = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      k = t => (0, It.oc)(v[t], e, b.fontFamily),
      B = e => rs(b, e, "capitalize"),
      S = (e, t) => {
        const n = String(e),
          o = B(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
      },
      j = e => {
        if (pa.current && e.textShadow && "none" !== e.textShadow) {
          const t = Vs(e.textShadow);
          if (t) return (0, o.A)((0, o.A)({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      M = e => j({
        display: "inline-block",
        color: e,
        WebkitTextFillColor: e,
        fontSize: "46%",
        fontWeight: 600,
        letterSpacing: "0.05em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        textShadow: "0 1px 6px rgba(0,0,0,0.55)"
      }),
      T = j({
        display: "inline-block",
        color: n,
        WebkitTextFillColor: n,
        fontSize: "1.32em",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 1.02,
        whiteSpace: "nowrap",
        fontFamily: k(1),
        textShadow: "0 0 5px ".concat(r, "99, 0 0 11px ").concat(r, "55")
      }),
      I = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
    if (b.hookStack) {
      const e = !f && !Ji && !pa.current,
        t = b.hookBoxColor || "#FF0000",
        r = ka.width || 360,
        l = ka.height || 640,
        u = Number.isFinite(g) ? g : 0,
        p = (e, t, n) => {
          const o = h[e],
            r = F && o >= 0 && F[o] ? F[o][t] : null,
            i = r ? Number(r.start) : NaN;
          return Number.isFinite(i) ? Math.max(0, i - u) : n + .12 * t;
        },
        x = [c, d, D].map(e => String(e || "").split(/\s+/).filter(Boolean)),
        v = [0, x[0].length, x[0].length + x[1].length],
        B = x.flat(),
        j = rc(0, B),
        M = (e, t) => {
          const n = h[e];
          return F && n >= 0 && F[n] ? F[n][t] : null;
        },
        T = (e, t) => "".concat(I, ":").concat(v[e] + t),
        z = (e, t) => ic(_d[T(e, t)], x[e][t], j === v[e] + t),
        W = (t, n, i, a, u, c, d) => {
          var p;
          const D = T(n, i),
            h = _d[D] || null,
            F = ac(h, c),
            f = e && (op === D || lp.includes(D)),
            g = h && "number" === typeof h.dx ? h.dx : 0,
            x = h && "number" === typeof h.dy ? h.dy : 0,
            C = h && "number" === typeof h.scale && h.scale > 0 ? h.scale : 1,
            b = h && "number" === typeof h.rotation ? h.rotation : 0,
            A = h && "number" === typeof h.sizeMul && h.sizeMul > 0 ? h.sizeMul : 1,
            E = M(n, i),
            v = Number.isFinite(Number(null === E || void 0 === E ? void 0 : E.start)) ? Number(E.start) : (null === s || void 0 === s ? void 0 : s.start) || 0,
            k = Number.isFinite(Number(null === E || void 0 === E ? void 0 : E.end)) ? Number(E.end) : null !== (p = null === s || void 0 === s ? void 0 : s.end) && void 0 !== p ? p : v,
            B = w(t, D, h, v, k, h && h.transition);
          return (0, m.jsxs)("span", {
            "data-solo-key": D,
            "data-bp-unit": "1",
            "data-bp-main": 1 === n ? "1" : void 0,
            onMouseDown: e ? e => Qy(e, D) : void 0,
            onTouchStart: e ? e => Qy(e, D) : void 0,
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              position: "relative",
              transform: pc(g, x, C, b, r, l),
              transformOrigin: "center center"
            }, 1 !== A ? {
              fontSize: "".concat(A, "em")
            } : null), {}, {
              cursor: e ? "move" : "default",
              touchAction: "none",
              outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: e ? "auto" : "none"
            }),
            children: [B || (0, m.jsx)("span", {
              className: "hook-line",
              style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
                display: "inline-block"
              }, u), F ? {
                fontStyle: "italic",
                fontWeight: 1 === n ? 900 : 500
              } : null), d ? {
                color: "#FFFFFF",
                WebkitTextFillColor: "#FFFFFF",
                filter: "none"
              } : null), h && h.color ? {
                color: h.color,
                WebkitTextFillColor: h.color
              } : null), h && h.fontFamily ? {
                fontFamily: (0, It.oc)("'".concat(h.fontFamily, "', sans-serif"), t)
              } : null), h && h.textCase ? {
                textTransform: "none" === h.textCase ? "none" : h.textCase
              } : null), {}, {
                animationDelay: "".concat(a, "s")
              }, y(a)),
              children: t
            }), f && op === D && (0, m.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => Vy(e, D),
              onTouchStart: e => Vy(e, D),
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
              title: "Resize"
            })]
          }, D);
        },
        L = (e, n, r, i, a) => {
          const l = [];
          for (let u = 0; u < n.length;) if (l.length && l.push(" "), z(e, u)) {
            let s = u;
            for (; s + 1 < n.length && z(e, s + 1);) s += 1;
            const c = p(e, u, r),
              d = [];
            for (let t = u; t <= s; t += 1) t > u && d.push(" "), d.push(W(n[t], e, t, p(e, t, r), i, a(t), !0));
            const D = c + .08;
            l.push((0, m.jsxs)("span", {
              style: {
                position: "relative",
                display: "inline-block",
                isolation: "isolate",
                padding: 1 === e ? "0.02em 0.2em 0.06em" : "0.04em 0.26em 0.1em"
              },
              children: [(0, m.jsx)("span", {
                "aria-hidden": "true",
                className: "hook-wipe",
                style: (0, o.A)({
                  position: "absolute",
                  inset: 0,
                  zIndex: -1,
                  background: t,
                  borderRadius: "0.16em",
                  animationDelay: "".concat(D, "s")
                }, y(D))
              }), d]
            }, "run".concat(u))), u = s + 1;
          } else l.push(W(n[u], e, u, p(e, u, r), i, a(u), !1)), u += 1;
          return l;
        },
        P = (e, t) => S(e, t),
        N = (e, t, n, o, r, i) => {
          const a = P(x[e].join(" "), t).split(/\s+/).filter(Boolean);
          return (0, m.jsx)("span", {
            style: {
              display: "block",
              alignSelf: "center",
              whiteSpace: "nowrap",
              textAlign: "center",
              fontFamily: k(t),
              fontWeight: 400,
              fontSize: "0.5em",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              marginTop: r,
              marginBottom: i
            },
            children: L(e, a, n, {
              color: o,
              WebkitTextFillColor: o,
              filter: "drop-shadow(0 0.08em 0.18em rgba(0,0,0,0.6))"
            }, e => a.length > 1 && e === a.length - 1)
          });
        },
        R = P(x[1].join(" "), 1).split(/\s+/).filter(Boolean).map((e, t) => nc(x[1][t]) ? "YouTube" : e),
        O = R.some((e, t) => z(1, t)),
        _ = {
          color: n,
          WebkitTextFillColor: n,
          filter: "drop-shadow(0 0.06em 0.14em rgba(0,0,0,0.75))"
        };
      return (0, m.jsxs)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          lineHeight: 1,
          gap: 0
        },
        children: [c ? N(0, 0, C, i, 0, "-0.32em") : null, (0, m.jsx)("span", {
          style: {
            display: "block",
            alignSelf: "center",
            whiteSpace: "nowrap",
            textAlign: "center",
            fontFamily: k(1),
            fontWeight: 900,
            fontSize: "1.25em",
            letterSpacing: "-0.05em",
            lineHeight: .92,
            margin: O ? "0.06em 0" : 0
          },
          children: L(1, R, A, _, () => !1)
        }), D ? N(2, 2, E, a, "-0.12em", 0) : null]
      }, "hook_".concat(I));
    }
    return (0, m.jsxs)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        lineHeight: 1,
        gap: 0
      },
      children: [c ? (0, m.jsx)("span", {
        "data-bp-unit": "1",
        className: "smooth-line-1",
        style: (0, o.A)((0, o.A)({}, M(i)), {}, {
          alignSelf: "flex-start",
          textAlign: "left",
          marginBottom: "-0.1em",
          fontFamily: k(0),
          animationDelay: "".concat(C, "s")
        }, y(C)),
        children: S(c, 0)
      }) : (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, M(i)), {}, {
          alignSelf: "flex-start",
          marginBottom: "-0.1em",
          visibility: "hidden"
        }),
        children: "\xa0"
      }), (0, m.jsx)("span", {
        "data-bp-unit": "1",
        "data-bp-main": "1",
        className: "smooth-line-2",
        style: (0, o.A)((0, o.A)({}, T), {}, {
          alignSelf: "center",
          textAlign: "center",
          animationDelay: "".concat(A, "s")
        }, y(A)),
        children: d ? S(d, 1) : " "
      }), D ? (0, m.jsx)("span", {
        "data-bp-unit": "1",
        className: "smooth-line-3",
        style: (0, o.A)((0, o.A)({}, M(a)), {}, {
          alignSelf: "flex-end",
          textAlign: "right",
          marginTop: "-0.1em",
          fontFamily: k(2),
          animationDelay: "".concat(E, "s")
        }, y(E)),
        children: S(D, 2)
      }) : (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, M(a)), {}, {
          alignSelf: "flex-end",
          marginTop: "-0.1em",
          visibility: "hidden"
        }),
        children: "\xa0"
      })]
    }, "smooth_".concat(I));
  }
  if (b.tripleColors) {
    const t = b.tripleColors,
      n = String(e).split("\n").filter(e => void 0 !== e);
    let r = "",
      i = "",
      a = "";
    if (n.length >= 3) {
      var J = [n[0], n[1], n[2]];
      r = J[0], i = J[1], a = J[2];
    } else if (2 === n.length) {
      var ee = (0, l.A)(n, 2);
      r = ee[0], i = ee[1];
    } else 1 === n.length && (i = n[0]);
    const u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      s = t => (0, It.oc)(u[t], e, b.fontFamily),
      c = (0, zt.sp)(e),
      d = {
        display: "inline-block",
        color: "#FFFFFF",
        WebkitTextFillColor: "#FFFFFF",
        fontSize: "50%",
        fontWeight: 700,
        letterSpacing: "0.04em",
        lineHeight: c ? 1.2 : 1
      };
    return G((0, m.jsxs)("div", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
        gap: c ? "0.1em" : "0.08em"
      },
      children: [r ? (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, d), {}, {
          fontFamily: s(0)
        }, is(b, 0)),
        children: H(r, 0, "tr")
      }) : (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, d), {}, {
          visibility: "hidden"
        }),
        children: "\xa0"
      }), (0, m.jsx)("span", {
        style: (0, o.A)({
          display: "inline-block",
          background: t.bg,
          color: t.text,
          WebkitTextFillColor: t.text,
          padding: c ? "0.14em 0.45em" : "0.1em 0.45em",
          fontSize: "1em",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: c ? 1.25 : 1.1,
          fontFamily: s(1)
        }, is(b, 1)),
        children: i ? H(i, 1, "tr") : "\xa0"
      }), a ? (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, d), {}, {
          fontFamily: s(2)
        }, is(b, 2)),
        children: H(a, 2, "tr")
      }) : (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({}, d), {}, {
          visibility: "hidden"
        }),
        children: "\xa0"
      })]
    }));
  }
  if (b.pillBg) {
    const t = b.pillBg,
      n = b.customCSS || {};
    return G((0, m.jsx)("span", {
      style: {
        display: "inline-block",
        padding: n.padding || "2px 28px",
        borderRadius: "9999px",
        backgroundColor: t,
        boxShadow: n.boxShadow || "0 8px 20px rgba(0,0,0,0.5)",
        border: n.border || "1px solid rgba(255,255,255,0.08)",
        textShadow: n.textShadow,
        lineHeight: 1.2
      },
      children: H(e, 0, "pill")
    }));
  }
  if (b.slidingHighlight) {
    const t = b.slidingHighlightColor || "#63c69f",
      n = b.slidingHighlightBg || "rgba(144, 219, 187, 0.35)",
      o = b.slidingHighlightText || b.color || "#8b928f",
      r = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
    return (0, m.jsxs)("span", {
      className: "sliding-highlight-wrapper",
      style: {
        color: o,
        WebkitTextFillColor: o
      },
      children: [(0, m.jsx)("div", {
        className: "sliding-highlight-box",
        style: {
          "--sh-color": t,
          "--sh-bg": n
        }
      }), e]
    }, r);
  }
  if (b.karaoke) {
    const t = b.karaokeColors || {
        active: "#000000",
        bg: "rgba(235,235,235,0.85)"
      },
      n = (e => {
        const t = String(e || "#000000").replace("#", ""),
          n = 3 === t.length ? t.split("").map(e => e + e).join("") : t.padEnd(6, "0"),
          o = parseInt(n.slice(0, 2), 16),
          r = parseInt(n.slice(2, 4), 16),
          i = parseInt(n.slice(4, 6), 16);
        return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.15)");
      })(t.active),
      o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      a = (e, o) => {
        const r = String(e).split(/\s+/).filter(Boolean),
          a = i && i[o] || [];
        return r.map((e, i) => {
          const l = a[i],
            u = !!l && oa >= l.start;
          return (0, m.jsx)("span", {
            style: {
              color: u ? t.active : n,
              transition: "color 0.15s ease-out",
              marginInlineEnd: i < r.length - 1 ? "0.35em" : 0
            },
            children: e
          }, "".concat(o, "_").concat(i));
        });
      },
      l = String(e).split("\n");
    return (0, m.jsx)("span", {
      style: {
        background: t.bg,
        padding: "0.25em 0.55em",
        borderRadius: "0.45em",
        backdropFilter: pa.current ? "none" : "blur(8px)",
        WebkitBackdropFilter: pa.current ? "none" : "blur(8px)",
        display: "inline-block",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        lineHeight: 1.25
      },
      children: l.map((e, t) => (0, m.jsxs)(r.Fragment, {
        children: [a(e, t), t < l.length - 1 && (0, m.jsx)("br", {})]
      }, "kl_".concat(t)))
    }, o);
  }
  if (b.popular) {
    const t = b.popularColors || {
        palette: ["#22D3EE", "#FACC15", "#22C55E", "#EF4444"],
        solidColor: null,
        scale: 1.18
      },
      n = Array.isArray(t.palette) && t.palette.length > 0 ? t.palette : ["#FFFFFF"],
      o = "number" === typeof t.scale ? t.scale : 1.18;
    let i;
    if (t.solidColor) i = t.solidColor;else {
      const e = (null === s || void 0 === s ? void 0 : s.blockId) || "",
        t = /_(\d+)$/.exec(e),
        o = t ? parseInt(t[1], 10) : 0;
      i = n[o % n.length];
    }
    const a = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      l = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      u = (e, t) => {
        const n = String(e).split(/\s+/).filter(Boolean),
          r = l && l[t] || [];
        return n.map((e, a) => {
          const l = r[a],
            u = !!l && oa >= l.start && oa < l.end;
          return (0, m.jsx)("span", {
            style: {
              color: u ? i : "#FFFFFF",
              display: "inline-block",
              transform: u ? "scale(1)" : "scale(".concat(1 / o, ")"),
              transformOrigin: "center",
              transition: pa.current ? "none" : "color 0.12s ease-out, transform 0.12s ease-out",
              marginInlineEnd: a < n.length - 1 ? "".concat((.15 / o).toFixed(3), "em") : 0
            },
            children: e
          }, "".concat(t, "_").concat(a));
        });
      },
      c = String(e).split("\n");
    return (0, m.jsx)("span", {
      style: {
        display: "inline-block",
        fontSize: "".concat(o, "em"),
        lineHeight: 1.25 / o,
        letterSpacing: "0.04em"
      },
      children: c.map((e, t) => (0, m.jsxs)(r.Fragment, {
        children: [u(e, t), t < c.length - 1 && (0, m.jsx)("br", {})]
      }, "pop_".concat(t)))
    }, a);
  }
  if (b.open) {
    const t = b.openColor || b.color || "#FFFFFF",
      n = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      o = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = void 0 !== (null === s || void 0 === s ? void 0 : s.captionScale) ? s.captionScale : D,
      a = Math.max(.04, .05 * i),
      l = (e, n) => {
        const r = String(e).split(/\s+/).filter(Boolean),
          i = o && o[n] || [];
        return r.map((e, o) => {
          const l = i[o],
            u = !!l && oa >= l.start;
          return (0, m.jsx)("span", {
            style: {
              display: "inline-block",
              color: u ? t : "transparent",
              WebkitTextStroke: "".concat(a, "px ").concat(t),
              WebkitTextFillColor: u ? t : "transparent",
              paintOrder: "stroke fill",
              textShadow: u ? "0 1px 3px rgba(0,0,0,0.45)" : "none",
              transition: "color 0.06s ease-in, -webkit-text-fill-color 0.06s ease-in",
              marginInlineEnd: o < r.length - 1 ? "".concat((0, zt.vL)(e), "em") : 0,
              letterSpacing: "0.1em"
            },
            children: e
          }, "".concat(n, "_").concat(o));
        });
      },
      u = String(e).split("\n");
    return (0, m.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.1
      },
      children: u.map((e, t) => (0, m.jsxs)(r.Fragment, {
        children: [l(e, t), t < u.length - 1 && (0, m.jsx)("br", {})]
      }, "op_".concat(t)))
    }, n);
  }
  if (b.hind) {
    const t = b.hindColors || {
        accents: jn.i6,
        highlightFont: jn.X9
      },
      n = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[1] || t.highlightFont || jn.X9,
      i = b.textCase,
      a = e => as(i) ? os(e, i) : e,
      l = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      u = /_(\d+)$/.exec(l),
      c = u ? parseInt(u[1], 10) : 0,
      d = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)),
      p = (0, jn.P3)(l, _d).length ? null : Oc(b, d.reduce((e, t) => e + t.length, 0)),
      D = p && p.size ? p : (0, jn.e9)(d, c, l, _d),
      h = (0, jn._0)(b, c),
      F = "0 0 8px rgba(255,255,255,0.9), 0 0 20px rgba(255,255,255,0.7), 0 0 40px rgba(255,255,255,0.35)",
      f = e => "0 0 10px ".concat(e, ", 0 0 25px ").concat(e, ", 0 0 50px ").concat(e),
      g = (null === s || void 0 === s ? void 0 : s.start) || 0,
      x = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      C = (e, t) => e.map((r, i) => {
        const l = D.has((0, jn.PD)(d, t, i)),
          u = x && x[t] && x[t][i] || null,
          s = u ? Math.max(0, u.start - g) : 0,
          c = (0, o.A)({
            display: "inline-block",
            marginRight: i < e.length - 1 ? "0.18em" : 0,
            animationDelay: "".concat(s, "s")
          }, y(s));
        return (0, m.jsx)("span", {
          className: "hind-word",
          style: l ? (0, o.A)((0, o.A)({}, c), {}, {
            fontFamily: "'".concat(n, "', serif"),
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "1.6em",
            color: h,
            WebkitTextFillColor: h,
            textShadow: f(h),
            lineHeight: 1
          }) : (0, o.A)((0, o.A)({}, c), {}, {
            color: "#FFFFFF",
            WebkitTextFillColor: "#FFFFFF",
            textShadow: F
          }),
          children: a(r)
        }, "".concat(t, "_").concat(i));
      });
    return (0, m.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.15,
        textAlign: "center"
      },
      children: d.map((e, t) => (0, m.jsx)(r.Fragment, {
        children: (0, m.jsx)("span", {
          style: {
            display: "block"
          },
          children: C(e, t)
        })
      }, "hd_".concat(t)))
    }, l);
  }
  if (b.gamer) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (0, xn.SG)(b, t, n),
      i = (b.textCase || "none").toLowerCase(),
      a = e => {
        const t = String(e).replace(/\n/g, " ");
        return "uppercase" === i ? t.toUpperCase() : "lowercase" === i ? t.toLowerCase() : "capitalize" === i ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      };
    return (0, m.jsx)("span", {
      className: "anim-gamer-door",
      style: (0, o.A)({
        display: "inline-block",
        transformOrigin: "center center",
        animationDelay: "0s"
      }, y(0) || {}),
      children: (0, m.jsx)(xn.RD, {
        text: a(e),
        palette: r
      })
    }, t);
  }
  if (b.spark) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = b.sparkColor || gn.AD,
      a = b.sparkSubColor || gn.fx,
      l = (0, gn.nX)(i),
      u = (0, gn._7)(),
      c = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display", "Inter"],
      p = !f && !Ji && !pa.current,
      D = ka.width || 360,
      h = ka.height || 640,
      F = (e, t) => {
        const n = String(e),
          o = rs(b, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      x = String(e).split("\n"),
      y = d && d.id && "default" !== d.id && d.cssClass ? d : null,
      C = y ? y.cssClass : null,
      A = e => 0 === e ? "anim-slide-down-fade" : 1 === e ? "anim-slide-left" : "anim-slide-up";
    let k = 0;
    const B = (e, d, f) => {
        var x, b, B;
        const S = "".concat(t, ":").concat(k);
        k += 1;
        const j = _d[S] || null,
          M = r && r[d] && r[d][f] || null,
          T = M ? Math.max(0, M.start - n) : 0,
          I = p && op === S,
          z = w(e, S, j, null !== (x = M && M.start) && void 0 !== x ? x : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (b = M && M.end) && void 0 !== b ? b : null !== (B = null === s || void 0 === s ? void 0 : s.end) && void 0 !== B ? B : (null === s || void 0 === s ? void 0 : s.start) || 0, j && j.transition),
          W = 1 === d;
        let L,
          P = null;
        if (j && void 0 !== j.transition) {
          if ("none" !== j.transition && "default" !== j.transition && j.transition) {
            const e = (0, Te.A5)(j.transition);
            L = e && e.cssClass ? e.cssClass : "", P = L ? e : null;
          } else L = "";
        } else L = C || A(d), P = C ? y : null;
        const N = !!L,
          R = !(!P || "char" !== P.type),
          O = P && P.delayBase || .04,
          _ = j && "number" === typeof j.scale ? j.scale : 1,
          H = j && "number" === typeof j.rotation ? j.rotation : 0,
          G = j && "number" === typeof j.dx ? j.dx : 0,
          U = j && "number" === typeof j.dy ? j.dy : 0,
          Z = j && "number" === typeof j.sizeMul ? j.sizeMul : 1,
          q = j && j.fontFamily || void 0,
          Y = j && j.color,
          K = M && Number.isFinite(Number(M.start)) ? Number(M.start) : n,
          Q = g ? {
            "--cap-delay": "".concat(K - oa, "s")
          } : null,
          X = c[d] || (W ? "Playfair Display" : "Inter"),
          V = (0, It.oc)("'".concat(q || X, "', ").concat(W ? "'Georgia', serif" : "'Helvetica Neue', sans-serif"), e);
        let $,
          J = null;
        if (W) {
          const t = (0, o.A)({
            display: "inline-block",
            fontFamily: V,
            fontWeight: 900,
            fontSize: "".concat(1.55 * Z, "em"),
            lineHeight: .92,
            letterSpacing: "-0.02em",
            backgroundImage: (0, gn.QO)(Y || i),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: Y ? (0, gn.nX)(Y) : l,
            padding: "0 0.1em",
            paddingBottom: "0.22em",
            marginBottom: "-0.22em"
          }, (0, zt.Xr)(e));
          $ = (0, m.jsx)("span", {
            style: t,
            children: R ? E(F(e, d), T, O, K, v(t)) : F(e, d)
          });
        } else {
          const e = Y || a;
          J = {
            fontFamily: V,
            fontWeight: 600,
            fontSize: "".concat(1 * Z, "em"),
            lineHeight: 1,
            letterSpacing: "-0.03em",
            color: e,
            WebkitTextFillColor: e,
            backgroundImage: "none",
            filter: u
          };
        }
        const ee = (0, m.jsx)("span", {
            className: N && !R ? "word-span" : void 0,
            style: Xs((0, o.A)((0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(T, "s")
            }, W ? null : J), Q)),
            children: W ? $ : R ? E(F(e, d), T, O, K, v(J)) : F(e, d)
          }),
          te = N ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: ee
          }) : ee;
        return (0, m.jsxs)("span", {
          "data-solo-key": S,
          "data-bp-main": W ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: p ? e => Xy(e, S) : void 0,
          style: (0, o.A)((0, o.A)({}, j && j.textCase ? {
            textTransform: "none" === j.textCase ? "none" : j.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: "0.22em",
            transform: "translate(".concat(G / 100 * D, "px, ").concat(U / 100 * h, "px) scale(").concat(_, ") rotate(").concat(H, "deg)"),
            transformOrigin: "center center",
            cursor: p ? "move" : "default",
            outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: j ? 2 : 1,
            pointerEvents: p ? "auto" : "none"
          }),
          children: [z, !z && (0, m.jsx)(m.Fragment, {
            children: te
          }), I && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, S),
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
        }, S);
      },
      S = e => {
        const t = x[e];
        if (!t) return null;
        const n = String(t).split(/\s+/).filter(Boolean),
          r = 1 === e,
          i = 0 === e ? {
            marginBottom: "-0.22em"
          } : 2 === e ? {
            marginTop: "-0.18em"
          } : {
            margin: "-0.20em 0"
          };
        return (0, m.jsx)("span", {
          style: (0, o.A)({
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            justifyContent: "center",
            position: "relative",
            zIndex: r ? 3 : 1
          }, i),
          children: n.map((t, n) => B(t, e, n))
        }, "sl_".concat(e));
      };
    return (0, m.jsxs)("span", {
      className: "spark-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: .72,
        textAlign: "center"
      },
      children: [S(0), S(1), S(2)]
    });
  }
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
  if (b.crazy) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = b.crazyColor || Fn._4,
      a = b.crazyShineColor || null,
      l = b.crazySubColor || Fn.Tv,
      u = (0, Fn.xW)(i),
      c = !f && !Ji && !pa.current,
      p = ka.width || 360,
      D = ka.height || 640,
      h = (e, t) => {
        const n = String(e),
          o = rs(b, t, "capitalize");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      F = String(e).split("\n"),
      x = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      y = d && d.id && "default" !== d.id && d.cssClass ? d : null,
      C = y ? y.cssClass : null,
      A = e => 1 === e ? "anim-slide-right" : "anim-slide-left";
    let k = 0;
    const B = (e, d) => {
      var F, f, B;
      if (!e) return null;
      const S = "".concat(t, ":").concat(k);
      k += 1;
      const j = _d[S] || null,
        M = r && r[d] && r[d][0] || null,
        T = M ? Math.max(0, M.start - n) : 0,
        I = c && op === S,
        z = w(e, S, j, null !== (F = M && M.start) && void 0 !== F ? F : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = M && M.end) && void 0 !== f ? f : null !== (B = null === s || void 0 === s ? void 0 : s.end) && void 0 !== B ? B : (null === s || void 0 === s ? void 0 : s.start) || 0, j && j.transition),
        W = 1 === d;
      let L,
        P = null;
      if (j && void 0 !== j.transition) {
        if ("none" !== j.transition && "default" !== j.transition && j.transition) {
          const e = (0, Te.A5)(j.transition);
          L = e && e.cssClass ? e.cssClass : "", P = L ? e : null;
        } else L = "";
      } else L = C || A(d), P = C ? y : null;
      const N = !!L,
        R = !(!P || "char" !== P.type),
        O = P && P.delayBase || .04,
        _ = j && "number" === typeof j.scale ? j.scale : 1,
        H = j && "number" === typeof j.rotation ? j.rotation : 0,
        G = j && "number" === typeof j.dx ? j.dx : 0,
        U = j && "number" === typeof j.dy ? j.dy : 0,
        Z = j && "number" === typeof j.sizeMul ? j.sizeMul : 1,
        q = j && j.fontFamily || void 0,
        Y = j && j.color,
        K = M && Number.isFinite(Number(M.start)) ? Number(M.start) : n,
        Q = g ? {
          "--cap-delay": "".concat(K - oa, "s")
        } : null,
        X = (0, It.oc)("'".concat(q || x[d] || b.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e);
      let V;
      if (W) {
        const t = (0, Fn.R1)(e, i, a);
        V = Y ? (0, o.A)({
          fontFamily: X,
          fontWeight: 800,
          fontSize: "".concat(1.95 * Z, "em"),
          lineHeight: .92,
          letterSpacing: "-0.055em",
          color: Y,
          WebkitTextFillColor: Y,
          filter: u,
          padding: "0 0.12em",
          paddingBottom: "0.16em",
          marginBottom: "-0.16em"
        }, (0, zt.Xr)(e)) : (0, o.A)({
          fontFamily: X,
          fontWeight: 800,
          fontSize: "".concat(1.95 * Z, "em"),
          lineHeight: .92,
          letterSpacing: "-0.055em",
          backgroundImage: t,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: u,
          padding: "0 0.12em",
          paddingBottom: "0.16em",
          marginBottom: "-0.16em"
        }, (0, zt.Xr)(e));
      } else {
        const e = Y || l;
        V = (0, o.A)({
          fontFamily: X,
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: "".concat(.94 * Z, "em"),
          lineHeight: 1,
          letterSpacing: "-0.015em",
          color: e,
          WebkitTextFillColor: e,
          backgroundImage: "none"
        }, pa.current ? {
          filter: (0, Fn.Mh)()
        } : {
          textShadow: "0 2px 4px rgba(0,0,0,0.95)"
        });
      }
      const $ = (0, m.jsx)("span", {
          className: N && !R ? "word-span" : void 0,
          style: Xs((0, o.A)((0, o.A)({
            display: "inline-block",
            animationDelay: "".concat(T, "s"),
            animationDuration: "0.24s"
          }, V), Q)),
          children: R ? E(h(e, d), T, O, K, v((0, o.A)((0, o.A)({}, V), ds(j)))) : h(e, d)
        }),
        J = N ? (0, m.jsx)("span", {
          className: L,
          style: {
            display: "inline-flex"
          },
          children: $
        }) : $;
      return (0, m.jsxs)("span", {
        "data-solo-key": S,
        "data-bp-main": W ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: c ? e => Xy(e, S) : void 0,
        style: (0, o.A)((0, o.A)({}, j && j.textCase ? {
          textTransform: "none" === j.textCase ? "none" : j.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          transform: "translate(".concat(G / 100 * p, "px, ").concat(U / 100 * D, "px) scale(").concat(_, ") rotate(").concat(H, "deg)"),
          transformOrigin: "center center",
          cursor: c ? "move" : "default",
          outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: j ? 2 : 1,
          pointerEvents: c ? "auto" : "none"
        }),
        children: [z, !z && (0, m.jsx)(m.Fragment, {
          children: J
        }), I && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, S),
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
      }, S);
    };
    return (0, m.jsxs)("span", {
      className: "crazy-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: .66,
        textAlign: "center"
      },
      children: [F[0] ? (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 1,
          marginBottom: "-0.32em"
        },
        children: B(F[0], 0)
      }) : null, F[1] ? (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 3
        },
        children: B(F[1], 1)
      }) : null, F[2] ? (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 1,
          marginTop: "-0.32em"
        },
        children: B(F[2], 2)
      }) : null]
    });
  }
  if (b.punch) {
    var te;
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (te = h.current) || void 0 === te ? void 0 : te.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = String(e).split("\n"),
      a = b.punchAccent || bn.sS,
      l = b.punchColor || bn.LY,
      u = b.punchSeed || 0,
      c = !f && !Ji && !pa.current,
      d = pa.current,
      p = ka.width || 360,
      D = ka.height || 640,
      F = Array.from({
        length: bn.Y_
      }, (e, t) => (i[t] || "").split(" ").filter(Boolean)),
      x = Math.max(.4, (Number(null === s || void 0 === s ? void 0 : s.end) || n + 2) - n),
      y = !!b.punchExit,
      C = F.filter(e => e.length).length,
      A = (0, bn.db)(t, C, F.map(e => e.length), u),
      E = [];
    F.forEach((e, t) => {
      e.length && E.push(t);
    });
    const v = (() => {
        const e = Jd[t];
        if (!e) return null;
        const n = (0, bn.Xf)(((null === s || void 0 === s ? void 0 : s.words) || []).map(e => e.word));
        return void 0 === e.sig || e.sig === n ? e : null;
      })(),
      k = E.length ? E[Math.min(A.loud, E.length - 1)] : 0,
      B = v && Number.isInteger(v.loud) ? v.loud : null,
      S = null != B && (F[B] || []).length ? B : k,
      j = e => e === S ? bn.ui : bn.bP,
      M = F.map((e, t) => (0, bn.q5)(e.join(" ").length, j(t))),
      T = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      I = e => e === S ? T[0] : T[1],
      z = [];
    F.reduce((e, t) => (z.push(e), e + t.length), 0);
    const W = Oc(b, F.reduce((e, t) => e + t.length, 0)),
      L = (e, n, r) => {
        var i;
        const u = j(e),
          h = "".concat(t, ":").concat(z[e] + n),
          F = _d[h] || null,
          f = c && op === h,
          g = w(r, h, F, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (i = null === s || void 0 === s ? void 0 : s.end) && void 0 !== i ? i : (null === s || void 0 === s ? void 0 : s.start) || 0, F && F.transition),
          x = F && "number" === typeof F.sizeMul ? F.sizeMul : 1,
          y = F && "number" === typeof F.scale ? F.scale : 1,
          C = F && "number" === typeof F.rotation ? F.rotation : 0,
          E = F && "number" === typeof F.dx ? F.dx : 0,
          v = F && "number" === typeof F.dy ? F.dy : 0,
          k = F && F.fontFamily || null,
          B = W ? W.has(z[e] + n) : A.highlights[e] === n,
          T = F && "boolean" === typeof F.punchHighlight ? F.punchHighlight : B,
          L = u.rem * bn.D6 * M[e] * x,
          P = F && F.textCase || rs(b, e),
          N = as(P) ? os(r, P) : (0, bn.ZF)(r, u),
          R = F && F.color || (e === S || T ? a : l),
          O = (0, o.A)((0, o.A)({
            fontFamily: (0, It.oc)("'".concat(k || I(e) || u.font, "', ").concat(u.italic ? "serif" : "sans-serif"), N),
            fontWeight: u.weight,
            fontStyle: u.italic ? "italic" : "normal",
            fontSize: "".concat(L.toFixed(4), "em"),
            lineHeight: u.lh,
            whiteSpace: "nowrap",
            display: "inline-block"
          }, u.ls ? {
            letterSpacing: (0, bn.$o)(u.ls, L)
          } : null), d ? {
            filter: (0, bn.X5)(u, L)
          } : null),
          _ = d ? null : (0, bn.SE)(u, L);
        let H = null;
        if (F && F.transition && "none" !== F.transition && "default" !== F.transition) {
          const e = (0, Te.A5)(F.transition);
          e && e.cssClass && (H = e);
        }
        const G = H && "char" !== H.type ? H.cssClass : "";
        return (0, m.jsxs)("span", {
          "data-solo-key": h,
          onMouseDown: c ? e => Xy(e, h) : void 0,
          onTouchStart: c ? e => Qy(e, h) : void 0,
          style: (0, o.A)((0, o.A)({}, F && F.textCase ? {
            textTransform: "none" === F.textCase ? "none" : F.textCase
          } : null), {}, {
            display: "flex",
            position: "relative",
            transform: "translate(".concat(E / 100 * p, "px, ").concat(v / 100 * D, "px) scale(").concat(y, ") rotate(").concat(C, "deg)"),
            transformOrigin: "center center",
            cursor: c ? "move" : "default",
            touchAction: "none",
            outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: c ? "auto" : "none"
          }),
          children: [g, !g && (G ? (0, m.jsx)("span", {
            className: G,
            style: {
              display: "inline-flex"
            },
            children: (0, m.jsx)("span", {
              className: "word-span",
              style: O,
              children: (0, m.jsx)(bn.DG, {
                text: N,
                color: R,
                line: u,
                emSize: L,
                previewShadow: _
              })
            })
          }) : (0, m.jsx)("span", {
            style: O,
            children: (0, m.jsx)(bn.DG, {
              text: N,
              color: R,
              line: u,
              emSize: L,
              previewShadow: _
            })
          })), f && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, h),
            onTouchStart: e => Vy(e, h),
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
        }, h);
      };
    return (0, m.jsx)("span", {
      className: "punch-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: F.map((e, i) => {
        if (!e.length) return null;
        const a = r && r[i] && r[i][0] || null,
          l = a ? Math.max(0, Number(a.start) - n) : 0,
          u = a && Number.isFinite(Number(a.start)) ? Number(a.start) : n,
          s = g ? {
            "--cap-delay": "".concat(u - oa, "s")
          } : null,
          c = (0, m.jsx)("span", {
            className: A.anims[i],
            style: (0, o.A)({
              display: "block",
              animationDelay: "".concat(l, "s")
            }, s),
            children: (0, m.jsx)("span", {
              style: (0, o.A)({
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
                gap: "".concat(bn._3.toFixed(4), "em")
              }, i === S ? null : {
                margin: "".concat(bn.u.toFixed(4), "em 0")
              }),
              children: e.map((e, t) => L(i, t, e))
            })
          }, "pl_".concat(t, "_").concat(i));
        if (!y) return c;
        const d = (0, bn.i3)(x, l),
          p = g ? {
            "--cap-delay": "".concat(n + d - oa, "s")
          } : null;
        return (0, m.jsx)("span", {
          className: bn.cx[A.anims[i]],
          style: (0, o.A)({
            display: "block",
            animationDelay: "".concat(d, "s")
          }, p),
          children: c
        }, "px_".concat(t, "_").concat(i));
      })
    });
  }
  if (b.redWipe) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      a = String(e).split("\n"),
      l = b.redWipeAccent || En.ss,
      u = b.redWipeColor || En.DS,
      c = !f && !Ji && !pa.current,
      p = ka.width || 360,
      D = ka.height || 640,
      h = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      F = d && d.id && "default" !== d.id ? d : null,
      x = (0, En.vW)(e),
      y = En.bS.map((e, t) => (a[t] || "").split(" ").filter(Boolean)),
      C = (0, En.hj)(t, y[1].length, b.redWipeSeed || 0),
      E = [];
    y.reduce((e, t) => (E.push(e), e + t.length), 0);
    const v = Oc(b, y.reduce((e, t) => e + t.length, 0)) || new Set((0, En.PH)(y, C)),
      k = e => {
        const n = _d["".concat(t, ":").concat(e)];
        return n && "boolean" === typeof n.redWipeMark ? n.redWipeMark : v.has(e);
      },
      B = y.map((e, t) => e.map((e, n) => k(E[t] + n))),
      S = y.map((e, t) => (0, En.IR)(e, B[t])),
      j = (Number(null === s || void 0 === s ? void 0 : s.end) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0),
      M = (e, r, a, l) => {
        var d, f, x;
        const y = i && i[r] && i[r][a] || null,
          C = y ? Math.max(0, Number(y.start) - n) : 0,
          v = y && Number.isFinite(Number(y.start)) ? Number(y.start) : n,
          k = g ? {
            "--cap-delay": "".concat(v - oa, "s")
          } : null,
          B = "".concat(t, ":").concat(E[r] + a),
          j = _d[B] || null,
          M = c && op === B,
          T = w(l, B, j, null !== (d = y && y.start) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = y && y.end) && void 0 !== f ? f : null !== (x = null === s || void 0 === s ? void 0 : s.end) && void 0 !== x ? x : (null === s || void 0 === s ? void 0 : s.start) || 0, j && j.transition),
          I = j && "number" === typeof j.sizeMul ? j.sizeMul : 1,
          z = j && "number" === typeof j.scale ? j.scale : 1,
          W = j && "number" === typeof j.rotation ? j.rotation : 0,
          L = j && "number" === typeof j.dx ? j.dx : 0,
          P = j && "number" === typeof j.dy ? j.dy : 0,
          N = j && j.fontFamily || null;
        let R = F;
        j && j.transition && "none" !== j.transition && "default" !== j.transition && (R = (0, Te.A5)(j.transition));
        const O = R && R.cssClass ? R.cssClass : "",
          _ = !!O && "char" === R.type,
          H = e.rem * En.dZ * S[r] * I,
          G = j && j.textCase || rs(b, r),
          U = as(G) ? os(l, G) : String(l),
          Z = (0, o.A)((0, o.A)((0, o.A)((0, o.A)({
            fontFamily: (0, It.oc)("'".concat(N || h[e.slot] || e.font, "', ").concat(e.italic ? "serif" : "sans-serif"), U),
            fontWeight: e.weight
          }, e.italic ? {
            fontStyle: "italic"
          } : null), {}, {
            fontSize: "".concat(H.toFixed(4), "em"),
            lineHeight: e.lh,
            whiteSpace: "nowrap",
            display: "inline-block",
            color: j && j.color || u,
            WebkitTextFillColor: j && j.color || u
          }, e.ls ? {
            letterSpacing: (0, En.hf)(e.ls, H)
          } : null), {}, {
            filter: En.ov
          }, (0, zt.sp)(U) ? {
            paddingTop: "0.34em",
            paddingBottom: "0.20em",
            marginTop: "-0.34em",
            marginBottom: "-0.20em",
            paddingRight: e.italic ? "0.26em" : "0.12em",
            marginRight: e.italic ? "-0.26em" : "-0.12em",
            paddingLeft: "0.08em",
            marginLeft: "-0.08em"
          } : null), {}, {
            animationDelay: "".concat(C, "s")
          }, k);
        return (0, m.jsxs)("span", {
          "data-solo-key": B,
          onMouseDown: c ? e => Xy(e, B) : void 0,
          onTouchStart: c ? e => Qy(e, B) : void 0,
          style: (0, o.A)((0, o.A)({}, j && j.textCase ? {
            textTransform: "none" === j.textCase ? "none" : j.textCase
          } : null), {}, {
            display: "flex",
            position: "relative",
            transform: "translate(".concat(L / 100 * p, "px, ").concat(P / 100 * D, "px) scale(").concat(z, ") rotate(").concat(W, "deg)"),
            transformOrigin: "center center",
            cursor: c ? "move" : "default",
            touchAction: "none",
            outline: M ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: c ? "auto" : "none"
          }),
          children: [T, !T && (0, m.jsx)(m.Fragment, {
            children: (() => {
              const e = R && R.delayBase || .04;
              if (_) {
                Z.animationDelay;
                const n = (0, A.A)(Z, wu);
                return (0, m.jsx)("span", {
                  className: O,
                  style: n,
                  children: (t = U, (0, Te.p$)(String(t)).map((t, n) => (0, m.jsx)("span", {
                    className: "char-span",
                    style: (0, o.A)({
                      animationDelay: "".concat(C + n * e, "s")
                    }, g ? {
                      "--cap-delay": "".concat(v + n * e - oa, "s")
                    } : null),
                    children: t
                  }, n)))
                });
              }
              var t;
              if (O) {
                const e = Z.filter,
                  t = Z.fontSize,
                  n = (0, A.A)(Z, ku);
                return (0, m.jsx)("span", {
                  className: O,
                  style: {
                    display: "inline-flex",
                    fontSize: t,
                    filter: e
                  },
                  children: (0, m.jsx)("span", {
                    className: "word-span",
                    style: n,
                    children: U
                  })
                });
              }
              return (0, m.jsx)("span", {
                className: "redwipe-rise",
                style: Z,
                children: U
              });
            })()
          }), M && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, B),
            onTouchStart: e => Vy(e, B),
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
        }, B);
      },
      T = {
        gap: "".concat(En.mr.toFixed(4), "em")
      },
      I = e => {
        const a = y[e];
        return a.length ? (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)((0, o.A)({
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            whiteSpace: "nowrap"
          }, T), e > 0 ? {
            marginTop: "".concat(x.lineGapEm.toFixed(4), "em")
          } : null), C.offset ? 0 === e ? {
            marginRight: "".concat(En.MO.toFixed(4), "em")
          } : {
            marginLeft: "".concat(En.MO.toFixed(4), "em")
          } : null),
          children: (0, En.lG)(B[e]).map((u, s) => {
            const c = [];
            for (let t = u.from; t <= u.to; t += 1) c.push(M(En.bS[u.marked ? 1 : 0], e, t, a[t]));
            if (!u.marked) return (0, m.jsx)(r.Fragment, {
              children: c
            }, "rwseg_".concat(t, "_").concat(e, "_").concat(s));
            const d = i && i[e] && i[e][u.to] || null,
              p = d && Number.isFinite(Number(d.start)) ? Math.max(0, Number(d.start) - n) : 0,
              D = (0, En.xk)(j, p);
            return (0, m.jsx)("span", {
              className: "redwipe-run",
              style: (0, o.A)((0, o.A)((0, o.A)({
                display: "flex",
                alignItems: "baseline",
                whiteSpace: "nowrap"
              }, T), {}, {
                paddingLeft: "".concat(En.QQ.toFixed(4), "em"),
                paddingRight: "".concat(En.QQ.toFixed(4), "em")
              }, (0, En.Ne)(l, En.bS[1].rem * En.dZ * S[e], D.boxDelay, D.boxDur, x.indic)), g ? {
                "--cap-delay": "".concat(n + D.boxDelay - oa, "s")
              } : null),
              children: c
            }, "rwrun_".concat(t, "_").concat(e, "_").concat(s));
          })
        }, "rwl".concat(e, "_").concat(t)) : null;
      };
    return (0, m.jsxs)("span", {
      className: "redwipe-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: [I(0), I(1)]
    }, "rwcap_".concat(t));
  }
  if (b.slam) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      a = Array.isArray(r) ? r.flat() : [],
      l = b.color || b.slamColor || Mn.c4,
      u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      c = e => u[e] || b.fontFamily || "Anton",
      p = !f && !Ji && !pa.current,
      D = ka.width || 360,
      h = ka.height || 640,
      F = d && d.id && "default" !== d.id ? d : null,
      x = (e, r) => {
        var i, u, d;
        const f = a[r] || null,
          x = f && Number.isFinite(Number(f.start)) ? Math.max(0, Number(f.start) - n) : 0,
          y = f && Number.isFinite(Number(f.start)) ? Number(f.start) : n,
          C = g ? {
            "--cap-delay": "".concat(y - oa, "s")
          } : null,
          E = "".concat(t, ":").concat(r),
          v = _d[E] || null,
          k = p && op === E,
          B = w(e, E, v, null !== (i = f && f.start) && void 0 !== i ? i : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (u = f && f.end) && void 0 !== u ? u : null !== (d = null === s || void 0 === s ? void 0 : s.end) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, v && v.transition),
          S = v && "number" === typeof v.sizeMul ? v.sizeMul : 1,
          j = v && "number" === typeof v.scale ? v.scale : 1,
          M = v && "number" === typeof v.rotation ? v.rotation : 0,
          T = v && "number" === typeof v.dx ? v.dx : 0,
          I = v && "number" === typeof v.dy ? v.dy : 0,
          z = v && v.fontFamily || null;
        let W = F;
        v && v.transition && "none" !== v.transition && "default" !== v.transition && (W = (0, Te.A5)(v.transition));
        const L = W && W.cssClass ? W.cssClass : "",
          P = !!L && "char" === W.type,
          N = v && v.textCase || b.textCase,
          R = as(N) ? os(e, N) : (0, Mn.wl)(e),
          O = (0, Mn.Vd)(R.length) * S,
          _ = v && v.color || l;
        return (0, m.jsxs)("span", {
          "data-solo-key": E,
          "data-bp-main": "1",
          "data-bp-unit": "1",
          onMouseDown: p ? e => Xy(e, E) : void 0,
          onTouchStart: p ? e => Qy(e, E) : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)({}, v && v.textCase ? {
            textTransform: "none" === v.textCase ? "none" : v.textCase
          } : null), {}, {
            display: "flex",
            justifyContent: "center",
            position: "relative"
          }, r > 0 ? {
            marginTop: "".concat(Mn.Vv.toFixed(4), "em")
          } : null), {}, {
            filter: (0, Mn.ut)(O),
            transform: "translate(".concat(T / 100 * D, "px, ").concat(I / 100 * h, "px) scale(").concat(j, ") rotate(").concat(M, "deg)"),
            transformOrigin: "center center",
            cursor: p ? "move" : "default",
            touchAction: "none",
            outline: k ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: p ? "auto" : "none"
          }),
          children: [B, !B && (() => {
            const e = (0, o.A)({
              fontFamily: (0, It.oc)("'".concat(z || c(r), "', sans-serif"), R),
              fontWeight: b.fontWeight || 400,
              fontSize: "".concat(O.toFixed(4), "em"),
              lineHeight: Mn.TO,
              color: _,
              WebkitTextFillColor: _,
              whiteSpace: "nowrap",
              display: "inline-block",
              animationDelay: "".concat(x, "s")
            }, C);
            if (P) {
              const t = W && W.delayBase || .04,
                n = (e.animationDelay, (0, A.A)(e, Bu));
              return (0, m.jsx)("span", {
                className: L,
                style: n,
                children: (0, Te.p$)(R).map((e, n) => (0, m.jsx)("span", {
                  className: "char-span",
                  style: (0, o.A)({
                    animationDelay: "".concat(x + n * t, "s")
                  }, g ? {
                    "--cap-delay": "".concat(y + n * t - oa, "s")
                  } : null),
                  children: e
                }, n))
              });
            }
            return L ? (0, m.jsx)("span", {
              className: L,
              style: {
                display: "inline-flex"
              },
              children: (0, m.jsx)("span", {
                className: "word-span",
                style: Xs(e),
                children: R
              })
            }) : (0, m.jsx)("span", {
              className: "slam-word",
              style: e,
              children: R
            });
          })(), k && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, E),
            onTouchStart: e => Vy(e, E),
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
        }, E);
      };
    return (0, m.jsx)("span", {
      className: "slam-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: i.map((e, t) => x(e, t))
    });
  }
  if (b.impactGlow) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = String(e).split("\n"),
      a = (0, An.n5)(b),
      u = (0, An.zb)(b),
      c = b.impactAccent || ((0, An.uu)(b) ? An.Og : An.mR),
      p = b.impactColor || An.hD,
      D = {
        accent: c,
        text: p
      },
      h = !f && !Ji && !pa.current,
      F = ka.width || 360,
      x = ka.height || 640,
      y = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      C = d && d.id && "default" !== d.id ? d : null,
      E = a.map((e, t) => (i[t] || "").split(" ").filter(Boolean)),
      v = a.map((e, t) => (0, An.Es)(E[t].join(" ").length, e)),
      k = [];
    E.reduce((e, t) => (k.push(e), e + t.length), 0);
    const B = function (e, i, a, l) {
      var c, d, f;
      let E = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const B = E && null != E.role ? E.role : i,
        S = r && r[i] && r[i][a] || null,
        j = S ? Math.max(0, Number(S.start) - n) : 0,
        M = S && Number.isFinite(Number(S.start)) ? Number(S.start) : n,
        T = g ? {
          "--cap-delay": "".concat(M - oa, "s")
        } : null,
        I = "".concat(t, ":").concat(k[i] + a),
        z = _d[I] || null,
        W = h && op === I,
        L = w(l, I, z, null !== (c = S && S.start) && void 0 !== c ? c : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (d = S && S.end) && void 0 !== d ? d : null !== (f = null === s || void 0 === s ? void 0 : s.end) && void 0 !== f ? f : (null === s || void 0 === s ? void 0 : s.start) || 0, z && z.transition),
        P = z && "number" === typeof z.sizeMul ? z.sizeMul : 1,
        N = z && "number" === typeof z.scale ? z.scale : 1,
        R = z && "number" === typeof z.rotation ? z.rotation : 0,
        O = z && "number" === typeof z.dx ? z.dx : 0,
        _ = z && "number" === typeof z.dy ? z.dy : 0,
        H = z && z.fontFamily || null;
      let G = C;
      z && z.transition && "none" !== z.transition && "default" !== z.transition && (G = (0, Te.A5)(z.transition));
      const U = G && G.cssClass ? G.cssClass : "",
        Z = !!U && "char" === G.type,
        q = e.rem * An.hT * (E && null != E.fit ? E.fit : v[i]) * P,
        Y = z && z.textCase || rs(b, B),
        K = as(Y) ? os(l, Y) : (0, An.vQ)(l, e),
        Q = z && z.color || D[e.paint] || p,
        X = (0, o.A)((0, o.A)((0, o.A)({
          fontFamily: (0, It.oc)("'".concat(H || y[B] || e.font, "', sans-serif"), K),
          fontWeight: e.weight,
          fontSize: "".concat(q.toFixed(4), "em"),
          lineHeight: e.lh,
          whiteSpace: "nowrap",
          display: "inline-block"
        }, e.ls ? {
          letterSpacing: (0, An.dR)(e.ls, q)
        } : null), e.bevel ? null : {
          color: Q,
          WebkitTextFillColor: Q
        }), {}, {
          filter: b.impactNoGlow ? "none" : (0, An.yI)(e, Q, q),
          animationDelay: "".concat(j, "s")
        }, T);
      return (0, m.jsxs)("span", {
        "data-solo-key": I,
        "data-bp-main": 0 === B ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: h ? e => Xy(e, I) : void 0,
        onTouchStart: h ? e => Qy(e, I) : void 0,
        style: (0, o.A)((0, o.A)({}, z && z.textCase ? {
          textTransform: "none" === z.textCase ? "none" : z.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(O / 100 * F, "px, ").concat(_ / 100 * x, "px) scale(").concat(N, ") rotate(").concat(R, "deg)"),
          transformOrigin: "center center",
          cursor: h ? "move" : "default",
          touchAction: "none",
          outline: W ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: h ? "auto" : "none"
        }),
        children: [L, !L && (0, m.jsx)(m.Fragment, {
          children: (() => {
            const t = G && G.delayBase || .04,
              n = e => (0, Te.p$)(String(e)).map((e, n) => (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  animationDelay: "".concat(j + n * t, "s")
                }, g ? {
                  "--cap-delay": "".concat(M + n * t - oa, "s")
                } : null),
                children: e
              }, n)),
              r = t => e.bevel ? (0, m.jsx)(An.$T, {
                text: K,
                color: Q,
                emSize: q,
                renderContent: t
              }) : t ? t(K) : K;
            if (Z) {
              X.animationDelay;
              const e = (0, A.A)(X, Su);
              return (0, m.jsx)("span", {
                className: U,
                style: e,
                children: r(n)
              });
            }
            return U ? (0, m.jsx)("span", {
              className: U,
              style: {
                display: "inline-flex"
              },
              children: (0, m.jsx)("span", {
                className: "word-span",
                style: Xs(X),
                children: r(null)
              })
            }) : (0, m.jsx)("span", {
              className: u.pop,
              style: X,
              children: r(null)
            });
          })()
        }), W && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, I),
          onTouchStart: e => Vy(e, I),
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
      }, I);
    };
    if ((0, An.uu)(b)) {
      const e = E.flat(),
        n = [];
      E.forEach((e, t) => e.forEach((e, o) => n.push([t, o])));
      const r = e.map((e, t) => t).filter(e => {
          var n;
          return !(null === (n = _d["".concat(t, ":").concat(e)]) || void 0 === n || !n.cleanHero);
        }),
        i = (0, An.M1)(e, t, r);
      return (0, m.jsx)("span", {
        className: "impact-caption",
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          lineHeight: 1,
          textShadow: "none"
        },
        children: i.map((r, i) => {
          const s = (0, An.FM)(r, e);
          return (0, m.jsx)("span", {
            style: (0, o.A)((0, o.A)({
              display: "flex",
              alignItems: "baseline",
              whiteSpace: "nowrap",
              alignSelf: "center" === r.align ? "center" : r.align,
              gap: "".concat(u.word.toFixed(4), "em")
            }, i > 0 ? {
              marginTop: "".concat(u.line.toFixed(4), "em")
            } : null), r.indent ? {
              marginLeft: "".concat(r.indent.toFixed(3), "em")
            } : null),
            children: r.items.map(t => {
              const o = (0, l.A)(n[t.idx], 2),
                r = o[0],
                i = o[1],
                u = t.big ? 0 : 1;
              return B(a[u], r, i, e[t.idx], {
                role: u,
                fit: s
              });
            })
          }, "crow_".concat(t, "_").concat(i));
        })
      }, "clean_".concat(t));
    }
    return (0, m.jsx)("span", {
      className: "impact-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: u.align,
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: a.map((e, t) => E[t].length ? (0, m.jsx)("span", {
        style: (0, o.A)({
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          whiteSpace: "nowrap",
          gap: "".concat(u.word.toFixed(4), "em")
        }, t > 0 ? {
          marginTop: "".concat(u.line.toFixed(4), "em")
        } : null),
        children: E[t].map((n, o) => B(e, t, o, n))
      }, "iline_".concat(t)) : null)
    });
  }
  if (b.kinetic) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = String(e).split("\n"),
      a = b.kineticColor || vn.MI,
      l = b.kineticAccent || vn.vo,
      u = b.kineticMetal || vn.kX,
      c = {
        text: a,
        accent: l,
        metal: u
      },
      d = !f && !Ji && !pa.current,
      p = ka.width || 360,
      D = ka.height || 640,
      h = vn.ed.map((e, t) => (i[t] || "").split(" ").filter(Boolean)),
      F = (0, vn.o5)(h),
      x = b.textCase,
      y = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || b.fontFamily || "Montserrat",
      C = (0, vn._U)(h, F, x),
      E = [];
    h.reduce((e, t) => (E.push(e), e + t.length), 0);
    const v = (e, i, l, h) => {
      const f = r && r[i] && r[i][l] || null,
        C = f ? Math.max(0, Number(f.start) - n) : 0,
        b = f && Number.isFinite(Number(f.start)) ? Number(f.start) : n,
        v = g ? {
          "--cap-delay": "".concat(b - oa, "s")
        } : null,
        k = "".concat(t, ":").concat(E[i] + l),
        B = _d[k] || null,
        S = d && op === k,
        j = B && "number" === typeof B.sizeMul ? B.sizeMul : 1,
        M = B && "number" === typeof B.scale ? B.scale : 1,
        T = B && "number" === typeof B.rotation ? B.rotation : 0,
        I = B && "number" === typeof B.dx ? B.dx : 0,
        z = B && "number" === typeof B.dy ? B.dy : 0,
        W = e.rem * vn.GU * F[i] * j,
        L = (0, vn._E)(h, e, B && B.textCase || x),
        P = B && B.color || c[e.paint] || a,
        N = B && B.fontFamily || null;
      let R = null;
      B && B.transition && "none" !== B.transition && "default" !== B.transition && (R = (0, Te.A5)(B.transition));
      const O = R && R.cssClass ? R.cssClass : "",
        _ = !!O && "char" === R.type,
        H = (0, o.A)((0, o.A)({
          fontFamily: (0, It.oc)("'".concat(N || y, "', sans-serif"), L),
          fontWeight: e.weight,
          fontSize: "".concat(W.toFixed(4), "em"),
          lineHeight: e.lh,
          letterSpacing: (0, vn.Ok)(e.ls, W),
          whiteSpace: "nowrap",
          display: "inline-block",
          margin: "0 0.06em"
        }, "metal" !== e.paint || B && B.color ? {
          color: P,
          WebkitTextFillColor: P
        } : null), {}, {
          filter: (0, vn.Az)(e, W),
          animationDelay: "".concat(C, "s")
        }, v);
      return (0, m.jsxs)("span", {
        "data-solo-key": k,
        onMouseDown: d ? e => Xy(e, k) : void 0,
        onTouchStart: d ? e => Qy(e, k) : void 0,
        style: (0, o.A)((0, o.A)({}, B && B.textCase ? {
          textTransform: "none" === B.textCase ? "none" : B.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(I / 100 * p, "px, ").concat(z / 100 * D, "px) scale(").concat(M, ") rotate(").concat(T, "deg)"),
          transformOrigin: "center center",
          cursor: d ? "move" : "default",
          touchAction: "none",
          outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: d ? "auto" : "none"
        }),
        children: [(t => {
          const n = w(L, k, B, f && Number.isFinite(Number(f.start)) ? Number(f.start) : (null === s || void 0 === s ? void 0 : s.start) || 0, f && Number.isFinite(Number(f.end)) ? Number(f.end) : null !== (t = null === s || void 0 === s ? void 0 : s.end) && void 0 !== t ? t : (null === s || void 0 === s ? void 0 : s.start) || 0, B && B.transition);
          if (n) return n;
          const r = (0, m.jsx)(m.Fragment, {
            children: "metal" === e.paint ? (0, m.jsx)(vn.vs, {
              text: L,
              color: B && B.color || u,
              emSize: W
            }) : L
          });
          if (_) {
            const t = R && R.delayBase || .04,
              n = (H.animationDelay, (0, A.A)(H, ju));
            return (0, m.jsx)("span", {
              className: O,
              style: n,
              children: "metal" === e.paint ? (0, m.jsx)(vn.vs, {
                text: L,
                color: B && B.color || u,
                emSize: W
              }) : (0, Te.p$)(String(L)).map((e, n) => (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  animationDelay: "".concat(C + n * t, "s")
                }, g ? {
                  "--cap-delay": "".concat(b + n * t - oa, "s")
                } : null),
                children: e
              }, n))
            });
          }
          return O ? (0, m.jsx)("span", {
            className: O,
            style: {
              display: "inline-flex"
            },
            children: (0, m.jsx)("span", {
              className: "word-span",
              style: Xs(H),
              children: r
            })
          }) : (0, m.jsx)("span", {
            className: (0, vn.H8)(e),
            style: H,
            children: r
          });
        })(), S && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, k),
          onTouchStart: e => Vy(e, k),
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
      }, k);
    };
    return (0, m.jsx)("span", {
      className: "kinetic-caption",
      style: {
        position: "relative",
        display: "inline-block",
        lineHeight: 1,
        textAlign: "left",
        width: "".concat(vn._N.toFixed(4), "em"),
        height: "".concat(vn.h_.toFixed(4), "em")
      },
      children: vn.ed.map((e, t) => {
        if (void 0 !== e.pairedInto) return null;
        const n = e.pairWith,
          r = void 0 !== n ? vn.ed[n] : null,
          i = r ? h[n] : [];
        return h[t].length || i.length ? (0, m.jsxs)("span", {
          style: (0, o.A)((0, o.A)({
            position: "absolute",
            whiteSpace: "nowrap",
            zIndex: r ? Math.max(e.z, r.z) : e.z,
            top: "".concat(C[t].toFixed(3), "%")
          }, void 0 !== e.right ? {
            right: "".concat(e.right, "%")
          } : {
            left: "".concat(e.left, "%")
          }), {}, {
            display: "flex",
            alignItems: r ? "flex-start" : "baseline"
          }, e.centre ? {
            transform: "translateX(-50%)"
          } : null),
          children: [h[t].map((n, o) => v(e, t, o, n)), i.length ? (0, m.jsx)("span", {
            style: {
              display: "flex",
              alignItems: "baseline",
              position: "relative",
              marginLeft: "".concat((0, vn.Yw)(h[t].join(" "), F[t]).toFixed(4), "em"),
              marginTop: "".concat((0, vn.B_)(C).toFixed(4), "em")
            },
            children: i.map((e, t) => v(r, n, t, e))
          }) : null]
        }, "kslot_".concat(t)) : null;
      })
    });
  }
  if (b.discipline) {
    const t = 1 / 6.3,
      n = (e, t) => "".concat((e / 100.8 / t).toFixed(4), "em"),
      r = 2.1 * t,
      i = 6.3 * t,
      a = 8.7 * t,
      l = 1.6 * t,
      u = 2.2,
      c = 5.4,
      d = 2.8,
      p = .6,
      D = 1.6,
      h = .5,
      F = -.8,
      x = -.2,
      y = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      C = (null === s || void 0 === s ? void 0 : s.start) || 0,
      A = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      E = String(e).split("\n"),
      v = b.disciplineColor || "#ffffff",
      k = b.disciplineAccent || "#E50012",
      B = Number(null === s || void 0 === s ? void 0 : s.disciplineLayout) || 1,
      S = b.textCase,
      j = as(S),
      M = e => j ? os(e, S) : String(e).toLowerCase(),
      T = e => {
        if (j) return os(e, S);
        const t = String(e);
        return t.charAt(0).toUpperCase() + t.slice(1);
      },
      I = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      z = (E[0] || "").split(" ").filter(Boolean),
      W = E[1] || "",
      L = E[2] || "",
      P = (E[3] || "").split(" ").filter(Boolean),
      N = (E[4] || "").split(" ").filter(Boolean),
      R = [...z, ...(W ? [W] : []), ...(L ? [L] : []), ...P, ...N],
      O = Array.isArray(A) ? A.flat() : [],
      _ = R.length;
    let H = z.length,
      G = !1;
    for (let e = 0; e < _; e += 1) {
      var ne;
      const t = null === (ne = _d["".concat(y, ":").concat(e)]) || void 0 === ne ? void 0 : ne.disciplineRole;
      if ("big" === t) {
        H = e, G = !0;
        break;
      }
      if ("cursive" === t) {
        H = e - 1, G = !0;
        break;
      }
    }
    if (!G) {
      const e = Oc(b, _);
      e && e.size && (H = Math.min(...e));
    }
    H = Math.max(0, Math.min(H, _ - 1));
    const U = H + 1 < _ ? H + 1 : -1,
      Z = (cs[B] || cs[1])[0],
      q = R.slice((U >= 0 ? U : H) + 1),
      Y = R.slice(0, H),
      K = R[H] || "",
      Q = U >= 0 && R[U] || "",
      X = q.slice(0, Z),
      V = q.slice(Z),
      $ = 1 !== B && !!Q || X.length > 0,
      J = !f && !Ji && !pa.current,
      ee = ka.width || 360,
      te = ka.height || 640,
      oe = Y.length,
      re = oe + 1,
      ie = re + (Q ? 1 : 0),
      ae = ie + X.length,
      le = (e, t, n, r, i, a, l) => {
        var u, c, d;
        const p = O[r] || A && A[t] && A[t][n] || null,
          D = p ? Math.max(0, Number(p.start) - C) : 0,
          h = p && Number.isFinite(Number(p.start)) ? Number(p.start) : C,
          F = g ? {
            "--cap-delay": "".concat(h - oa, "s")
          } : null,
          f = "".concat(y, ":").concat(r),
          x = _d[f] || null,
          b = J && op === f,
          E = w(e, f, x, null !== (u = p && p.start) && void 0 !== u ? u : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (c = p && p.end) && void 0 !== c ? c : null !== (d = null === s || void 0 === s ? void 0 : s.end) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, x && x.transition),
          v = x && "number" === typeof x.sizeMul ? x.sizeMul : 1,
          k = x && "number" === typeof x.scale ? x.scale : 1,
          B = x && "number" === typeof x.rotation ? x.rotation : 0,
          S = x && "number" === typeof x.dx ? x.dx : 0,
          j = x && "number" === typeof x.dy ? x.dy : 0;
        let M = "";
        if (x && void 0 !== x.transition && x.transition && "none" !== x.transition && "default" !== x.transition) {
          const e = (0, Te.A5)(x.transition);
          M = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        }
        const T = !!M,
          I = parseFloat(a.fontSize),
          z = x && x.fontFamily || null,
          W = x && x.textCase,
          L = as(W) ? os(e, W) : e,
          P = (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({}, a), ds(x)), as(W) ? {
            textTransform: "none"
          } : null), z ? {
            fontFamily: (0, It.oc)("'".concat(z, "', sans-serif"), L)
          } : null), Number.isFinite(I) ? {
            fontSize: "".concat(I * v, "em")
          } : null), {}, {
            animationDelay: "".concat(D, "s")
          }, F),
          N = (0, m.jsx)("span", {
            className: T ? "word-span" : i,
            style: Xs(P),
            children: L
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-main": 1 === t ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: J ? e => Xy(e, f) : void 0,
          onTouchStart: J ? e => Qy(e, f) : void 0,
          style: (0, o.A)((0, o.A)({}, x && x.textCase ? {
            textTransform: "none" === x.textCase ? "none" : x.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            transform: "translate(".concat(S / 100 * ee, "px, ").concat(j / 100 * te, "px) scale(").concat(k, ") rotate(").concat(B, "deg)"),
            transformOrigin: "center center",
            cursor: J ? "move" : "default",
            touchAction: "none",
            outline: b ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: void 0 !== l ? l : x ? 2 : 1,
            pointerEvents: J ? "auto" : "none"
          }),
          children: [E, !E && (0, m.jsx)(m.Fragment, {
            children: T ? (0, m.jsx)("span", {
              className: M,
              style: {
                display: "inline-flex"
              },
              children: N
            }) : N
          }), b && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, f),
            onTouchStart: e => Vy(e, f),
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
        }, f);
      },
      ue = {
        fontFamily: "'".concat(I[0] || "Montserrat", "', sans-serif"),
        color: v,
        WebkitTextFillColor: v,
        textTransform: j ? "none" : "lowercase",
        display: "inline-block"
      },
      se = (e, t, o, r) => pa.current ? {
        filter: "drop-shadow(0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, "))")
      } : {
        textShadow: "0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, ")")
      },
      ce = (0, o.A)((0, o.A)({}, ue), {}, {
        fontWeight: 700,
        fontSize: "".concat(r, "em"),
        letterSpacing: "-0.03em"
      }, se(3, 10, .95, r)),
      de = (0, o.A)((0, o.A)({}, ue), {}, {
        fontWeight: 800,
        fontSize: "".concat(i, "em"),
        letterSpacing: "-0.05em",
        lineHeight: .85,
        whiteSpace: "nowrap"
      }, se(4, 14, .95, i)),
      pe = (0, o.A)((0, o.A)({}, ue), {}, {
        fontWeight: 700,
        fontSize: "".concat(r, "em"),
        letterSpacing: "-0.03em"
      }, se(3, 8, .9, r)),
      De = (0, o.A)((0, o.A)({}, ue), {}, {
        fontWeight: 800,
        fontSize: "".concat(l, "em"),
        letterSpacing: "-0.02em",
        lineHeight: .9,
        whiteSpace: "nowrap"
      }, se(3, 8, .9, l)),
      he = {
        fontFamily: (0, It.oc)("'".concat(I[1] || "Alex Brush", "', cursive"), Q),
        color: k,
        WebkitTextFillColor: k,
        fontSize: "".concat(a, "em"),
        fontWeight: 500,
        lineHeight: .8,
        whiteSpace: "nowrap",
        display: "inline-block",
        WebkitTextStroke: "".concat(n(.3, a), " ").concat(k),
        padding: "0 ".concat(n(6, a)),
        filter: "drop-shadow(0 ".concat(n(4, a), " ").concat(n(8, a), " rgba(0,0,0,0.8))")
      },
      Fe = (0, m.jsx)("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          zIndex: 10,
          height: n(16 * u, 1),
          marginBottom: n(16 * h, 1)
        },
        children: Y.map((e, t) => le(M(e), 0, t, t, "discipline-word", (0, o.A)((0, o.A)({}, ce), {}, {
          margin: "0 0.1em"
        })))
      }),
      fe = (0, m.jsx)("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          width: "100%",
          whiteSpace: "nowrap",
          height: n(16 * D, 1),
          marginTop: n(16 * x, 1)
        },
        children: V.map((e, t) => le(M(e), 4, t, ae + t, "discipline-word", (0, o.A)((0, o.A)({}, De), {}, {
          margin: "0 0.1em"
        })))
      }, "d_tail"),
      ge = ((c / 6.3 - .8 * a) / 2 - .1) / a,
      xe = Q && (1 === B ? le(T(Q), 2, 0, re, "discipline-script discipline-script-overlay", (0, o.A)((0, o.A)({}, he), {}, {
        position: "absolute",
        top: "".concat(ge.toFixed(4), "em"),
        left: "50%",
        zIndex: 30
      }), 40) : le(T(Q), 2, 0, re, "discipline-script", he, 40));
    return (0, m.jsxs)("span", {
      className: "discipline-caption",
      style: {
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1
      },
      children: [Fe, (0, m.jsxs)("span", {
        style: {
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          whiteSpace: "nowrap",
          lineHeight: 1,
          height: n(16 * c, 1),
          marginBottom: n(1.6, 1)
        },
        children: [le(M(K), 1, 0, oe, "discipline-word", de, 3), 1 === B && xe]
      }), (() => {
        const e = (0, m.jsxs)("span", {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: n(12.8, 1),
            whiteSpace: "nowrap",
            zIndex: 25,
            width: $ ? "auto" : "100%",
            height: n(16 * ($ ? d : p), 1),
            marginTop: n(16 * F, 1)
          },
          children: [1 !== B && xe, X.map((e, t) => le(M(e), 3, t, ie + t, "discipline-word", pe))]
        }, "d_row3");
        return $ ? (0, m.jsxs)("span", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch"
          },
          children: [e, fe]
        }, "d_row3tail") : [e, fe];
      })()]
    });
  }
  if (b.creator4) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      r = n[0] || dn.jh,
      i = n[1] || dn.i9,
      a = (0, dn.lb)(b.creator4GradFrom, b.creator4GradTo, b.creator4Color || b.color || dn.JZ),
      l = a.from,
      c = a.to,
      p = b.creator4SubColor || dn.yH,
      D = (0, dn.EH)(l, c),
      h = (0, dn.i4)(l, c),
      x = (0, dn.JC)(l, c),
      C = (0, dn.ul)(l, c),
      A = (0, dn.wq)(p, D),
      E = Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : null,
      v = String(e).split("\n"),
      k = E && E[0] ? E[0].map(e => String(e.word)) : (v[0] || "").split(/\s+/).filter(Boolean),
      B = E && E[1] ? E[1].map(e => String(e.word)) : (v[1] || "").split(/\s+/).filter(Boolean);
    if (!k.length && !B.length) return null;
    const S = e => (0 === e ? rs(b, 0, "none") || "none" : String(Array.isArray(b.lineCases) && b.lineCases[e] || "none")).toLowerCase(),
      j = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const n = String(e),
          o = S(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      M = null !== s && void 0 !== s && s.blockId ? F[s.blockId] : null,
      T = ((u || M && "default" !== M) && d && "default" !== d.id && d.cssClass ? d : null) || (0, Te.A5)(dn.BL) || null,
      I = T && T.cssClass ? T.cssClass : null,
      z = Number(null === s || void 0 === s ? void 0 : s.start) || 0,
      W = T && T.delayBase || .06,
      L = (e, t) => {
        const n = E && E[e] && E[e][t],
          o = n ? Number(n.start) : NaN;
        return Number.isFinite(o) ? o : null;
      },
      P = (e, t) => 0 === e ? t : k.length + t,
      N = (e, t) => {
        const n = L(e, t);
        return null === n ? P(e, t) * W : Math.max(0, n - z);
      },
      R = (e, t) => {
        if (!g) return null;
        const n = L(e, t),
          o = null === n ? z + P(e, t) * W : n;
        return {
          "--cap-delay": "".concat(o - oa, "s")
        };
      };
    let O = 0;
    const _ = !(!T || "char" !== T.type),
      H = T && T.delayBase || .04,
      G = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : I;
        return n ? (0, m.jsx)("span", {
          className: n,
          style: {
            display: "inline-block"
          },
          children: e
        }, t) : e;
      },
      U = function (e, t) {
        return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : I) && !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : _) ? (0, o.A)({
          animationDelay: "".concat(N(e, t), "s")
        }, R(e, t)) : null;
      },
      Z = e => {
        if (e && void 0 !== e.transition) {
          if (!e.transition || "none" === e.transition || "default" === e.transition) return {
            cls: null,
            isChar: !1
          };
          const t = (0, Te.A5)(e.transition);
          return {
            cls: t && t.cssClass || null,
            isChar: !(!t || "char" !== t.type)
          };
        }
        return {
          cls: I,
          isChar: _
        };
      },
      q = function (e, t, n) {
        if (!(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : _)) return n;
        const r = N(e, t),
          i = L(e, t);
        return (0, Te.p$)(String(n)).map((n, a) => {
          const l = O++,
            u = null === i ? z + l * H : i + a * H;
          return (0, m.jsx)("span", {
            className: "char-span",
            style: (0, o.A)({
              animationDelay: "".concat(r + a * H, "s")
            }, g ? {
              "--cap-delay": "".concat(u - oa, "s")
            } : null),
            children: n
          }, "c4ch_".concat(e, "_").concat(t, "_").concat(a));
        });
      },
      Y = (0, dn.yY)(S(0)),
      K = Y ? {
        textTransform: "capitalize"
      } : null,
      Q = (0, dn.yY)(S(1)) ? {
        textTransform: "capitalize"
      } : null,
      X = !f && !Ji && !pa.current,
      V = ka.width || 360,
      $ = ka.height || 640,
      J = (e, n) => _d["".concat(t, ":").concat(P(e, n))] || null,
      ee = (e, t) => e ? (0, o.A)((0, o.A)((0, o.A)((0, o.A)({}, "number" === typeof e.sizeMul && e.sizeMul > 0 && 1 !== e.sizeMul ? {
        fontSize: "".concat(e.sizeMul, "em")
      } : null), e.fontFamily ? {
        fontFamily: "'".concat(e.fontFamily, "', sans-serif")
      } : null), e.textCase ? {
        textTransform: "none" === e.textCase ? "none" : e.textCase
      } : null), e.color ? (0, o.A)((0, o.A)({}, t ? {
        backgroundImage: "none",
        WebkitBackgroundClip: "border-box",
        backgroundClip: "border-box"
      } : null), {}, {
        color: e.color,
        WebkitTextFillColor: e.color
      }) : null) : null,
      te = (e, n, o) => {
        var r;
        const i = "".concat(t, ":").concat(P(e, n)),
          a = _d[i] || null;
        if (!a || !a.themeId) return null;
        const l = E && E[e] && E[e][n],
          u = Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.start)) ? Number(l.start) : (null === s || void 0 === s ? void 0 : s.start) || 0,
          c = Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.end)) ? Number(l.end) : null !== (r = null === s || void 0 === s ? void 0 : s.end) && void 0 !== r ? r : (null === s || void 0 === s ? void 0 : s.start) || 0;
        return w(o, i, a, u, c, a.transition);
      },
      ne = (e, n, o, r) => {
        const i = "".concat(t, ":").concat(P(n, o)),
          a = _d[i] || null,
          l = X && op === i,
          u = a && "number" === typeof a.scale ? a.scale : 1,
          s = a && "number" === typeof a.dx ? a.dx : 0,
          c = a && "number" === typeof a.dy ? a.dy : 0;
        return (0, m.jsxs)("span", {
          "data-solo-key": i,
          "data-bp-unit": "1",
          "data-bp-main": 0 === n ? "1" : void 0,
          onMouseDown: X ? e => Qy(e, i) : void 0,
          onTouchStart: X ? e => Qy(e, i) : void 0,
          style: {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(s / 100 * V, "px, ").concat(c / 100 * $, "px) scale(").concat(u, ") rotate(").concat(a && "number" === typeof a.rotation ? a.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: X ? "move" : "default",
            touchAction: "none",
            outline: l ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: X ? "auto" : "none"
          },
          children: [e, l && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, i),
            onTouchStart: e => Vy(e, i),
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
        }, r);
      },
      oe = (e, t) => (0, m.jsx)("span", {
        className: "word-span",
        style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          backgroundImage: h,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent"
        }, pa.current ? {
          filter: C
        } : {
          textShadow: x
        }), (0, dn.kB)(dn.kX)), I ? null : y(0)), U(0, t, Z(J(0, t)).cls, Z(J(0, t)).isChar)), ee(J(0, t), !0)),
        children: q(0, t, j(e), Z(J(0, t)).isChar)
      }, "c4a_".concat(t));
    return (0, m.jsxs)("span", {
      className: "creator4-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: dn.Ik
      },
      children: [k.length > 0 && (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({
          display: "block",
          fontFamily: (0, It.oc)("'".concat(r, "', sans-serif"), k.join(" ")),
          fontWeight: b.fontWeight || dn.WI,
          fontSize: "".concat((0, dn.a_)(k.map(e => j(e)), Y), "em")
        }, K), {}, {
          letterSpacing: dn.TN,
          lineHeight: dn.Ik,
          whiteSpace: "nowrap",
          marginBottom: "".concat((0, dn.sP)(k.map(e => j(e)).map(e => Y ? e.replace(/\b\w/g, e => e.toUpperCase()) : e).join(" ")), "em"),
          position: "relative",
          zIndex: 2
        }),
        children: k.map((e, t) => {
          const n = te(0, t, j(e)) || G(oe(e, t), "c4a1_".concat(t), Z(J(0, t)).cls),
            o = ne(n, 0, t, "c4w1_".concat(t));
          return 0 === t ? o : [" ", o];
        })
      }), B.length > 0 && (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({
          display: "block",
          fontFamily: (0, It.oc)("'".concat(i, "', cursive"), B.join(" ")),
          fontWeight: dn.Ly,
          fontSize: "".concat(dn.l2, "em"),
          lineHeight: dn.Ik,
          color: p,
          WebkitTextFillColor: p,
          whiteSpace: "nowrap",
          marginTop: "".concat(dn.fZ, "em"),
          position: "relative",
          zIndex: 1
        }, pa.current ? {
          filter: A
        } : {
          textShadow: (0, dn.Y3)(p, D)
        }), Q),
        children: B.map((e, t) => {
          const n = J(1, t),
            r = Z(n),
            i = te(1, t, j(e, 1)) || G((0, m.jsx)("span", {
              className: "word-span",
              style: (0, o.A)((0, o.A)((0, o.A)({
                display: "inline-block"
              }, r.cls ? null : y(0)), U(1, t, r.cls, r.isChar)), ee(n, !1)),
              children: q(1, t, j(e, 1), r.isChar)
            }, "c4b_".concat(t)), "c4a2_".concat(t), r.cls),
            a = ne(i, 1, t, "c4w2_".concat(t));
          return 0 === t ? a : [" ", a];
        })
      })]
    }, "".concat(t, "_").concat(I || "c4"));
  }
  if (b.creator3) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = String(e).split("\n"),
      a = b.creator3Color || "#76ff03",
      l = b.creator3SubColor || cn.nK,
      u = (0, cn.Tf)(a),
      c = (0, cn.Dy)(a),
      p = (e, t) => {
        const n = String(e),
          o = rs(b, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      D = d && d.id && "default" !== d.id ? d : (0, Te.A5)(b.notifDefaultTransition || "slide-up"),
      h = D && D.cssClass ? D.cssClass : "",
      F = !(!D || "char" !== D.type),
      f = D && D.delayBase || .04,
      x = e => {
        const t = _d[e];
        if (t && void 0 !== t.transition) {
          if ("none" === t.transition || "default" === t.transition || !t.transition) return {
            cls: "",
            anim: !1
          };
          const e = (0, Te.A5)(t.transition),
            n = e && e.cssClass;
          return {
            cls: n ? e.cssClass : "",
            anim: !!n,
            char: !!n && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: h,
          anim: !!h,
          char: F,
          step: f
        };
      },
      y = (e, i) => {
        if (!e) return null;
        const a = "".concat(t, ":").concat(i),
          s = _d[a] || null,
          d = r && r[i] && r[i][0] || null,
          D = d ? Math.max(0, d.start - n) : 0,
          h = x(a),
          F = h.cls,
          f = h.anim,
          y = h.char,
          C = h.step,
          A = s && s.fontFamily || void 0,
          w = 0 === i,
          k = d && Number.isFinite(Number(d.start)) ? Number(d.start) : n,
          B = g ? {
            "--cap-delay": "".concat(k - oa, "s")
          } : null,
          S = Array.isArray(b.lineFonts) ? b.lineFonts : [],
          j = w ? (0, o.A)({
            fontFamily: (0, It.oc)("'".concat(A || S[0] || b.fontFamily || "Playfair Display", "', 'Times New Roman', serif"), e),
            fontWeight: 900,
            fontSize: "1em",
            lineHeight: 1.05,
            backgroundImage: u,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: c,
            padding: "0 0.12em",
            paddingBottom: "0.18em",
            marginBottom: "-0.18em"
          }, (0, zt.Xr)(e)) : (0, o.A)({
            fontFamily: (0, It.oc)("'".concat(A || S[1] || "Allura", "', cursive"), e),
            fontWeight: 400,
            fontSize: "0.72em",
            lineHeight: 1,
            color: l,
            WebkitTextFillColor: l,
            backgroundImage: "none"
          }, pa.current ? {
            filter: "drop-shadow(0 0 3px rgba(255,255,255,0.35)) drop-shadow(2px 2px 4px rgba(0,0,0,0.8))"
          } : {
            textShadow: "0 0 4px rgba(255,255,255,0.35), 2px 2px 4px rgba(0,0,0,0.8)"
          }),
          M = (0, m.jsx)("span", {
            className: f && !y ? "word-span" : void 0,
            style: Xs((0, o.A)((0, o.A)((0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(D, "s")
            }, j), ds(s)), B)),
            children: y ? E(p(e, i), D, C, n + D, v((0, o.A)((0, o.A)({}, j), ds(s)))) : p(e, i)
          });
        return (0, m.jsx)("span", {
          "data-bp-main": w ? "1" : void 0,
          "data-bp-unit": "1",
          style: {
            display: "inline-block",
            position: "relative",
            pointerEvents: "none"
          },
          children: f ? (0, m.jsx)("span", {
            className: F,
            style: {
              display: "inline-flex"
            },
            children: M
          }) : M
        }, a);
      };
    return (0, m.jsxs)("span", {
      className: "creator3-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: .8
      },
      children: [(0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: y(i[0] || "", 0)
      }), void 0 !== i[1] && "" !== i[1] && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "-0.74em"
        },
        children: y(i[1], 1)
      })]
    });
  }
  if (b.editor) {
    const t = (0, sn.pX)(b),
      n = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      r = (null === s || void 0 === s ? void 0 : s.start) || 0,
      i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      a = !f && !Ji && !pa.current,
      l = String(e).split("\n").filter((e, t) => 0 === t || "" !== e),
      u = e => l.length > 1 && 0 === e ? "sub" : "title",
      c = (e, t) => {
        const n = String(e),
          o = rs(b, t, "none");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/(^|[\t-\r "\(\xA0\u1680\u2000-\u200A\u2018\u201C\u2028\u2029\u202F\u205F\u3000\uFEFF])((?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]))/g, (e, t, n) => t + n.toUpperCase()) : n;
      },
      p = d && "default" !== d.id && d.cssClass ? d : null,
      D = p ? p.cssClass : "",
      h = !(!p || "char" !== p.type),
      F = p && p.delayBase || .04,
      g = (e, t) => {
        for (const n of [_d[e], _d[t]]) if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1,
            picked: !0
          };
          const e = (0, Te.A5)(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04,
            picked: !0
          };
        }
        return {
          cls: D,
          anim: !!D,
          char: h,
          step: F,
          picked: !!p
        };
      },
      x = (e, t) => {
        let n = t;
        for (let o = 0; o < e; o += 1) n += String(l[o]).split(/\s+/).filter(Boolean).length;
        return n;
      },
      C = e => String(l[e] || "").split(/\s+/).filter(Boolean).some((t, o) => {
        const r = "".concat(n, ":").concat(x(e, o)),
          i = _d[r] || null,
          a = g(r, "".concat(n, ":line").concat(e));
        return a.anim || !a.picked || !(!i || !(i.dx || i.dy || "number" === typeof i.scale && 1 !== i.scale));
      }),
      A = (e, l, d) => {
        const p = String(e).split(/\s+/).filter(Boolean),
          D = i && i[l] || [],
          h = "title" === u(l),
          F = h ? t.l2Fill : t.l1Fill;
        return p.map((e, i) => {
          var u, f, C;
          const b = "".concat(n, ":").concat(x(l, i)),
            A = "".concat(n, ":line").concat(l),
            k = _d[b] || null,
            B = D[i],
            S = B ? Math.max(0, B.start - r) : 0,
            j = a && op === b,
            M = w(e, b, k, null !== (u = B && B.start) && void 0 !== u ? u : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = B && B.end) && void 0 !== f ? f : null !== (C = null === s || void 0 === s ? void 0 : s.end) && void 0 !== C ? C : (null === s || void 0 === s ? void 0 : s.start) || 0, k && k.transition),
            T = g(b, A),
            I = T.cls,
            z = T.anim,
            W = T.char,
            L = T.step,
            P = !T.picked,
            N = k && "number" === typeof k.scale ? k.scale : 1,
            R = k && "number" === typeof k.dx ? k.dx : 0,
            O = k && "number" === typeof k.dy ? k.dy : 0,
            _ = ka.width || 360,
            H = ka.height || 640,
            G = k && k.fontFamily || void 0,
            U = (0, o.A)((0, o.A)({}, k && k.textCase ? {
              textTransform: "none" === k.textCase ? "none" : k.textCase
            } : null), {}, {
              cursor: a ? "move" : "default",
              touchAction: "none",
              pointerEvents: a ? "auto" : "none"
            });
          if (!d) return (0, m.jsxs)("span", {
            "data-solo-key": b,
            "data-bp-main": h ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: a ? e => Xy(e, b) : void 0,
            onTouchStart: a ? e => Qy(e, b) : void 0,
            style: (0, o.A)((0, o.A)((0, o.A)({}, U), {}, {
              display: "inline"
            }, G ? {
              fontFamily: (0, It.oc)(G, e, sn.i0)
            } : null), {}, {
              textDecoration: j ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px"
            }),
            children: [M, !M && (0, m.jsxs)(m.Fragment, {
              children: [c(e, l), i < p.length - 1 ? " " : ""]
            })]
          }, b);
          const Z = (0, sn.SR)(F),
            q = h ? t.l2Filter : t.l1Filter,
            Y = (0, m.jsx)("span", {
              className: z && !W ? "word-span" : void 0,
              style: (0, o.A)((0, o.A)((0, o.A)({
                display: "inline-block"
              }, G ? {
                fontFamily: (0, It.oc)(G, e, sn.i0)
              } : null), P ? {
                animation: (0, sn.VK)(h, S)
              } : {
                animationDelay: "".concat(S, "s")
              }), y(S)),
              children: W ? (0, m.jsx)("span", {
                style: {
                  display: "inline-block",
                  filter: q
                },
                children: E(c(e, l), S, L, r + S, v((0, o.A)((0, o.A)({}, Z), ds(k))))
              }) : (0, m.jsx)("span", {
                style: (0, o.A)((0, o.A)((0, o.A)({
                  display: "inline-block",
                  filter: q
                }, Z), (0, zt.Xr)(e)), ds(k)),
                children: c(e, l)
              })
            });
          return (0, m.jsxs)("span", {
            "data-solo-key": b,
            "data-bp-main": h ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: a ? e => Xy(e, b) : void 0,
            onTouchStart: a ? e => Qy(e, b) : void 0,
            style: (0, o.A)((0, o.A)({}, U), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: i < p.length - 1 ? "0.25em" : 0,
              transform: "translate(".concat(R / 100 * _, "px, ").concat(O / 100 * H, "px) scale(").concat(N, ") rotate(").concat(k && "number" === typeof k.rotation ? k.rotation : 0, "deg)"),
              transformOrigin: "center center",
              outline: j ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px"
            }),
            children: [M, !M && (0, m.jsx)(m.Fragment, {
              children: z ? (0, m.jsx)("span", {
                className: I,
                style: {
                  display: "inline-flex"
                },
                children: Y
              }) : Y
            }), j && (0, m.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => Vy(e, b),
              onTouchStart: e => Vy(e, b),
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
          }, b);
        });
      },
      k = r => {
        const i = "title" === u(r),
          a = C(r),
          s = Array.isArray(b.lineFonts) && b.lineFonts[r] || b.fontFamily;
        return (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)({
            display: "block",
            whiteSpace: "nowrap"
          }, s && s !== sn.i0 ? {
            fontFamily: (0, It.oc)("'".concat(s, "', ").concat(sn.Rh), l[r] || "")
          } : null), {}, {
            fontSize: i ? "1em" : "".concat(sn.jD, "em"),
            fontWeight: i ? sn.Ok : sn.x5,
            letterSpacing: i ? sn.pi : sn.I8,
            marginBottom: i ? 0 : "".concat(sn.S, "em")
          }, a ? null : {
            filter: i ? t.l2Filter : t.l1Filter
          }),
          children: (0, m.jsx)("span", {
            style: a ? {
              display: "inline"
            } : (0, o.A)((0, o.A)({}, (0, sn.SR)(i ? t.l2Fill : t.l1Fill)), (0, zt.Xr)(e)),
            children: A(l[r] || "", r, a)
          })
        }, "".concat(n, "-ed").concat(r));
      };
    return (0, m.jsx)("span", {
      className: "editor-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        fontFamily: (0, It.oc)(sn.Rh, e),
        lineHeight: (0, zt.sp)(e) ? 1.28 : sn.fE,
        fontOpticalSizing: "auto",
        fontKerning: "normal",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        isolation: "isolate"
      },
      children: l.map((e, t) => k(t))
    });
  }
  if (b.cyber) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = !f && !Ji && !pa.current,
      a = String(e).split("\n"),
      l = b.cyberL1Color || un._p,
      u = b.cyberL2Color || un.VH,
      c = b.cyberL1Font || un.Gb,
      p = b.cyberL2Font || un.LJ,
      D = (0, un.uQ)(l),
      h = (0, un.ZI)(l),
      F = (0, un.FM)(u),
      g = (e, t) => {
        const n = String(e),
          o = rs(b, t, "uppercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      x = d && "default" !== d.id && d.cssClass ? d : null,
      C = x ? x.cssClass : "",
      A = !(!x || "char" !== x.type),
      k = x && x.delayBase || .04,
      B = (e, t) => {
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
        const o = _d[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = (0, Te.A5)(o.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: C,
          anim: !!C,
          char: A,
          step: k
        };
      },
      S = String(a[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
        const o = "".concat(t, ":").concat(n),
          r = _d[o] || null;
        return B(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      j = (e, l) => {
        const d = String(e).split(/\s+/).filter(Boolean),
          f = r && r[l] || [],
          x = 0 === l;
        return d.map((e, r) => {
          var C, b, A;
          let k = r;
          for (let t = 0; t < l; t += 1) k += String(a[t]).split(/\s+/).filter(Boolean).length;
          const j = "".concat(t, ":").concat(k),
            M = "".concat(t, ":line").concat(l),
            T = _d[j] || null,
            I = f[r],
            z = I ? Math.max(0, I.start - n) : 0,
            W = i && op === j,
            L = w(e, j, T, null !== (C = I && I.start) && void 0 !== C ? C : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (b = I && I.end) && void 0 !== b ? b : null !== (A = null === s || void 0 === s ? void 0 : s.end) && void 0 !== A ? A : (null === s || void 0 === s ? void 0 : s.start) || 0, T && T.transition),
            P = B(j, M),
            N = P.cls,
            R = P.anim,
            O = P.char,
            _ = P.step,
            H = T && "number" === typeof T.scale ? T.scale : 1,
            G = T && "number" === typeof T.dx ? T.dx : 0,
            U = T && "number" === typeof T.dy ? T.dy : 0,
            Z = ka.width || 360,
            q = ka.height || 640,
            Y = T && T.fontFamily || void 0;
          if (x && !S) return (0, m.jsxs)("span", {
            "data-solo-key": j,
            "data-bp-main": x ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => Xy(e, j) : void 0,
            onTouchStart: i ? e => Qy(e, j) : void 0,
            style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
              textTransform: "none" === T.textCase ? "none" : T.textCase
            } : null), {}, {
              display: "inline",
              fontFamily: (0, It.oc)(Y, e, c),
              cursor: i ? "move" : "default",
              touchAction: "none",
              textDecoration: W ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: i ? "auto" : "none"
            }),
            children: [L, !L && (0, m.jsxs)(m.Fragment, {
              children: [g(e, l), r < d.length - 1 ? " " : ""]
            })]
          }, j);
          const K = x ? {
              backgroundImage: D,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent"
            } : {
              color: u,
              WebkitTextFillColor: u,
              fontSize: "0.6em",
              fontWeight: 500,
              letterSpacing: "0.02em",
              fontFamily: (0, It.oc)("'".concat(Y || p, "', 'Montserrat', sans-serif"), e)
            },
            Q = (0, m.jsx)("span", {
              className: R && !O ? "word-span" : void 0,
              style: (0, o.A)((0, o.A)((0, o.A)({
                display: "inline-block",
                fontFamily: (0, It.oc)(Y, e, x ? c : p),
                animationDelay: "".concat(z, "s")
              }, K), ds(T)), y(z)),
              children: O ? E(g(e, l), z, _, n + z, v((0, o.A)((0, o.A)({}, K), ds(T)))) : g(e, l)
            });
          return (0, m.jsxs)("span", {
            "data-solo-key": j,
            "data-bp-main": x ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => Xy(e, j) : void 0,
            onTouchStart: i ? e => Qy(e, j) : void 0,
            style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
              textTransform: "none" === T.textCase ? "none" : T.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: r < d.length - 1 ? x ? "0.18em" : "0.12em" : 0,
              transform: "translate(".concat(G / 100 * Z, "px, ").concat(U / 100 * q, "px) scale(").concat(H, ") rotate(").concat(T && "number" === typeof T.rotation ? T.rotation : 0, "deg)"),
              transformOrigin: "center center",
              filter: x ? h : F,
              cursor: i ? "move" : "default",
              touchAction: "none",
              outline: W ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: i ? "auto" : "none"
            }),
            children: [L, !L && (0, m.jsx)(m.Fragment, {
              children: R ? (0, m.jsx)("span", {
                className: N,
                style: {
                  display: "inline-flex"
                },
                children: Q
              }) : Q
            }), W && (0, m.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => Vy(e, j),
              onTouchStart: e => Vy(e, j),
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
          }, j);
        });
      };
    return (0, m.jsxs)("span", {
      className: "cyber-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: (0, zt.sp)(e) ? 1.28 : .92,
        fontWeight: 700,
        textTransform: Array.isArray(b.lineCases) || "uppercase" !== rs(b, null, "uppercase") ? "none" : "uppercase"
      },
      children: [(0, m.jsx)("span", {
        style: (0, o.A)({
          display: "block",
          whiteSpace: "nowrap",
          fontFamily: (0, It.oc)("'".concat(c, "', sans-serif"), e),
          fontWeight: 700,
          fontSize: "1.14em",
          letterSpacing: "1px",
          padding: "0 0.1em"
        }, S ? null : (0, o.A)({
          backgroundImage: D,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: h
        }, (0, zt.Xr)(e))),
        children: j(a[0] || "", 0)
      }), void 0 !== a[1] && "" !== a[1] && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: (0, zt.sp)(e) ? "-0.06em" : "-0.24em"
        },
        children: j(a[1], 1)
      })]
    });
  }
  if (b.scriptMix) {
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
    const l = _t.GS[Number(null === s || void 0 === s ? void 0 : s.smLayout)] ? Number(s.smLayout) : (0, _t.zw)((0, _t.f8)(t), b),
      u = _t.GS[l],
      c = (0, _t.A2)(b),
      p = (0, _t.t3)(l, a, {
        heroSet: c ? (0, _t.yx)(t, _d, a.length, "mainWord") : null,
        hero: c ? null : sc(t, _d, a.length),
        big: (0, _t.nw)(t, _d, a.length, "smBig")
      }),
      D = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      h = D[0] || b.fontFamily || _t.Sr,
      F = D[1] || _t.SD,
      g = ("shadow3d" === b.scriptMixVariant ? D[1] : D[2]) || _t.IB,
      x = (0, _t.v6)(b, b.scriptMixAccent || _t.Ft),
      C = !b.disableTransitions && d && d.id && "default" !== d.id && d.cssClass || null,
      A = b.color || _t.kQ,
      E = b.scriptMixAccent || _t.Ft,
      v = ka.width || 360,
      k = ka.height || 640,
      B = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      S = "drop-shadow(0 5px 8px rgba(0,0,0,0.5))",
      j = "scribble" === b.scriptMixVariant,
      M = v / _t.cm,
      T = new Set(p.filter(e => e.hero).flatMap(e => e.words)),
      I = function (e, a, l, u) {
        var s;
        let c = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "smix-in",
          d = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const p = B(e),
          D = "".concat(t, ":").concat(p),
          f = _d[D] || null,
          j = f && "number" === typeof f.sizeMul && f.sizeMul > 0 ? f.sizeMul : 1,
          I = w(String(e.word), D, f, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, f && f.transition),
          z = i && (op === D || lp.includes(D)),
          W = f && "number" === typeof f.scale ? f.scale : 1,
          L = f && "number" === typeof f.dx ? f.dx : 0,
          P = f && "number" === typeof f.dy ? f.dy : 0,
          N = "script" === a.face,
          R = d ? u : Math.max(u, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n),
          O = f && f.color || ("accent" === a.ink ? E : A),
          _ = "shadow3d" === b.scriptMixVariant && !C && !(f && void 0 !== f.transition),
          H = e => _ ? Array.from(String(e)).map((e, t) => {
            const n = R + .035 * t;
            return (0, m.jsx)("span", {
              className: "smix-letter",
              style: (0, o.A)({
                display: "inline-block",
                whiteSpace: "pre",
                animationDelay: "".concat(n, "s")
              }, y(n)),
              children: e
            }, t);
          }) : e;
        let G = _ ? "" : C || c;
        if (f && void 0 !== f.transition) {
          const e = "none" !== f.transition && "default" !== f.transition && f.transition ? (0, Te.A5)(f.transition) : null;
          G = e && e.cssClass ? e.cssClass : "";
        }
        const U = (0, m.jsxs)("span", {
          className: "word-span",
          style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            whiteSpace: "nowrap",
            fontFamily: (0, It.oc)("'".concat(f && f.fontFamily || ("hand" === a.face ? g : N ? F : h), "', ").concat(N || "hand" === a.face ? "cursive" : "sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: N || "hand" === a.face ? 400 : b.fontWeight || 900,
            position: "relative",
            fontSize: "".concat(j, "em"),
            lineHeight: "inherit",
            color: O,
            WebkitTextFillColor: O
          }, N ? {
            filter: S
          } : null), a.soft ? {
            filter: "drop-shadow(0 0.04em 0.18em rgba(0,0,0,0.35))"
          } : null), a.stroke ? {
            WebkitTextStroke: "".concat(a.stroke, "em ").concat(O)
          } : null), a.brush ? {
            filter: "url(#".concat((0, _t.Q8)(M), ")")
          } : null), a.extrude ? {
            filter: "drop-shadow(0.06em 0.06em 0.1em rgba(0,0,0,0.8))"
          } : null), a.hard ? {
            filter: "drop-shadow(0 0 0.15em rgba(0,0,0,0.6))"
          } : null), {}, {
            animationDelay: "".concat(R, "s")
          }, y(R)),
          children: [(a.extrude || a.hard) && Array.from({
            length: a.extrude ? 7 : 4
          }, (t, n) => {
            const o = "".concat(((n + 1) * (a.extrude ? .011 : .022)).toFixed(3), "em"),
              r = a.extrude ? x : "#111111";
            return (0, m.jsx)("span", {
              "aria-hidden": "true",
              style: {
                position: "absolute",
                left: 0,
                top: 0,
                transform: "translate(".concat(o, ", ").concat(o, ")"),
                color: r,
                WebkitTextFillColor: r,
                zIndex: -1,
                pointerEvents: "none"
              },
              children: H(e.word)
            }, "ex".concat(n));
          }).reverse(), (0, m.jsx)("span", {
            style: {
              position: "relative"
            },
            children: H(e.word)
          })]
        });
        return (0, m.jsxs)("span", {
          "data-solo-key": D,
          "data-bp-unit": "1",
          "data-bp-main": T.has(e) ? "1" : void 0,
          onMouseDown: i ? e => Qy(e, D) : void 0,
          onTouchStart: i ? e => Qy(e, D) : void 0,
          style: {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            marginLeft: l > 0 ? N ? "0.18em" : "0.24em" : 0,
            transform: "translate(".concat(L / 100 * v, "px, ").concat(P / 100 * k, "px) scale(").concat(W, ") rotate(").concat(f && "number" === typeof f.rotation ? f.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: z ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          },
          children: [I || (G ? (0, m.jsx)("span", {
            className: G,
            style: {
              display: "inline-flex"
            },
            children: U
          }) : U), z && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, D),
            onTouchStart: e => Vy(e, D),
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
        }, D);
      };
    return (0, m.jsxs)("span", {
      className: "scriptmix-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: u.align,
        position: "relative",
        textAlign: "left"
      },
      children: [j && (0, m.jsx)(_t.Xy, {
        k: M
      }), p.map((e, t) => {
        var i, a;
        const u = e.spec,
          s = Math.max(0, Number(null !== (i = null === (a = e.words[0]) || void 0 === a ? void 0 : a.start) && void 0 !== i ? i : n) - n);
        let c = !C && u.enter || "smix-in",
          d = null;
        const D = !!u.slot && !C;
        D && (c = "smix-slide-lr"), 4 === l && (C || (c = 0 === e.lineIdx ? "smix-slide-lr smix-fast" : "smix-slide-rl smix-fast"), d = 0 === e.lineIdx ? "smix-out-left" : "smix-out-right"), 2 === l && (C || (c = "smix-slide-lr smix-fast"), d = "smix-out-right smix-out-quick");
        const h = p.flatMap(e => e.words),
          F = Math.max(0, ...h.map(e => {
            var t;
            return Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n;
          })),
          f = Math.max(F + .1, r - n - .8);
        Ji || pa.current || (d = null);
        const g = (0, _t.Ur)(u, e.words) * wc(b, t),
          x = [u.center ? "translate(-50%, -50%)" : "", u.tf || "", u.rotate ? "rotate(".concat(u.rotate, "deg)") : ""].filter(Boolean).join(" "),
          A = (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
            display: "block",
            whiteSpace: "nowrap",
            position: "relative",
            zIndex: u.z || t + 1,
            fontSize: "".concat(g, "em"),
            lineHeight: u.lh,
            letterSpacing: u.ls || "normal",
            marginTop: u.mt ? "".concat(u.mt, "em") : 0,
            marginBottom: u.mb ? "".concat(u.mb, "em") : 0,
            marginLeft: u.ml ? "".concat(u.ml, "em") : 0,
            marginRight: u.mr ? "".concat(u.mr, "em") : 0,
            alignSelf: u.self || "auto"
          }, u.overlay ? {
            alignSelf: "flex-end",
            marginTop: u.hard ? "-0.65em" : "-0.4em",
            marginRight: u.hard ? "-0.1em" : "-0.15em"
          } : null), u.center ? {
            position: "absolute",
            left: "50%",
            top: "60%"
          } : null), x ? {
            transform: x
          } : null), u.tfo ? {
            transformOrigin: u.tfo
          } : null), u.extrude ? {
            isolation: "isolate"
          } : null), d && r > n ? (0, o.A)({
            animationDelay: "".concat(f, "s")
          }, y(f)) : null);
        return (0, m.jsx)("span", {
          className: d && r > n ? d : void 0,
          style: A,
          children: D ? (0, m.jsx)("span", {
            style: {
              display: "inline-grid"
            },
            children: e.words.map((t, r) => {
              var i, a;
              const l = e.words[r + 1],
                d = l ? Math.max(0, Number(null !== (i = l.start) && void 0 !== i ? i : n) - n) : null;
              return (0, m.jsx)("span", {
                className: null != d ? "smix-out-right-fast" : void 0,
                style: (0, o.A)({
                  gridArea: "1 / 1",
                  justifySelf: u.slotAlign || "end"
                }, null != d ? (0, o.A)({
                  animationDelay: "".concat(d, "s")
                }, y(d)) : null),
                children: I(t, u, 0, r > 0 ? Math.max(0, Number(null !== (a = t.start) && void 0 !== a ? a : n) - n) + .16 : s, c)
              }, "s".concat(r));
            })
          }) : e.words.map((e, t) => I(e, u, t, s, c))
        }, "l".concat(t));
      })]
    }, "smix_".concat(t));
  }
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
  if (b.dynLuxe) {
    var oe;
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      i = (null === s || void 0 === s ? void 0 : s.end) || 0,
      a = !f && !Ji && !pa.current,
      l = pa.current,
      u = Array.isArray(null === s || void 0 === s ? void 0 : s.words) && s.words.length ? s.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: i
      }));
    if (!u.length) return null;
    const c = (0, Rt.sE)(b).includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Rt.lq)(0, b),
      d = sc(t, _d, u.length),
      p = tc(d, (0, Rt.n5)(c, u)) ? d : null,
      D = (0, Rt.eV)(c, u, p, e => e.word, (0, Rt.tw)(t, _d, u.length)).slots,
      h = (0, Rt.Wq)(t, b.luxePalette || Rt.bQ),
      F = "custom" === b.luxePalette && b.luxeLight && b.luxeDark ? [b.luxeLight, b.luxeDark] : 1 === c && (b.luxePalette || Rt.bQ) === Rt.bQ ? Rt.IK : h.hero.blend,
      g = b.color || Rt.Vf,
      x = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      C = x[0] || b.fontFamily || Rt.HS,
      A = ka.width || 360,
      E = ka.height || 640,
      v = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      k = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (oe = Qi.current) || void 0 === oe ? void 0 : oe.currentTime) || 0,
      B = e => u.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      S = "drop-shadow(0 3px 8px rgba(0,0,0,0.45))",
      j = function (e) {
        var r, u;
        let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const c = B(e),
          d = "".concat(t, ":").concat(c),
          p = _d[d] || null,
          D = p && "number" === typeof p.sizeMul && p.sizeMul > 0 ? p.sizeMul : 1,
          F = w(v(null !== (r = null === e || void 0 === e ? void 0 : e.word) && void 0 !== r ? r : e), d, p, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : i, p && p.transition),
          f = a && (op === d || lp.includes(d)),
          x = s.role || "plain",
          k = p && "number" === typeof p.scale ? p.scale : 1,
          j = p && "number" === typeof p.dx ? p.dx : 0,
          M = p && "number" === typeof p.dy ? p.dy : 0,
          T = p && p.fontFamily || s.font || C,
          I = Math.max(0, Number(null !== (u = null === e || void 0 === e ? void 0 : e.start) && void 0 !== u ? u : n) - n),
          z = Number.isFinite(Number(s.delay)) ? Number(s.delay) : I,
          W = Number.isFinite(Number(s.seek)) ? Number(s.seek) : I;
        let L = void 0 !== s.anim ? s.anim : "hero" === x ? "luxe-hero-in" : "luxe-in";
        if (p && void 0 !== p.transition) {
          const e = "none" !== p.transition && "default" !== p.transition && p.transition ? (0, Te.A5)(p.transition) : null;
          L = e && e.cssClass ? e.cssClass : "";
        }
        const P = "hero" !== x || p && p.color ? (() => {
            const e = p && p.color || ("accent" === x ? h.accent.solid : g);
            return {
              color: e,
              WebkitTextFillColor: e
            };
          })() : {
            backgroundImage: (0, Rt.rZ)(h.hero),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            padding: "0.04em 0.06em"
          },
          N = (0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)("'".concat(T, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
              fontWeight: s.weight || b.fontWeight || Rt.CZ,
              fontStyle: s.italic ? "italic" : "normal",
              fontSize: "".concat((s.sizeEm || 1) * D, "em"),
              letterSpacing: Rt.J3,
              lineHeight: Rt.Ag,
              whiteSpace: "nowrap",
              animationDelay: "".concat(l ? W : z, "s"),
              filter: S
            }, P), y(W)),
            children: v(null === e || void 0 === e ? void 0 : e.word)
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": d,
          "data-bp-unit": "1",
          "data-bp-main": "hero" === x ? "1" : void 0,
          onMouseDown: a ? e => Qy(e, d) : void 0,
          onTouchStart: a ? e => Qy(e, d) : void 0,
          style: (0, o.A)({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(j / 100 * A, "px, ").concat(M / 100 * E, "px) scale(").concat(k, ") rotate(").concat(p && "number" === typeof p.rotation ? p.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: a ? "move" : "default",
            touchAction: "none",
            outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: a ? "auto" : "none"
          }, s.style || null),
          children: [F || (L ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: N
          }) : N), f && (0, m.jsx)("span", {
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
      },
      M = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (e || []).map((n, r) => j(n, (0, o.A)((0, o.A)((0, o.A)({}, t), {}, {
          role: "function" === typeof t.roleAt ? t.roleAt(r, e.length) : t.role,
          anim: "function" === typeof t.animAt ? t.animAt(r, e.length) : t.anim,
          sizeEm: (t.sizeEm || 1) * ("function" === typeof t.sizeAt ? t.sizeAt(r) : 1)
        }, "function" === typeof t.delayAt ? {
          delay: t.delayAt(n),
          seek: t.delayAt(n)
        } : null), {}, {
          style: (0, o.A)((0, o.A)({}, r > 0 ? {
            marginLeft: "0.22em"
          } : null), "function" === typeof t.styleAt ? t.styleAt(r) : null)
        })));
      },
      T = (e, t) => (0, m.jsx)("span", {
        style: (0, o.A)({
          display: "block",
          whiteSpace: "nowrap"
        }, t || null),
        children: e
      }),
      I = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: Rt.Ag
      };
    if (2 === c) {
      let e = 0;
      for (let o = 0; o < (D.rotate || []).length && (0, Rt.hP)(k, D.rotate[o], n); o += 1) e = o;
      const t = (D.rotate || [])[e];
      return (0, m.jsx)("span", {
        className: "dyn-luxe-caption",
        style: I,
        children: T(t ? j(t, {
          italic: !0,
          weight: 800,
          sizeEm: Rt.$j,
          delay: 0
        }) : null)
      });
    }
    const z = function (e) {
      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const s = u.group || D.hero || [];
      if (!s.length) return null;
      const c = s[0],
        d = "".concat(t, ":").concat(B(c)),
        p = _d[d] || null,
        h = a && (op === d || lp.includes(d)),
        f = p && "number" === typeof p.scale ? p.scale : 1,
        x = p && "number" === typeof p.dx ? p.dx : 0,
        k = p && "number" === typeof p.dy ? p.dy : 0,
        S = Number.isFinite(Number(null === c || void 0 === c ? void 0 : c.start)) ? Number(c.start) : n,
        j = w(s.map(e => v(e.word)).join(" "), d, p, S, Number.isFinite(Number(null === c || void 0 === c ? void 0 : c.end)) ? Number(c.end) : i, p && p.transition) || (0, m.jsx)(Mt.A, {
          videoRef: Qi,
          mainWord: s.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
          subWords: u.sub ? u.sub.map(e => v(e.word)) : [],
          subTimings: u.sub || [],
          subFontFamily: C,
          blockStart: n,
          blockEnd: i,
          mainStart: Number.isFinite(Number(u.mainStart)) ? Number(u.mainStart) : S,
          blockId: "".concat(t, ":luxehero:").concat(u.slot || "hero"),
          lightHex: p && p.color || u.light || F[0],
          darkHex: u.dark || F[1],
          subColor: g,
          fontFamily: p && p.fontFamily || C,
          mainScale: (u.scale || Rt.pz) * (p && p.sizeMul > 0 ? p.sizeMul : 1),
          overlay: !!u.sub,
          subPlacement: u.sub ? "bottomRight" : "center",
          textCase: (b.textCase || "none").toLowerCase(),
          isCapturing: l,
          currentTime: oa,
          bpMain: !1 !== u.bpMain
        }),
        M = Math.max(0, S - n),
        T = r.reduceRight((e, t, n) => {
          var r, i, a, u;
          return (0, m.jsx)("span", {
            className: t.cls,
            style: (0, o.A)({
              display: "block",
              animationDelay: "".concat(l ? null !== (r = t.at) && void 0 !== r ? r : M : null !== (i = null !== (a = t.live) && void 0 !== a ? a : t.at) && void 0 !== i ? i : M, "s")
            }, y(null !== (u = t.at) && void 0 !== u ? u : M)),
            children: e
          }, "m".concat(n));
        }, j);
      return (0, m.jsxs)("span", {
        "data-solo-key": d,
        "data-bp-unit": "1",
        "data-bp-main": !1 === u.bpMain || u.sub ? void 0 : "1",
        onMouseDown: a ? e => Qy(e, d) : void 0,
        onTouchStart: a ? e => Qy(e, d) : void 0,
        style: (0, o.A)({
          display: "block",
          position: "relative",
          transform: "translate(".concat(x / 100 * A, "px, ").concat(k / 100 * E, "px) scale(").concat(f, ") rotate(").concat(p && "number" === typeof p.rotation ? p.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: a ? "move" : "default",
          touchAction: "none",
          outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: a ? "auto" : "none"
        }, e || null),
        children: [T, h && (0, m.jsx)("span", {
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
      }, "".concat(d, ":").concat(u.slot || "hero"));
    };
    if ((0, Rt.Mj)(b)) {
      const e = D,
        r = Math.max(0, i - n),
        a = e => {
          var t;
          return Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n);
        },
        u = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return (0, o.A)({
            sizeEm: e,
            weight: Rt.Ut
          }, t);
        },
        s = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return (0, o.A)({
            sizeEm: e,
            weight: Rt.AD
          }, t);
        },
        d = e => .225 * e,
        p = e => .37 * e;
      if (13 === c) return (0, m.jsx)("span", {
        className: "dyn-luxe-caption",
        style: I,
        children: (0, m.jsx)(Wt, {
          videoRef: Qi,
          words: (e.carousel || []).map(e => v(e.word)),
          timings: e.carousel || [],
          blockEnd: i,
          isCapturing: l,
          currentTime: oa,
          fontFamily: x[1] || Tt.sX,
          fontWeight: Tt.fc,
          fontSizeEm: Tt.e8,
          letterSpacing: Tt.oS,
          color: g,
          align: "center",
          inline: !1,
          lineHeight: 1.25,
          outDir: "right",
          clip: !1
        })
      });
      if (11 === c) {
        const s = Rt.hY.hero,
          c = e.swap || [],
          D = c.length ? a(c[c.length - 1]) : 0,
          h = .35,
          F = Math.max(0, Math.min(Math.max(r - Rt.Um, D + .2), r - h)),
          f = Math.max(.05, Math.min(Rt.Um, r - F)),
          x = Math.max(0, F - .45),
          b = e => Math.min(x, a(e));
        return (0, m.jsx)("span", {
          className: "dyn-luxe-caption".concat(Ji || l ? " villa-funnel-self" : ""),
          "data-estate-exit": "funnel",
          "data-estate-exit-start": (n + F).toFixed(3),
          "data-estate-exit-dur": f.toFixed(3),
          "data-estate-exit-dy-em": "2.8",
          style: (0, o.A)({
            display: "inline-flex",
            animationDelay: "".concat(F, "s"),
            animationDuration: "".concat(f.toFixed(3), "s")
          }, y(F)),
          children: (0, m.jsxs)("span", {
            style: (0, o.A)((0, o.A)({}, I), {}, {
              alignItems: "stretch"
            }),
            children: [e.lead.length > 0 && T(M(e.lead, u(Rt.hY.lead, {
              anim: "villa-rise",
              delayAt: b
            })), {
              textAlign: "left",
              paddingLeft: "0.15em",
              position: "relative",
              zIndex: 2
            }), z({
              alignSelf: "center",
              marginTop: e.lead.length ? "-".concat((d(s) + .3).toFixed(2), "em") : 0
            }, [{
              cls: "villa-rise-self",
              at: b(e.hero[0])
            }], {
              scale: s,
              mainStart: n
            }), c.length > 0 && (0, m.jsx)("span", {
              style: {
                display: "block",
                alignSelf: "flex-end",
                paddingRight: "0.2em",
                position: "relative",
                zIndex: 2,
                marginTop: "-".concat((p(s) + .25).toFixed(2), "em"),
                filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.45))"
              },
              children: (0, m.jsx)(Wt, {
                videoRef: Qi,
                words: c.map(e => v(e.word)),
                timings: c,
                blockEnd: i,
                isCapturing: l,
                currentTime: oa,
                fontFamily: C,
                fontWeight: Rt.AD,
                fontSizeEm: Rt.hY.swap,
                letterSpacing: "0",
                color: g,
                align: "right",
                inline: !1,
                lineHeight: 1.1,
                outDir: "right",
                clip: !1
              })
            })]
          })
        }, "".concat(t, ":villa-rise"));
      }
      const h = Math.max(0, r - (14 === c ? Rt.TE + .45 : .55)),
        F = e => Math.min(h, a(e)),
        f = e => (0, o.A)({
          anim: "luxe-left-far",
          delayAt: F
        }, e);
      if (12 === c) {
        const t = Rt.Vm.hero,
          r = F(e.hero[0]),
          i = !!b.villaGlideSplit,
          a = e => (0, o.A)({
            anim: "luxe-up-far",
            delayAt: F
          }, e),
          l = function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .62;
            return e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" ").length * n * t;
          },
          c = Math.min(1, Rt.Vm.r2MaxEm / Math.max(1e-6, l(e.r2, Rt.Vm.r2))),
          D = Rt.Vm.r2 * c,
          h = e.r1.length ? .9 : 0,
          g = Math.max(l(e.r1, Rt.Vm.r1), h + l(e.r2, D), l(e.r3, Rt.Vm.r3), l(e.hero, t, .72)),
          x = e.r2.length > 0 && e.r3.length > 0 && h + l(e.r2, D) + .5 + l(e.r3, Rt.Vm.r3) <= g && !i ? "".concat((.81 * D + .3 - .81 * Rt.Vm.r3 - .9 * D).toFixed(2), "em") : i ? 0 : "-0.38em",
          y = (0, m.jsxs)(m.Fragment, {
            children: [e.r1.length > 0 && T(M(e.r1, u(Rt.Vm.r1, a())), {
              position: "relative",
              zIndex: 2
            }), e.r2.length > 0 && T(M(e.r2, s(D, f({
              weight: 800
            }))), {
              marginLeft: "".concat(h, "em"),
              marginTop: e.r1.length ? "-0.42em" : 0,
              position: "relative",
              zIndex: 2
            })]
          });
        return (0, m.jsxs)("span", {
          className: "dyn-luxe-caption",
          style: (0, o.A)((0, o.A)({}, I), {}, {
            alignItems: "flex-start"
          }),
          children: [i ? (0, m.jsx)("span", {
            style: {
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "flex-start",
              marginBottom: "".concat(Rt.Vm.splitGapEm, "em")
            },
            children: y
          }) : y, e.r3.length > 0 && T(M(e.r3, s(Rt.Vm.r3, a())), {
            alignSelf: "flex-end",
            marginTop: x,
            position: "relative",
            zIndex: 2
          }), z({
            alignSelf: "center",
            marginTop: e.r1.length || e.r2.length || e.r3.length ? "-".concat((d(t) + .2).toFixed(2), "em") : 0
          }, [{
            cls: "luxe-left-far-self",
            at: r
          }], {
            scale: t,
            mainStart: n
          }), e.tail.length > 0 && T(M(e.tail, s(Rt.Vm.tail, f())), {
            alignSelf: "flex-end",
            marginTop: "-".concat((p(t) + .1).toFixed(2), "em"),
            position: "relative",
            zIndex: 2
          })]
        });
      }
      const A = Rt.ax.hero,
        E = Math.max(0, r - Rt.TE),
        w = e => e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" ").length,
        k = .6 * w(e.r2) * Rt.ax.r2 + .72 * w(e.hero) * A + (e.r2.length ? .15 : 0),
        B = Math.min(1, Rt.ax.rowMaxEm / Math.max(1e-6, k)),
        S = Math.max(0, .955 * A - .81 * Rt.ax.r2);
      return (0, m.jsxs)("span", {
        className: "dyn-luxe-caption".concat(Ji || l ? " villa-exit-right-self" : ""),
        style: (0, o.A)((0, o.A)({}, I), {}, {
          alignItems: "flex-start",
          animationDelay: "".concat(E, "s")
        }, y(E)),
        children: [e.r1.length > 0 && T(M(e.r1, u(Rt.ax.r1, f())), {
          marginLeft: "0.35em",
          position: "relative",
          zIndex: 2
        }), (0, m.jsxs)("span", {
          style: {
            display: "inline-flex",
            alignItems: "flex-start",
            whiteSpace: "nowrap",
            fontSize: "".concat(B.toFixed(3), "em"),
            marginTop: e.r1.length ? "-".concat(((d(A) + .3) * B).toFixed(2), "em") : 0
          },
          children: [e.r2.length > 0 && (0, m.jsx)("span", {
            style: {
              display: "inline-block",
              marginTop: "".concat(S.toFixed(2), "em"),
              marginRight: "0.12em",
              position: "relative",
              zIndex: 2
            },
            children: M(e.r2, {
              sizeEm: Rt.ax.r2,
              weight: 600,
              anim: "luxe-left-far",
              delayAt: F
            })
          }), z(void 0, [{
            cls: "luxe-left-far-self",
            at: F(e.hero[0])
          }], {
            scale: A,
            mainStart: n
          })]
        }), e.tail.length > 0 && T(M(e.tail, s(Rt.ax.tail, f())), {
          alignSelf: "flex-end",
          marginTop: "-".concat((p(A) + .1).toFixed(2), "em"),
          position: "relative",
          zIndex: 2
        })]
      }, "".concat(t, ":villa-flash"));
    }
    if (4 === c) {
      var re;
      const e = x[1] || Rt.Vt,
        t = {
          sizeEm: Rt.H5,
          italic: !0,
          weight: Rt.mh,
          font: e,
          anim: "luxe-left",
          styleAt: () => ({
            letterSpacing: "0.02em"
          })
        },
        i = D.highlight || [];
      let a = 0;
      for (let o = 1; o < i.length && (0, Rt.hP)(k, i[o], n); o += 1) a = o;
      const u = i[a],
        s = Math.max(0, Number(null !== (re = null === u || void 0 === u ? void 0 : u.start) && void 0 !== re ? re : n) - n);
      return (0, m.jsxs)("span", {
        className: "dyn-luxe-caption",
        style: (0, o.A)((0, o.A)({}, I), {}, {
          alignItems: "stretch"
        }),
        children: [D.l1.length > 0 && T(M(D.l1, t), {
          textAlign: "left",
          marginBottom: "-0.55em",
          position: "relative",
          zIndex: 2
        }), u && (0, m.jsx)(r.Fragment, {
          children: z(void 0, [0 === a ? {
            cls: "luxe-up-self"
          } : {
            cls: "luxe-up-self",
            at: s,
            live: 0
          }], (0, o.A)({
            group: [u],
            slot: "hl".concat(a)
          }, a > 0 && !l ? {
            mainStart: n
          } : null))
        }, "hl".concat(a)), D.l3.length > 0 && T(M(D.l3, t), {
          textAlign: "right",
          marginTop: D.l1.length ? "-1.25em" : "-0.35em",
          position: "relative",
          zIndex: 2
        })]
      });
    }
    if (3 === c) {
      const e = Math.max(0, i - n - .35),
        r = Math.max(0, e - .6),
        a = e => {
          var t;
          return Math.min(r, Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n));
        };
      return (0, m.jsx)("span", {
        className: "dyn-luxe-caption".concat(Ji || l ? " luxe-exit-right-self" : ""),
        style: (0, o.A)({
          display: "inline-flex",
          animationDelay: "".concat(e, "s")
        }, y(e)),
        children: (0, m.jsxs)("span", {
          style: (0, o.A)((0, o.A)({}, I), {}, {
            alignItems: "flex-start"
          }),
          children: [(0, m.jsxs)("span", {
            style: {
              display: "inline-flex",
              position: "relative"
            },
            children: [D.top.length > 0 && z(void 0, [{
              cls: "luxe-left-far-self",
              at: a(D.top[0])
            }], {
              group: D.top,
              slot: "top",
              mainStart: n,
              light: (0, Rt.Gt)(F[0], .35),
              dark: (0, Rt.Gt)(F[1], .45)
            }), D.mid.length > 0 && T(M(D.mid, {
              sizeEm: Rt.Gi,
              anim: "luxe-left-far",
              delayAt: a,
              styleAt: () => ({
                letterSpacing: "0.06em"
              })
            }), D.top.length ? {
              position: "absolute",
              right: "-0.4em",
              bottom: "0.6em",
              zIndex: 2
            } : {
              position: "relative",
              zIndex: 2
            })]
          }), (0, m.jsxs)("span", {
            style: {
              display: "inline-flex",
              position: "relative",
              marginTop: D.top.length || D.mid.length ? "-0.95em" : 0,
              marginLeft: D.top.length ? "0.7em" : 0
            },
            children: [z(void 0, [{
              cls: "luxe-left-far-self",
              at: a(D.hero[0])
            }], {
              bpMain: !D.top.length,
              mainStart: n
            }), D.tail.length > 0 && T(M(D.tail, {
              sizeEm: Rt.Gi,
              anim: "luxe-left-far",
              delayAt: a,
              styleAt: () => ({
                letterSpacing: "0.06em"
              })
            }), {
              position: "absolute",
              right: "-0.4em",
              bottom: "0.6em",
              zIndex: 2
            })]
          })]
        })
      }, "".concat(t, ":luxe-headline"));
    }
    return (0, m.jsx)("span", {
      className: "dyn-luxe-caption",
      style: I,
      children: z(void 0, [{
        cls: "luxe-up-far-self",
        at: 0
      }], {
        group: D.main,
        slot: "main",
        mainStart: n,
        sub: D.sub
      })
    });
  }
  if (b.dynDoctor) {
    var ie;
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
    const l = Nt.O.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Nt.hg)(0),
      u = sc(t, _d, a.length),
      c = (0, Nt.WF)(l, a, "main"),
      d = tc(u, c) ? u : null,
      p = (0, Nt.o_)(t, _d, a.length),
      D = (0, Nt.vm)(l, a, d, p, e => e.word).slots,
      h = b.doctorInk || b.color || Nt.iB,
      F = b.doctorBox || Nt.go,
      g = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || Nt.EY,
      x = ka.width || 360,
      C = ka.height || 640,
      A = e => {
        const t = String(e),
          n = (b.textCase || "uppercase").toLowerCase();
        return "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : "none" === n ? t : t.toUpperCase();
      },
      E = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (ie = Qi.current) || void 0 === ie ? void 0 : ie.currentTime) || 0,
      v = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      k = function (e) {
        var a, l;
        let u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const s = v(e),
          c = "".concat(t, ":").concat(s),
          d = _d[c] || null,
          p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
          D = w(A(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, d && d.transition),
          f = i && (op === c || lp.includes(c)),
          E = u.role || "normal",
          k = !!u.reversed,
          B = d && "number" === typeof d.scale ? d.scale : 1,
          S = d && "number" === typeof d.dx ? d.dx : 0,
          j = d && "number" === typeof d.dy ? d.dy : 0,
          M = d && d.fontFamily || g,
          T = d && d.color || (k ? F : h),
          I = k ? h : F,
          z = u.sizeEm || Nt.f8,
          W = Math.max(0, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n),
          L = Number.isFinite(Number(u.delay)) ? Number(u.delay) : W,
          P = Number.isFinite(Number(u.seek)) ? Number(u.seek) : W;
        let N = u.anim || "anim-slide-up";
        if (d && void 0 !== d.transition) {
          const e = "none" !== d.transition && "default" !== d.transition && d.transition ? (0, Te.A5)(d.transition) : null;
          N = e && e.cssClass ? e.cssClass : "";
        }
        const R = (0, m.jsx)("span", {
            style: {
              display: "inline-block",
              transform: "scaleY(".concat(Nt.Zj, ")"),
              transformOrigin: "center center",
              color: T,
              WebkitTextFillColor: T
            },
            children: A(null === e || void 0 === e ? void 0 : e.word)
          }),
          O = (0, m.jsx)("span", {
            className: N ? "word-span" : void 0,
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)("'".concat(M, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
              fontWeight: b.fontWeight || 400,
              fontSize: "".concat(z * p, "em"),
              letterSpacing: Nt.oG,
              lineHeight: Nt.zr,
              whiteSpace: "nowrap",
              animationDelay: "".concat(pa.current ? P : L, "s")
            }, "main" === E ? (0, o.A)({}, pa.current ? {
              filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.55)"
            }) : {
              background: I,
              borderRadius: u.radius || Nt.jR,
              padding: "".concat(Nt.vS, "em ").concat(Nt.Qw, "em")
            }), y(P)),
            children: R
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": "main" === E ? "1" : void 0,
          onMouseDown: i ? e => Qy(e, c) : void 0,
          onTouchStart: i ? e => Qy(e, c) : void 0,
          style: (0, o.A)({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(S / 100 * x, "px, ").concat(j / 100 * C, "px) scale(").concat(B, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }, u.style || null),
          children: [D || (N ? (0, m.jsx)("span", {
            className: N,
            style: {
              display: "inline-flex"
            },
            children: O
          }) : O), f && (0, m.jsx)("span", {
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
      B = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const n = (e || []).length;
        return (e || []).map((e, r) => k(e, (0, o.A)((0, o.A)({}, t), {}, {
          radius: (0, Nt.BN)(r, n),
          style: (0, o.A)((0, o.A)({}, t.style || null), r > 0 ? {
            marginLeft: "".concat(Nt.LS - Nt.hW, "em")
          } : null)
        })));
      },
      S = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: Nt.zr
      };
    if (2 === l) {
      var ae, le;
      const e = "second" === (0, Nt.J2)(E, D, n),
        t = e ? D.second : D.first,
        o = e ? Math.max(0, Number(null !== (ae = null === (le = D.second[0]) || void 0 === le ? void 0 : le.start) && void 0 !== ae ? ae : n) - n) : 0,
        r = e => {
          var t;
          return Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n - o);
        };
      return (0, m.jsx)("span", {
        className: "dyn-doctor-caption",
        style: S,
        children: (0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: (t || []).map((e, t, n) => k(e, {
            reversed: !0,
            sizeEm: Nt.f8,
            delay: r(e),
            radius: (0, Nt.BN)(t, n.length),
            style: t > 0 ? {
              marginLeft: "".concat(Nt.LS - Nt.hW, "em")
            } : void 0
          }))
        }, e ? "second" : "first")
      });
    }
    if (4 === l) return (0, m.jsxs)("span", {
      className: "dyn-doctor-caption",
      style: S,
      children: [(0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: B(D.l1, {
          sizeEm: Nt.f8
        })
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(Nt.ZC, "em")
        },
        children: B(D.l2, {
          sizeEm: Nt.f8
        })
      })]
    });
    if (3 === l) {
      let e = 0;
      for (let o = 0; o < (D.rotate || []).length && (0, Nt.IX)(E, D.rotate[o], n); o += 1) e = o;
      const t = (D.rotate || [])[e];
      return (0, m.jsxs)("span", {
        className: "dyn-doctor-caption",
        style: S,
        children: [(0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: B(D.line1, {
            sizeEm: Nt.f8
          })
        }), (0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(Nt.ZC, "em")
          },
          children: D.main.map((e, t) => k(e, {
            role: "main",
            sizeEm: Nt.tm,
            style: t > 0 ? {
              marginLeft: "0.25em"
            } : void 0
          }))
        }), (0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(Nt.wL, "em")
          },
          children: t ? k(t, {
            reversed: !0,
            sizeEm: Nt.f8,
            delay: 0
          }) : null
        })]
      });
    }
    return (0, m.jsxs)("span", {
      className: "dyn-doctor-caption",
      style: S,
      children: [(0, m.jsxs)("span", {
        style: {
          display: "block",
          position: "relative",
          whiteSpace: "nowrap",
          transform: "translateY(".concat(Nt.ky, "em)")
        },
        children: [D.main.map((e, t) => k(e, {
          role: "main",
          sizeEm: Nt.b1,
          anim: "anim-slide-up",
          style: t > 0 ? {
            marginLeft: "0.25em"
          } : void 0
        })), D.inside.length > 0 && (0, m.jsx)("span", {
          style: {
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "translateY(".concat((0, Nt.Hk)(Nt.b1).toFixed(4), "em)"),
            pointerEvents: "none"
          },
          children: D.inside.map(e => k(e, {
            role: "inside",
            sizeEm: Nt._r,
            anim: "anim-slide-right",
            style: {
              pointerEvents: i ? "auto" : "none"
            }
          }))
        })]
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(Nt._S, "em")
        },
        children: B(D.normal, {
          sizeEm: Nt.f8
        })
      })]
    });
  }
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
  if (b.dynSimple) {
    var ce;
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
    const l = Dn.PU.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Dn.Cu)(0),
      u = (0, Dn.kj)(l, a, (0, Dn.Sv)(t, _d, a.length)).slots,
      c = b.simpleBoxColor || Dn.nB,
      d = b.simpleBoxTextColor || (0, Dn.Cx)(c),
      p = b.simpleTextColor || Dn.J$,
      D = (0, Dn.FX)(c),
      h = b.simpleBoldWeight || Dn.wX,
      F = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      g = F[0] || b.fontFamily || Dn.xi,
      x = e => F[e] || g,
      C = ka.width || 360,
      A = ka.height || 640,
      E = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      v = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (ce = Qi.current) || void 0 === ce ? void 0 : ce.currentTime) || 0,
      k = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      B = e => Math.max(0, Number(null === e || void 0 === e ? void 0 : e.start) - n) || 0,
      S = function (e, a) {
        var l;
        let u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (!e) return null;
        const s = k(e),
          c = "".concat(t, ":").concat(s),
          F = _d[c] || null,
          f = F && "number" === typeof F.sizeMul && F.sizeMul > 0 ? F.sizeMul : 1,
          g = w(E(null !== (l = null === e || void 0 === e ? void 0 : e.word) && void 0 !== l ? l : e), c, F, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, F && F.transition),
          b = i && (op === c || lp.includes(c)),
          v = F && "number" === typeof F.scale ? F.scale : 1,
          B = F && "number" === typeof F.dx ? F.dx : 0,
          S = F && "number" === typeof F.dy ? F.dy : 0,
          j = Number(u.delay) || 0,
          M = Number.isFinite(Number(u.seek)) ? Number(u.seek) : j,
          T = "thin" === a,
          I = F && F.color || ("boxed" === a ? d : "highlight" === a ? D : p);
        return (0, m.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": "boxed" === a || "highlight" === a ? "1" : void 0,
          onMouseDown: i ? e => Qy(e, c) : void 0,
          onTouchStart: i ? e => Qy(e, c) : void 0,
          style: (0, o.A)((0, o.A)({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline"
          }, F && F.textCase ? {
            textTransform: "none" === F.textCase ? "none" : F.textCase
          } : null), {}, {
            transform: "translate(".concat(B / 100 * C, "px, ").concat(S / 100 * A, "px) scale(").concat(v, ") rotate(").concat(F && "number" === typeof F.rotation ? F.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: b ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [g, !g && (0, m.jsx)("span", {
            className: "word-span".concat(u.anim ? " ".concat(u.anim) : ""),
            style: (0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)("'".concat(F && F.fontFamily || x(Number.isInteger(u.line) ? u.line : T ? 0 : 1), "', sans-serif"), e.word),
              fontWeight: T ? Dn.i2 : h,
              fontSize: "".concat((u.sizeEm || 1) * f, "em"),
              letterSpacing: T ? Dn.OA : Dn.vd,
              lineHeight: Dn.mM,
              color: I,
              WebkitTextFillColor: I,
              whiteSpace: "nowrap",
              animationDelay: "".concat(pa.current ? M : j, "s")
            }, y(M)),
            children: E(e.word)
          }), b && (0, m.jsx)("span", {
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
      j = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        return (e || []).map((e, i) => {
          const a = r ? (0, o.A)((0, o.A)({}, n), r(e, i)) : n;
          return 0 === i ? S(e, t, a) : [" ", S(e, t, a)];
        });
      },
      M = function (e, t, n) {
        let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n;
        return (0, m.jsxs)("span", {
          style: {
            display: "inline-block",
            position: "relative",
            fontSize: "".concat(t, "em"),
            padding: "".concat(Dn.Mw, "em ").concat(Dn.HK, "em"),
            lineHeight: Dn.mM,
            whiteSpace: "nowrap"
          },
          children: [(0, m.jsx)("span", {
            className: Dn.JI,
            "aria-hidden": "true",
            "data-bp-unit": "1",
            "data-bp-main": "1",
            style: (0, o.A)({
              position: "absolute",
              inset: 0,
              background: c,
              borderRadius: "".concat(Dn.v8, "em"),
              animationDelay: "".concat(pa.current ? r : n, "s")
            }, y(r))
          }), (0, m.jsx)("span", {
            style: {
              position: "relative",
              display: "inline-block"
            },
            children: e
          })]
        });
      },
      T = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return (0, m.jsx)("span", {
          className: "simple-caption",
          style: (0, o.A)({
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            lineHeight: Dn.mM
          }, n),
          children: e
        }, t);
      };
    if (3 === l) {
      const e = u.line1 || [],
        o = u.line2 || [],
        r = u.box || [],
        i = (0, Dn.l4)(v, r, n),
        a = i >= 0 ? r[i] : null;
      return T((0, m.jsxs)(m.Fragment, {
        children: [e.length > 0 && (0, m.jsx)("span", {
          className: Dn.LF,
          style: {
            gridRow: 1,
            gridColumn: 2,
            justifySelf: "center",
            whiteSpace: "nowrap",
            marginBottom: "".concat(Dn.i4, "em"),
            transform: "translateX(".concat(-Dn.iA, "em)")
          },
          children: j(e, "thin", {
            sizeEm: Dn.iI
          }, e => ({
            delay: B(e)
          }))
        }), o.length > 0 && (0, m.jsx)("span", {
          className: Dn.Ym,
          style: {
            gridRow: 2,
            gridColumn: "1 / 3",
            justifySelf: "end",
            whiteSpace: "nowrap",
            marginBottom: "".concat(Dn.i4, "em")
          },
          children: j(o, "big", {
            sizeEm: Dn.Rt
          }, e => ({
            delay: B(e)
          }))
        }), r.length > 0 && (0, m.jsxs)("span", {
          style: {
            gridRow: 2,
            gridColumn: 3,
            justifySelf: "start",
            alignSelf: "end",
            display: "inline-grid",
            whiteSpace: "nowrap",
            paddingLeft: "".concat(Dn.nq, "em")
          },
          children: [r.map((e, t) => (0, m.jsx)("span", {
            "aria-hidden": "true",
            style: {
              gridArea: "1 / 1",
              visibility: "hidden",
              pointerEvents: "none",
              display: "inline-block",
              fontSize: "".concat(Dn.ES, "em"),
              padding: "".concat(Dn.Mw, "em ").concat(Dn.HK, "em"),
              lineHeight: Dn.mM,
              whiteSpace: "nowrap",
              fontFamily: (0, It.oc)("'".concat(x(2), "', sans-serif"), e.word),
              fontWeight: h,
              letterSpacing: Dn.vd
            },
            children: E(e.word)
          }, "sdsz_".concat(t))), a && (0, m.jsx)("span", {
            style: {
              gridArea: "1 / 1",
              justifySelf: "start",
              alignSelf: "end"
            },
            children: M(S(a, "boxed", {
              sizeEm: 1,
              line: 2,
              anim: Dn.Xz,
              delay: 0,
              seek: B(a)
            }), Dn.ES, 0, B(a))
          }, "sdbox_".concat(i))]
        })]
      }), "".concat(t, "_l3"), {
        display: "inline-grid",
        gridTemplateColumns: "auto auto auto",
        alignItems: "center"
      });
    }
    if (2 === l) {
      var de;
      const e = u.line1 || [],
        o = u.rest || [],
        r = (0, Dn.l4)(v, o, n),
        i = Number(null === (de = o[0]) || void 0 === de ? void 0 : de.start),
        a = (!Number.isFinite(i) || v + .001 >= i) && r >= 0 ? o[r] : null;
      return T((0, m.jsxs)(m.Fragment, {
        children: [e.length > 0 && (0, m.jsx)("span", {
          className: Dn.kd,
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginBottom: "".concat(Dn._o, "em")
          },
          children: j(e, "thin", {
            sizeEm: Dn.vu
          }, e => ({
            delay: B(e)
          }))
        }), a && (0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: S(a, "highlight", {
            sizeEm: Dn.aR,
            anim: Dn.B_,
            delay: 0,
            seek: B(a)
          })
        }, "sdslot_".concat(r))]
      }), "".concat(t, "_l2"));
    }
    const I = u.line1 || [],
      z = u.rest || [],
      W = z.length ? B(z[0]) : 0;
    return T((0, m.jsxs)(m.Fragment, {
      children: [I.length > 0 && (0, m.jsx)("span", {
        className: Dn.Jz,
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginBottom: "".concat(Dn.fo, "em")
        },
        children: j(I, "thin", {
          sizeEm: Dn.uh
        }, e => ({
          delay: B(e)
        }))
      }), z.length > 0 && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: M(j(z, "boxed", {
          sizeEm: 1
        }, e => {
          const t = Math.max(W, B(e));
          return {
            delay: t,
            anim: t < W + Dn.oL ? Dn.aX : Dn.pu
          };
        }), Dn.Yr, W)
      })]
    }), "".concat(t, "_l1"));
  }
  if (b.dynClassic) {
    var pe;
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
    const l = Pt.NZ.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Pt.kf)(0),
      u = sc(t, _d, a.length),
      c = (0, Pt.JR)(l, a),
      d = tc(u, c) ? u : null,
      p = (0, Pt.of)(l, a, d, e => e.word),
      D = p.slots,
      h = b.color || Pt.bG,
      F = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || Pt.Vg,
      g = ka.width || 360,
      x = ka.height || 640,
      y = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      C = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (pe = Qi.current) || void 0 === pe ? void 0 : pe.currentTime) || 0,
      A = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      E = function (e) {
        var a;
        let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const u = A(e),
          s = "".concat(t, ":").concat(u),
          c = _d[s] || null,
          d = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1,
          p = w(y(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), s, c, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, c && c.transition),
          D = i && (op === s || lp.includes(s)),
          f = c && "number" === typeof c.scale ? c.scale : 1,
          b = c && "number" === typeof c.dx ? c.dx : 0,
          E = c && "number" === typeof c.dy ? c.dy : 0,
          v = c && c.color || h,
          k = c && c.fontFamily || F,
          B = l.sizeEm || Pt.vz,
          S = (0, Pt.N)(C, e, n);
        return (0, m.jsxs)("span", {
          "data-solo-key": s,
          "data-bp-unit": "1",
          "data-bp-main": B >= Pt.Ct ? "1" : void 0,
          onMouseDown: i ? e => Qy(e, s) : void 0,
          onTouchStart: i ? e => Qy(e, s) : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)({}, c && c.textCase ? {
            textTransform: "none" === c.textCase ? "none" : c.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            fontFamily: (0, It.oc)("'".concat(k, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: Pt.Km,
            fontSize: "".concat(B * d, "em"),
            letterSpacing: Pt.N4,
            lineHeight: Pt.gb,
            color: v,
            WebkitTextFillColor: v,
            whiteSpace: "nowrap",
            opacity: S ? 1 : 0,
            transform: "translate(".concat(b / 100 * g, "px, ").concat(E / 100 * x, "px) scale(").concat(f, ") rotate(").concat(c && "number" === typeof c.rotation ? c.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }, pa.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }), l.style || null),
          children: [p || y(null === e || void 0 === e ? void 0 : e.word), D && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, s),
            onTouchStart: e => Vy(e, s),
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
        }, s);
      },
      v = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return e && e.length ? (0, m.jsx)(Wt, {
          videoRef: Qi,
          words: e.map(e => y(e.word)),
          timings: e,
          blockEnd: r,
          isCapturing: pa.current,
          currentTime: oa,
          fontFamily: F,
          fontWeight: Pt.Km,
          fontSizeEm: t.sizeEm || Pt.wG,
          letterSpacing: Pt.N4,
          color: h,
          align: t.align || "center",
          inline: !!t.inline,
          lineHeight: t.lineHeight || Pt.gb
        }) : null;
      },
      k = e => {
        if (!e || !e.length) return null;
        let t = 0;
        for (let o = 0; o < e.length && (0, Pt.N)(C, e[o], n); o += 1) t = o;
        return e[t];
      },
      B = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: Pt.gb
      },
      S = e => (0, o.A)({
        width: 0,
        minWidth: "100%",
        boxSizing: "border-box",
        whiteSpace: "nowrap"
      }, e);
    return 2 === l ? (0, m.jsx)("span", {
      className: "dyn-classic-caption",
      style: B,
      children: E(k(D.carousel), {
        sizeEm: Pt.vz
      })
    }) : 3 === l ? (0, m.jsxs)("span", {
      className: "dyn-classic-caption",
      style: B,
      children: [(0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          transform: "translateY(".concat((0, Pt.GR)(Pt.vz).toFixed(3), "em)")
        },
        children: D.pair.map((e, t) => E(e, {
          sizeEm: Pt.vz,
          style: t > 0 ? {
            marginLeft: "".concat(Pt.Q8, "em")
          } : null
        }))
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          marginTop: "".concat((Pt.JL + Pt.QQ).toFixed(3), "em")
        },
        children: D.stack.map((e, t) => (0, m.jsx)("span", {
          style: (0, o.A)({
            display: "block",
            whiteSpace: "nowrap"
          }, t > 0 ? {
            marginTop: "".concat(Pt.w1, "em")
          } : null),
          children: E(e, {
            sizeEm: Pt.vz
          })
        }, "cl3_".concat(t)))
      })]
    }) : 4 === l ? (0, m.jsxs)("span", {
      className: "dyn-classic-caption",
      style: (0, o.A)((0, o.A)({}, B), {}, {
        display: "inline-grid",
        gridTemplateColumns: "max-content",
        justifyItems: "stretch"
      }),
      children: [(0, m.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap"
        },
        children: D.l1.map(e => E(e, {
          sizeEm: Pt.vz
        }))
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap",
          marginTop: "".concat(Pt.w1, "em")
        },
        children: D.l2.map(e => E(e, {
          sizeEm: Pt.Ct
        }))
      }), (0, m.jsxs)("span", {
        style: S({
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginTop: "".concat(Pt.QE, "em")
        }),
        children: [(0, m.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: D.l3Left.map(e => E(e, {
            sizeEm: Pt.wG
          }))
        }), (0, m.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: D.l3Right.length > 1 ? v(D.l3Right, {
            align: "right",
            inline: !0,
            sizeEm: Pt.wG
          }) : D.l3Right.map(e => E(e, {
            sizeEm: Pt.wG
          }))
        })]
      })]
    }) : (0, m.jsxs)("span", {
      className: "dyn-classic-caption",
      style: B,
      children: [(0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          transform: "translateY(".concat((0, Pt.GR)(Pt.HJ).toFixed(3), "em)")
        },
        children: p.main.map((e, t) => E(e, {
          sizeEm: Pt.HJ,
          style: t > 0 ? {
            marginLeft: "0.25em"
          } : void 0
        }))
      }), (0, m.jsxs)("span", {
        style: {
          display: "inline-grid",
          gridTemplateColumns: "max-content",
          justifyItems: "stretch",
          marginTop: "".concat(Pt.JL, "em")
        },
        children: [(0, m.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap"
          },
          children: D.line1.map(e => E(e, {
            sizeEm: Pt.wG
          }))
        }), (0, m.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap",
            marginTop: "".concat(Pt.w1, "em")
          },
          children: D.line2.map(e => E(e, {
            sizeEm: Pt.vz
          }))
        }), (0, m.jsxs)("span", {
          style: S({
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginTop: "".concat(Pt.NG, "em")
          }),
          children: [(0, m.jsx)("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: D.line3Left.map(e => E(e, {
              sizeEm: Pt.wG
            }))
          }), (0, m.jsx)("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: D.line3Right.length > 1 ? v(D.line3Right, {
              align: "right",
              inline: !0,
              sizeEm: Pt.wG
            }) : D.line3Right.map(e => E(e, {
              sizeEm: Pt.wG
            }))
          })]
        })]
      })]
    });
  }
  if (b.dynEstate) {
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
    const l = Tt.Kd.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Tt.BD)(0),
      u = sc(t, _d, a.length),
      c = (0, Tt.mA)(l, a),
      d = tc(u, c) ? u : null,
      p = 1 === l ? (0, Tt.FD)(t, _d, a.length) : null,
      D = (0, Tt.h)(l, a, d, e => e.word, p),
      h = b.estateSubColor || Tt.FE,
      F = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      g = F[0] || Tt.sX,
      x = F[2] || b.fontFamily || "Montserrat",
      C = ka.width || 360,
      E = ka.height || 640,
      v = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t.toLowerCase();
      },
      k = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      B = function (e) {
        var a, l;
        let u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const s = k(e),
          c = "".concat(t, ":").concat(s),
          d = _d[c] || null,
          p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
          D = w(v(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, d && d.transition),
          F = i && (op === c || lp.includes(c)),
          f = u.style || {},
          x = f.transform,
          b = (0, A.A)(f, Mu),
          B = !!u.bold,
          S = Math.max(0, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n),
          j = d && "number" === typeof d.scale ? d.scale : 1,
          M = d && "number" === typeof d.dx ? d.dx : 0,
          T = d && "number" === typeof d.dy ? d.dy : 0,
          I = d && d.color || h,
          z = d && d.fontFamily || g,
          W = _d[c];
        let L = u.anim || (u.lastLine ? "anim-slide-up" : "anim-slide-left");
        if (W && void 0 !== W.transition) {
          const e = "none" !== W.transition && "default" !== W.transition && W.transition ? (0, Te.A5)(W.transition) : null;
          L = e && e.cssClass ? e.cssClass : "";
        }
        const P = (0, m.jsx)("span", {
          className: L ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)("'".concat(z, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: B ? Tt.Z$ : Tt.fc,
            fontSize: "".concat((B ? Tt.p0 : Tt.t0) * p, "em"),
            letterSpacing: B ? Tt.yR : Tt.oS
          }, u.lineHeight ? {
            lineHeight: u.lineHeight
          } : null), {}, {
            color: I,
            WebkitTextFillColor: I,
            whiteSpace: "nowrap",
            animationDelay: "".concat(S, "s")
          }, pa.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }), y(S)),
          children: v(null === e || void 0 === e ? void 0 : e.word)
        });
        return (0, m.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": B ? "1" : void 0,
          onMouseDown: i ? e => Qy(e, c) : void 0,
          onTouchStart: i ? e => Qy(e, c) : void 0,
          style: (0, o.A)((0, o.A)({}, d && d.textCase ? {
            textTransform: "none" === d.textCase ? "none" : d.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "".concat(x ? "".concat(x, " ") : "", "translate(").concat(M / 100 * C, "px, ").concat(T / 100 * E, "px) scale(").concat(j, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: F ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }, b),
          children: [D || (L ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: P
          }) : P), F && (0, m.jsx)("span", {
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
      S = function (e) {
        var a;
        let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e || !e.length) return null;
        const u = e[0],
          s = k(u),
          c = "".concat(t, ":").concat(s),
          d = _d[c] || null,
          p = i && (op === c || lp.includes(c)),
          D = d && "number" === typeof d.scale ? d.scale : 1,
          F = d && "number" === typeof d.dx ? d.dx : 0,
          f = d && "number" === typeof d.dy ? d.dy : 0,
          g = d && d.color || b.estateLightColor || Tt.QJ,
          y = e.slice(1),
          v = w(String((null === u || void 0 === u ? void 0 : u.word) || ""), c, d, Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.start)) ? Number(u.start) : n, Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.end)) ? Number(u.end) : r, d && d.transition),
          B = (() => {
            if (!d || void 0 === d.transition) return null;
            if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
            const e = (0, Te.A5)(d.transition);
            return e && e.cssClass || null;
          })(),
          S = l.style || {},
          j = S.transform,
          M = (0, A.A)(S, Tu),
          T = (0, m.jsx)(Mt.A, {
            videoRef: Qi,
            mainWord: l.carousel ? String((null === u || void 0 === u ? void 0 : u.word) || "") : e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
            subWords: l.carousel ? y.map(e => String(e.word || "")) : [],
            subTimings: l.carousel ? y : [],
            blockStart: n,
            blockEnd: r,
            mainStart: l.stableKey ? n : Number(null !== (a = null === u || void 0 === u ? void 0 : u.start) && void 0 !== a ? a : n),
            blockId: l.stableKey || "".concat(t, ":dynmain"),
            lightHex: g,
            darkHex: b.estateDarkColor || Tt.mu,
            subColor: h,
            fontFamily: x,
            mainScale: l.mainScale || Tt.jB,
            overlay: !!l.carousel,
            textCase: (b.textCase || "none").toLowerCase(),
            isCapturing: pa.current,
            currentTime: oa
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": "1",
          onMouseDown: i ? e => Qy(e, c) : void 0,
          onTouchStart: i ? e => Qy(e, c) : void 0,
          style: (0, o.A)({
            display: "block",
            position: "relative",
            marginTop: "".concat(Tt.Wx, "em"),
            transform: "".concat(j ? "".concat(j, " ") : "", "translate(").concat(F / 100 * C, "px, ").concat(f / 100 * E, "px) scale(").concat(D, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: l.origin || "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }, M),
          children: [v || (B ? (0, m.jsx)("span", {
            className: B,
            style: {
              display: "block"
            },
            children: T
          }) : T), p && (0, m.jsx)("span", {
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
        }, l.stableKey || "".concat(c, ":main"));
      },
      j = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return e && e.length ? (0, m.jsx)(Wt, {
          videoRef: Qi,
          words: e.map(e => v(e.word)),
          timings: e,
          blockEnd: r,
          isCapturing: pa.current,
          currentTime: oa,
          fontFamily: g,
          fontWeight: t.bold ? Tt.Z$ : Tt.fc,
          fontSizeEm: t.sizeEm || (t.bold ? Tt.p0 : Tt.t0),
          letterSpacing: t.bold ? Tt.yR : Tt.oS,
          color: h,
          align: t.align || "center",
          inline: !!t.inline,
          lineHeight: t.lineHeight || (t.inline ? 1 : 1.25),
          outDir: t.outDir || "left",
          clip: !1 !== t.clip
        }) : null;
      },
      M = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: .9
      },
      T = D.slots;
    if (3 === l) return (0, m.jsx)("span", {
      className: "dyn-estate-caption",
      style: M,
      children: j(T.carousel, {
        align: "center",
        sizeEm: Tt.e8,
        outDir: "right",
        clip: !1
      })
    });
    if (1 === l) return (0, m.jsxs)("span", {
      className: "dyn-estate-caption",
      style: M,
      children: [(0, m.jsxs)("span", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontSize: "".concat(Tt.nm, "em"),
          transform: "translateY(".concat(Tt.RW, "em)")
        },
        children: [(0, m.jsxs)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: [T.line1Thin.map(e => B(e, {
            style: {
              marginRight: "".concat(Tt.FQ, "em")
            }
          })), [...T.line1Bold, ...T.line1Extra].map((e, t) => B(e, {
            bold: !0,
            anim: "anim-slide-right",
            style: {
              marginLeft: "".concat(0 === t ? Tt.Se : Tt.FQ, "em"),
              transform: "translateY(".concat(Tt.pD, "em)")
            }
          }))]
        }), S(D.main)]
      }), T.bottomHero.length > 0 && ((e, o, a, l, u) => {
        const s = k(T.bottomHero[0]),
          c = "".concat(t, ":").concat(s),
          d = _d[c] || null,
          p = i && op === c,
          D = d && "number" === typeof d.scale ? d.scale : 1,
          F = d && "number" === typeof d.dx ? d.dx : 0,
          f = d && "number" === typeof d.dy ? d.dy : 0,
          g = w(String((null === (e = T.bottomHero[0]) || void 0 === e ? void 0 : e.word) || ""), c, d, Number.isFinite(Number(null === (o = T.bottomHero[0]) || void 0 === o ? void 0 : o.start)) ? Number(T.bottomHero[0].start) : n, Number.isFinite(Number(null === (a = T.bottomHero[0]) || void 0 === a ? void 0 : a.end)) ? Number(T.bottomHero[0].end) : r, d && d.transition),
          y = (() => {
            if (!d || void 0 === d.transition) return null;
            if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
            const e = (0, Te.A5)(d.transition);
            return e && e.cssClass || null;
          })(),
          A = (0, m.jsx)(Mt.A, {
            videoRef: Qi,
            mainWord: T.bottomHero.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
            subWords: T.bottomSlide.map(e => String(e.word || "")),
            subTimings: T.bottomSlide,
            blockStart: n,
            blockEnd: r,
            mainStart: Number(null !== (l = null === (u = T.bottomHero[0]) || void 0 === u ? void 0 : u.start) && void 0 !== l ? l : n),
            blockId: "".concat(t, ":dynbottom"),
            bpMain: !1,
            lightHex: b.estateLightColor || Tt.QJ,
            darkHex: b.estateDarkColor || Tt.mu,
            subColor: h,
            fontFamily: x,
            overlay: !0,
            textCase: (b.textCase || "none").toLowerCase(),
            isCapturing: pa.current,
            currentTime: oa
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Qy(e, c) : void 0,
          onTouchStart: i ? e => Qy(e, c) : void 0,
          style: {
            display: "block",
            position: "relative",
            marginTop: "".concat(Tt.Tw, "em"),
            transform: "translate(".concat(F / 100 * C, "px, ").concat(f / 100 * E, "px) scale(").concat(D, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          },
          children: [g || (y ? (0, m.jsx)("span", {
            className: y,
            style: {
              display: "block"
            },
            children: A
          }) : A), p && (0, m.jsx)("span", {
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
            title: "Resize group"
          })]
        });
      })()]
    });
    if (2 === l) {
      var De;
      const e = D.main,
        n = e.length > 1 ? (0, Tt.N5)(pa.current ? oa : (null === Qi || void 0 === Qi || null === (De = Qi.current) || void 0 === De ? void 0 : De.currentTime) || 0, e, r) : null,
        i = e[n ? n.idx : 0] || e[0];
      return (0, m.jsxs)("span", {
        className: "dyn-estate-caption",
        style: (0, o.A)((0, o.A)({}, M), {}, {
          alignItems: "flex-start",
          textAlign: "left"
        }),
        children: [T.bold.length > 0 && (0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: T.bold.map(e => B(e, {
            bold: !0
          }))
        }), (0, m.jsxs)("span", {
          "data-estate-line": "1",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(Tt.Rv, "em")
          },
          children: [(0, m.jsx)("span", {
            "data-estate-lineprobe": "1",
            "data-export-exclude": "1",
            style: {
              display: "inline-block",
              width: 0,
              height: 0
            }
          }), T.thin.map(e => B(e, {
            lineHeight: Tt.qc
          })), i && (0, m.jsx)("span", {
            style: {
              display: "inline-block",
              width: "".concat((0, Tt.Jh)(e.map(e => v(e.word)), Tt.kj, e.some(e => (0, zt.sp)(String(e.word || "")))).toFixed(3), "em"),
              textAlign: "left",
              verticalAlign: "".concat((0, Tt.p1)(Tt.kj).toFixed(4), "em"),
              marginLeft: "".concat(Tt.x1, "em")
            },
            children: (0, m.jsx)(Lt, {
              videoRef: Qi,
              timings: e,
              blockEnd: r,
              isCapturing: pa.current,
              currentTime: oa,
              children: S([i], {
                stableKey: "".concat(t, ":dynmain2"),
                mainScale: Tt.kj,
                style: {
                  marginTop: 0
                }
              })
            })
          })]
        })]
      });
    }
    const I = e => (0, o.A)({
      width: 0,
      minWidth: "100%",
      boxSizing: "border-box",
      paddingLeft: "".concat(Tt.Px, "em"),
      paddingRight: "".concat(Tt.Px, "em"),
      whiteSpace: "nowrap"
    }, e);
    return (0, m.jsxs)("span", {
      className: "dyn-estate-caption",
      style: (0, o.A)((0, o.A)({}, M), {}, {
        display: "inline-grid",
        gridTemplateColumns: "max-content",
        justifyItems: "stretch"
      }),
      children: [(0, m.jsxs)("span", {
        style: I({
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "".concat(Tt.FQ, "em")
        }),
        children: [(0, m.jsx)("span", {
          style: {
            display: "block"
          },
          children: T.l1Left.map(e => B(e, {
            lineHeight: Tt.qc
          }))
        }), (0, m.jsx)("span", {
          style: {
            display: "block",
            minWidth: 0
          },
          children: T.l1Right.length > 1 ? j(T.l1Right, {
            align: "right",
            inline: !0,
            lineHeight: Tt.qc
          }) : T.l1Right.map(e => B(e, {
            lineHeight: Tt.qc
          }))
        })]
      }), S(D.main), T.l3.length > 0 && (0, m.jsx)("span", {
        style: I({
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "".concat(Tt.Xu, "em")
        }),
        children: T.l3.map(e => B(e, {
          bold: !0,
          lastLine: !0
        }))
      })]
    });
  }
  if (b.estateTri) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = !f && !Ji && !pa.current,
      a = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)).filter(e => e.length);
    if (!a.length) return null;
    const l = a.length - 1,
      c = l >= 1 ? a[0] : [],
      p = l >= 2 ? a[1] : [],
      D = a[l],
      h = b.estateSubColor || an.VS,
      F = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      g = F[0] || "Inter",
      x = F[1] || g,
      C = F[2] || b.fontFamily || "Montserrat",
      A = (e, t) => {
        const n = String(e),
          o = rs(b, t, b.estateFlash ? "none" : "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      v = ((u ? u.transitionAssignments : Ep) || {})[t],
      k = !v || "default" === v,
      B = e => k && e <= 1 ? "anim-slide-left" : null,
      S = d && "default" !== d.id && d.cssClass ? d : null,
      j = S ? S.cssClass : "",
      M = !(!S || "char" !== S.type),
      T = S && S.delayBase || .04,
      I = (e, t, n) => {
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
        return i && void 0 !== i.transition ? o(i) : null !== n ? {
          cls: n,
          anim: !!n,
          role: !0
        } : {
          cls: j,
          anim: !!j,
          char: M,
          step: T
        };
      },
      z = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
      W = (e, t) => {
        const n = r && r[e] && r[e][t];
        if (n && z) {
          const e = z.findIndex(e => Number(e.start) === Number(n.start));
          if (e >= 0) return e;
        }
        let o = t;
        for (let r = 0; r < e; r += 1) o += a[r].length;
        return o;
      },
      L = ka.width || 360,
      P = ka.height || 640,
      N = (e, a, l, u) => {
        var c, d, p;
        const D = W(l, a),
          F = "".concat(t, ":").concat(D),
          f = "".concat(t, ":line").concat(l),
          C = _d[F] || null,
          v = r && r[l] && r[l][a] || null,
          k = i && op === F,
          S = !!b.estateFlash,
          j = S || 0 === l || 0 === a,
          M = w(e, F, C, null !== (c = v && v.start) && void 0 !== c ? c : n, null !== (d = v && v.end) && void 0 !== d ? d : null !== (p = null === s || void 0 === s ? void 0 : s.end) && void 0 !== p ? p : n, C && C.transition),
          T = I(F, f, B(l)),
          z = T.cls,
          N = T.anim,
          R = T.char,
          O = T.step,
          _ = v ? Math.max(0, Number(v.start) - n) : 0,
          H = C && "number" === typeof C.scale ? C.scale : 1,
          G = C && "number" === typeof C.dx ? C.dx : 0,
          U = C && "number" === typeof C.dy ? C.dy : 0,
          Z = C && C.fontFamily || (0 === l ? g : x),
          q = C && C.color || h,
          Y = (0, m.jsx)("span", {
            className: N && !R ? "word-span" : void 0,
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)("'".concat(Z, "', sans-serif"), e),
              fontWeight: S ? b.fontWeight || 500 : j ? b.fontWeight || 700 : 400,
              fontSize: S ? "".concat(ln.X6, "em") : kc(b, l, "".concat(j ? an.Pf : an.ou, "em")) || "".concat(j ? an.Pf : an.ou, "em"),
              letterSpacing: S ? "-0.01em" : j ? "-0.035em" : "-0.06em",
              color: q,
              WebkitTextFillColor: q,
              animationDelay: "".concat(_, "s")
            }, pa.current ? {
              filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.55)"
            }), y(_)),
            children: R ? E(A(e, l), _, O, n + _, null) : A(e, l)
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": F,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, F) : void 0,
          onTouchStart: i ? e => Qy(e, F) : void 0,
          style: (0, o.A)((0, o.A)({}, C && C.textCase ? {
            textTransform: "none" === C.textCase ? "none" : C.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            marginRight: a < u.length - 1 ? "".concat(an.O3, "em") : 0,
            transform: "translate(".concat(G / 100 * L, "px, ").concat(U / 100 * P, "px) scale(").concat(H, ") rotate(").concat(C && "number" === typeof C.rotation ? C.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: k ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [M, !M && (N ? (0, m.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: Y
          }) : Y), k && (0, m.jsx)("span", {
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
    if (b.estateFlash) {
      const e = "b" === ((null === s || void 0 === s ? void 0 : s.flashGroups) || null) && 1 === a.length,
        l = e ? [[], a[0]] : a.slice(0, 2),
        u = t => e ? 0 : t,
        c = (e, t) => r && r[u(e)] && r[u(e)][t] || null,
        d = (e, t, n, r, i) => {
          const a = l[e].slice(t, n);
          return a.length ? (0, m.jsx)("span", {
            style: (0, o.A)({
              display: "block",
              whiteSpace: "nowrap",
              textAlign: r,
              lineHeight: 1
            }, i),
            children: a.map((o, r) => N(o, t + r, u(e), l[e].slice(0, n)))
          }) : null;
        },
        p = (e, t) => {
          const o = c(e, t);
          return o ? Number(o.start) : n;
        },
        D = (l[0] || []).length,
        F = (0, ln.hg)(l[0] || [], e => e, !1, (0, ln.kj)(t, _d, 0, D)),
        f = "".concat(t, ":").concat(W(0, Math.max(0, F.heroIdx))),
        g = _d[f] || null,
        x = p(0, F.heroIdx),
        y = g && g.color || b.estateLightColor || an.eR,
        A = l[1] || [],
        E = A.length ? (0, ln.hg)(A, e => e, !0, (0, ln.kj)(t, _d, D, A.length)) : null,
        v = E && null != E.hero && /[gjpqy,;]/i.test(String(E.hero)),
        w = null != F.hero && /[gjpqy,;]/i.test(String(F.hero)),
        k = e ? 0 : b.estateFlashTight ? ln.L_ - (w ? 0 : .85) : ln.uP,
        B = E ? p(1, E.heroIdx) : n,
        S = E ? "".concat(t, ":").concat(W(u(1), E.heroIdx)) : null,
        j = S && _d[S] || null,
        M = e => e ? "translate(".concat((e.dx || 0) / 100 * L, "px, ").concat((e.dy || 0) / 100 * P, "px) scale(").concat("number" === typeof e.scale ? e.scale : 1, ")") : void 0,
        T = (e, t, n, r) => (0, m.jsx)("span", {
          "data-solo-key": e,
          "data-bp-unit": "1",
          onMouseDown: i ? t => Xy(t, e) : void 0,
          onTouchStart: i ? t => Qy(t, e) : void 0,
          style: (0, o.A)({
            display: "block",
            position: "relative",
            transform: M(t),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: i && op === e ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }, r),
          children: n
        });
      return (0, m.jsxs)("span", {
        className: "estate-tri-caption estate-flash-caption",
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          lineHeight: 1
        },
        children: [(0, m.jsxs)("span", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "flex-start"
          },
          children: [d(0, 0, F.heroIdx, "left", {
            paddingLeft: "0.5em",
            position: "relative",
            zIndex: 1
          }), null != F.hero && T(f, g, (0, m.jsx)(Mt.A, {
            videoRef: Qi,
            mainWord: F.hero,
            subWords: [],
            subTimings: [],
            blockStart: n,
            blockEnd: (null === s || void 0 === s ? void 0 : s.end) || 0,
            mainStart: x,
            blockId: "".concat(t, ":flashA"),
            lightHex: y,
            darkHex: b.estateDarkColor || an.e7,
            subColor: h,
            fontFamily: C,
            mainScale: ln.ui,
            overlay: !1,
            flash: !0,
            textCase: "lowercase",
            isCapturing: pa.current,
            currentTime: oa
          }), {
            marginTop: F.heroIdx > 0 ? "-0.95em" : 0,
            "--entrance-scale": (0, an.Us)(x, null === s || void 0 === s ? void 0 : s.end, an.Xn)
          }), null != F.hero && F.heroIdx < D - 1 && d(0, F.heroIdx + 1, D, "right", {
            alignSelf: "flex-end",
            paddingRight: "0.5em",
            marginTop: "-0.45em",
            position: "relative",
            zIndex: 1
          })]
        }), E && null != E.hero && (0, m.jsxs)("span", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "".concat(k, "em")
          },
          children: [(0, m.jsxs)("span", {
            style: {
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "flex-end"
            },
            children: [d(1, 0, E.heroIdx, "right", {
              paddingRight: "0.4em",
              position: "relative",
              zIndex: 1
            }), T(S, j, (0, m.jsx)(ln.FA, {
              text: String(E.hero).toLowerCase(),
              fontFamily: C,
              delaySec: Math.max(0, B - n),
              entranceScale: (0, an.Us)(B, null === s || void 0 === s ? void 0 : s.end, an.Xn),
              outline: j && j.color || b.estateLightColor || void 0,
              startSec: B,
              timeSec: oa,
              videoRef: Qi,
              isCapturing: pa.current
            }, "".concat(t, ":flashB:").concat(E.hero)), {
              marginTop: E.heroIdx > 0 ? /(?:[0-9\xB2\xB3\xB9\xBC-\xBE\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u09F4-\u09F9\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0B72-\u0B77\u0BE6-\u0BF2\u0C66-\u0C6F\u0C78-\u0C7E\u0CE6-\u0CEF\u0D58-\u0D5E\u0D66-\u0D78\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F33\u1040-\u1049\u1090-\u1099\u1369-\u137C\u16EE-\u16F0\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1946-\u194F\u19D0-\u19DA\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\u2070\u2074-\u2079\u2080-\u2089\u2150-\u2182\u2185-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2CFD\u3007\u3021-\u3029\u3038-\u303A\u3192-\u3195\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\uA620-\uA629\uA6E6-\uA6EF\uA830-\uA835\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD800[\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDEE1-\uDEFB\uDF20-\uDF23\uDF41\uDF4A\uDFD1-\uDFD5]|\uD801[\uDCA0-\uDCA9]|\uD802[\uDC58-\uDC5F\uDC79-\uDC7F\uDCA7-\uDCAF\uDCFB-\uDCFF\uDD16-\uDD1B\uDDBC\uDDBD\uDDC0-\uDDCF\uDDD2-\uDDFF\uDE40-\uDE48\uDE7D\uDE7E\uDE9D-\uDE9F\uDEEB-\uDEEF\uDF58-\uDF5F\uDF78-\uDF7F\uDFA9-\uDFAF]|\uD803[\uDCFA-\uDCFF\uDD30-\uDD39\uDD40-\uDD49\uDE60-\uDE7E\uDF1D-\uDF26\uDF51-\uDF54\uDFC5-\uDFCB]|\uD804[\uDC52-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDDE1-\uDDF4\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF3B]|\uD806[\uDCE0-\uDCF2\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC6C\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59\uDFC0-\uDFD4]|\uD809[\uDC00-\uDC6E]|\uD818[\uDD30-\uDD39]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59\uDF5B-\uDF61]|\uD81B[\uDD70-\uDD79\uDE80-\uDE96\uDFF4-\uDFF6]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDCC7-\uDCCF\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9])/.test(String(E.hero)) ? "-0.2em" : "-0.62em" : 0,
              alignSelf: "center"
            })]
          }), d(1, E.heroIdx + 1, A.length, "center", {
            marginTop: v ? "-0.22em" : "-0.48em",
            position: "relative",
            zIndex: 1
          })]
        })]
      });
    }
    const R = "".concat(t, ":").concat(W(l, 0)),
      O = _d[R] || null,
      _ = r && r[l] || [],
      H = _.length ? Number(_[0].start) : NaN,
      G = i && op === R,
      U = O && "number" === typeof O.scale ? O.scale : 1,
      Z = O && "number" === typeof O.dx ? O.dx : 0,
      q = O && "number" === typeof O.dy ? O.dy : 0,
      Y = O && O.color || b.estateLightColor || an.eR;
    return (0, m.jsxs)("span", {
      className: "estate-tri-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: .88
      },
      children: [c.length > 0 && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: c.map((e, t) => N(e, t, 0, c))
      }), p.length > 0 && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(an.gx, "em")
        },
        children: p.map((e, t) => N(e, t, 1, p))
      }), (0, m.jsxs)("span", {
        "data-solo-key": R,
        "data-bp-unit": "1",
        onMouseDown: i ? e => Xy(e, R) : void 0,
        onTouchStart: i ? e => Qy(e, R) : void 0,
        style: {
          display: "block",
          position: "relative",
          marginTop: "".concat(an.hk, "em"),
          "--entrance-scale": (0, an.Us)(Number.isFinite(H) ? H : n, null === s || void 0 === s ? void 0 : s.end, b.estateFlash ? an.Xn : an.aU),
          transform: "translate(".concat(Z / 100 * L, "px, ").concat(q / 100 * P, "px) scale(").concat(U, ") rotate(").concat(O && "number" === typeof O.rotation ? O.rotation : 0, "deg)"),
          transformOrigin: "left center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: G ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        },
        children: [(0, m.jsx)(Mt.A, {
          videoRef: Qi,
          mainWord: D.join(" "),
          subWords: [],
          subTimings: [],
          blockStart: n,
          blockEnd: (null === s || void 0 === s ? void 0 : s.end) || 0,
          mainStart: Number.isFinite(H) ? H : n,
          blockId: "".concat(t, ":tri"),
          lightHex: Y,
          darkHex: b.estateDarkColor || an.e7,
          subColor: h,
          fontFamily: C,
          mainScale: an.M9,
          overlay: !1,
          flash: !!b.estateFlash,
          textCase: (b.textCase || "none").toLowerCase(),
          isCapturing: pa.current,
          currentTime: oa
        }), G && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, R),
          onTouchStart: e => Vy(e, R),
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
      })]
    });
  }
  if (b.estate) {
    const t = String(e).split("\n"),
      n = t[0] || "",
      o = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      r = o && o[1] || [],
      i = r.length ? r.map(e => String(e.word || "")) : String(t[1] || "").split(/\s+/).filter(Boolean),
      a = o && o[0] || [],
      l = a.length ? Number(a[0].start) : NaN;
    return (0, m.jsx)(Mt.A, {
      videoRef: Qi,
      mainWord: n,
      subWords: i,
      subTimings: r,
      blockStart: (null === s || void 0 === s ? void 0 : s.start) || 0,
      blockEnd: (null === s || void 0 === s ? void 0 : s.end) || 0,
      mainStart: Number.isFinite(l) ? l : (null === s || void 0 === s ? void 0 : s.start) || 0,
      blockId: (null === s || void 0 === s ? void 0 : s.blockId) || "estate",
      lightHex: b.estateLightColor || rn._g,
      darkHex: b.estateDarkColor || rn.eE,
      subColor: b.estateSubColor || rn.M_,
      fontFamily: b.fontFamily || "Montserrat",
      subFontFamily: Array.isArray(b.lineFonts) && b.lineFonts[1] || "Inter",
      overlay: !!b.estateOverlay,
      textCase: (b.textCase || "none").toLowerCase(),
      isCapturing: pa.current,
      currentTime: oa
    });
  }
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
  if (b.clean) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords.flat() : null,
      i = !f && !Ji && !pa.current,
      a = String(e).split(/\s+/).filter(Boolean),
      u = (0, on.qZ)(a, (0, on.r4)(t, _d, a.length), !!b.cleanPlain),
      c = [];
    for (let e = u.hero; e >= 0 && e <= u.heroEnd; e += 1) c.push(e);
    const p = (e, t) => {
        const n = String(e);
        return "uppercase" === t ? n.toUpperCase() : "lowercase" === t ? n.toLowerCase() : "capitalize" === t ? n.replace(/(^|[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF])((?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]))/g, (e, t, n) => t + n.toUpperCase()) : n;
      },
      D = (b.textCase || "lowercase").toLowerCase(),
      h = !!b.cleanPlain,
      F = e => {
        var n;
        const o = null === (n = _d["".concat(t, ":").concat(e)]) || void 0 === n ? void 0 : n.textCase;
        if (!o) {
          const t = p(a[e], D);
          return h && "none" === D && e === u.hero ? t.replace(/^((?:[\0-@\[-`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06F0-\u06F9\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07C9\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09EF\u09F2-\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B70\u0B72-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57-\u0D5E\u0D62-\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0EDB\u0EE0-\u0EFF\u0F01-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u1040-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16F0\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u194F\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19FF\u1A17-\u1A1F\u1A55-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BFF\u1C24-\u1C4C\u1C50-\u1C59\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u2182\u2185-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3007-\u3030\u3036-\u303A\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA620-\uA629\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6E6-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA83F\uA874-\uA881\uA8B4-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF-\uA909\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9D0-\uA9DF\uA9E5\uA9F0-\uA9F9\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEFF\uDF20-\uDF2C\uDF41\uDF4A-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0-\uDFFF]|\uD801[\uDC9E-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE5-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD24-\uDD49\uDD66-\uDD6E\uDD86-\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF1D-\uDF26\uDF28-\uDF2F\uDF46-\uDF6F\uDF82-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDD02\uDD27-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDD9\uDDDB\uDDDD-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEFF\uDF1B-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCE0-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDDAF\uDDDC-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC00-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD834\uD836\uD83C-\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F-\uDE6F\uDEBF-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDE3F\uDE80-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF4-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC-\uDFFF]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDDCF\uDDEE\uDDEF\uDDF1-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5-\uDCFF\uDD44-\uDD4A\uDD4C-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*)((?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]))/, (e, t, n) => t + n.toUpperCase()) : t;
        }
        return "none" === o ? String(a[e]) : p(a[e], o);
      },
      g = u.top.map(F).join(" "),
      x = u.bottom.map(F).join(" "),
      C = c.map(F).join(" "),
      A = h ? (0, on.Oq)(t, _d, [...u.top, ...u.bottom], a) : new Set(),
      k = (0, on.cj)(C, g, x, {
        plain: h
      }),
      B = b.cleanColor || (h ? on.UE : on.Q7),
      S = b.cleanSubColor || (h ? on.Fn : on.po),
      j = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      M = j[0] || on.GD,
      T = j[1] || b.fontFamily || on.GD,
      I = j[2] || M,
      z = d && "default" !== d.id && d.cssClass ? d : null,
      W = z ? z.cssClass : "",
      L = !(!z || "char" !== z.type),
      P = z && z.delayBase || .04,
      N = e => {
        const t = _d[e];
        if (t && void 0 !== t.transition) {
          if ("none" === t.transition || "default" === t.transition || !t.transition) return {
            cls: "",
            anim: !1
          };
          const e = (0, Te.A5)(t.transition),
            n = e && e.cssClass;
          return {
            cls: n ? e.cssClass : "",
            anim: !!n,
            char: !!n && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: W,
          anim: !!W,
          char: L,
          step: P
        };
      },
      R = (e, l, u) => {
        var c, d, p;
        const D = a[e],
          f = "".concat(t, ":").concat(e),
          g = _d[f] || null,
          x = r && r[e] || null,
          C = i && op === f,
          k = w(D, f, g, null !== (c = x && x.start) && void 0 !== c ? c : n, null !== (d = x && x.end) && void 0 !== d ? d : null !== (p = null === s || void 0 === s ? void 0 : s.end) && void 0 !== p ? p : n, g && g.transition),
          j = N(f),
          z = j.cls,
          W = j.anim,
          L = j.char,
          P = j.step,
          R = x ? Math.max(0, Number(x.start) - n) : 0,
          O = g && "number" === typeof g.scale ? g.scale : 1,
          _ = g && "number" === typeof g.dx ? g.dx : 0,
          H = g && "number" === typeof g.dy ? g.dy : 0,
          G = ka.width || 360,
          U = ka.height || 640,
          Z = "hero" === l,
          q = g && g.fontFamily || (Z ? T : "top" === l ? M : I),
          Y = A.has(e),
          K = g && g.color || (Z || Y ? B : S),
          Q = h ? (0, o.A)((0, o.A)({
            color: K,
            WebkitTextFillColor: K,
            filter: Z || Y ? (0, on.Km)(K, !!b.cleanOnLight) : (0, on.CR)(!!b.cleanOnLight)
          }, (0, zt.Xr)(D) || {
            paddingTop: "0.22em",
            paddingBottom: "0.22em",
            marginTop: "-0.22em",
            marginBottom: "-0.22em"
          }), {}, {
            paddingLeft: "0.14em",
            paddingRight: "0.14em",
            marginLeft: "-0.14em",
            marginRight: "-0.14em"
          }, Z ? {
            WebkitTextStroke: "".concat(on.cE, " ").concat(K),
            paintOrder: "stroke fill"
          } : null) : Z ? (0, o.A)((0, o.A)((0, o.A)({}, (0, on.UB)(g && g.color || B)), {}, {
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
            filter: (0, on.c5)(g && g.color || B)
          }, (0, zt.Xr)(D) || {
            paddingTop: "0.14em",
            paddingBottom: "0.14em",
            marginTop: "-0.14em",
            marginBottom: "-0.14em"
          }), {}, {
            paddingLeft: "0.1em",
            paddingRight: "0.1em",
            marginLeft: "-0.1em",
            marginRight: "-0.1em"
          }) : {
            color: S,
            WebkitTextFillColor: S,
            filter: (0, on.kO)()
          },
          X = (0, o.A)((0, o.A)({}, Q), (h || Z) && g && g.color ? null : ds(g)),
          V = F(e),
          $ = (0, m.jsx)("span", {
            className: W && !L ? "word-span" : void 0,
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)("'".concat(q, "', sans-serif"), D),
              fontWeight: Z ? on.m_ : h ? on.kI : on.i4,
              letterSpacing: "".concat(Z ? on.LD : on.vb, "em"),
              lineHeight: 1,
              animationDelay: "".concat(R, "s")
            }, X), y(R)),
            children: L ? E(V, R, P, n + R, v(X)) : V
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-main": Z ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, f) : void 0,
          onTouchStart: i ? e => Qy(e, f) : void 0,
          style: {
            display: "inline-block",
            position: "relative",
            lineHeight: 1,
            marginRight: u ? Z ? "0.174em" : h ? "0.227em" : "0.256em" : 0,
            transform: "translate(".concat(_ / 100 * G, "px, ").concat(H / 100 * U, "px) scale(").concat(O, ") rotate(").concat(g && "number" === typeof g.rotation ? g.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: C ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          },
          children: [k, !k && (W ? (0, m.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: $
          }) : $), C && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, f),
            onTouchStart: e => Vy(e, f),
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
        }, f);
      },
      O = (e, t, n) => {
        if (!e.length || !n) return null;
        const r = "top" === t ? {
            marginBottom: "".concat(n.gap.toFixed(3), "em")
          } : {
            marginTop: "".concat(n.gap.toFixed(3), "em")
          },
          i = (e, r) => (0, m.jsx)("span", {
            style: (0, o.A)({
              display: "inline-flex"
            }, r),
            children: (0, m.jsx)("span", {
              style: {
                display: "inline-block",
                whiteSpace: "nowrap",
                lineHeight: 1,
                fontSize: "".concat((n.sub || k.sub).toFixed(3), "em")
              },
              children: e.map((n, o) => R(n, t, o < e.length - 1))
            })
          }, "g".concat(e[0]));
        if (n.groups && 2 === n.groups.length) {
          const a = (0, l.A)(n.groups, 2),
            u = a[0],
            s = a[1],
            c = Math.max(0, k.heroWidth - (s.x + s.w));
          return (0, m.jsxs)("span", {
            style: (0, o.A)({
              display: "flex",
              whiteSpace: "nowrap",
              position: "relative",
              zIndex: "top" === t ? 2 : 1,
              alignSelf: "stretch"
            }, r),
            children: [i(e.slice(0, u.n), {
              marginLeft: "".concat(u.x.toFixed(3), "em")
            }), i(e.slice(u.n), {
              marginLeft: "auto",
              marginRight: "".concat(c.toFixed(3), "em")
            })]
          });
        }
        const a = "right" === n.align ? {
          alignSelf: "flex-end"
        } : "center" === n.align ? {
          alignSelf: "flex-start",
          marginLeft: "".concat(n.x.toFixed(3), "em"),
          marginRight: "".concat(n.x.toFixed(3), "em")
        } : {
          alignSelf: "flex-start",
          marginLeft: "left" === n.align ? 0 : "".concat(n.x.toFixed(3), "em")
        };
        return (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)({
            display: "flex",
            whiteSpace: "nowrap",
            position: "relative",
            zIndex: "top" === t ? 2 : 1
          }, a), r),
          children: i(e)
        });
      };
    return (0, m.jsxs)("span", {
      className: "clean-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "left",
        lineHeight: 1,
        fontSize: "".concat(k.heroEm.toFixed(3), "em"),
        textTransform: "none"
      },
      children: [O(u.top, "top", k.top), c.length > 0 && (0, m.jsx)("span", {
        style: {
          display: "flex",
          whiteSpace: "nowrap"
        },
        children: c.map((e, t) => R(e, "hero", t < c.length - 1))
      }), O(u.bottom, "bottom", k.bottom)]
    });
  }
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
  var he;
  if (b.creator2) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = !f && !Ji && !pa.current,
      a = String(e).split("\n"),
      l = b.creator2Color || "#1cd0ff",
      u = b.creator2SubColor || jt.Yf,
      c = (0, jt.fI)(l),
      p = (0, jt.yg)(l),
      D = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      h = D[0] || b.fontFamily || "Kanit",
      F = D[1] || "Montserrat",
      g = (e, t, n) => {
        const o = String(e),
          r = rs(b, n, "none");
        return "uppercase" === r ? o.toUpperCase() : "lowercase" === r ? o.toLowerCase() : "capitalize" === r ? o.replace(/\b\w/g, e => e.toUpperCase()) : t ? o.replace(/\S+/g, e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()) : o;
      },
      x = d && "default" !== d.id && d.cssClass ? d : null,
      C = x ? x.cssClass : "",
      A = !(!x || "char" !== x.type),
      k = x && x.delayBase || .04,
      B = (e, t) => {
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
        const o = _d[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = (0, Te.A5)(o.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: C,
          anim: !!C,
          char: A,
          step: k
        };
      },
      S = String(a[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
        const o = "".concat(t, ":").concat(n),
          r = _d[o] || null;
        return B(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      j = (e, l) => {
        const d = String(e).split(/\s+/).filter(Boolean),
          D = r && r[l] || [],
          f = 0 === l;
        return d.map((e, r) => {
          var x, C, A;
          let k = r;
          for (let t = 0; t < l; t += 1) k += String(a[t]).split(/\s+/).filter(Boolean).length;
          const j = "".concat(t, ":").concat(k),
            M = "".concat(t, ":line").concat(l),
            T = _d[j] || null,
            I = D[r],
            z = I ? Math.max(0, I.start - n) : 0,
            W = i && op === j,
            L = w(e, j, T, null !== (x = I && I.start) && void 0 !== x ? x : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (C = I && I.end) && void 0 !== C ? C : null !== (A = null === s || void 0 === s ? void 0 : s.end) && void 0 !== A ? A : (null === s || void 0 === s ? void 0 : s.start) || 0, T && T.transition),
            P = B(j, M),
            N = P.cls,
            R = P.anim,
            O = P.char,
            _ = P.step,
            H = T && "number" === typeof T.scale ? T.scale : 1,
            G = T && "number" === typeof T.dx ? T.dx : 0,
            U = T && "number" === typeof T.dy ? T.dy : 0,
            Z = ka.width || 360,
            q = ka.height || 640,
            Y = T && T.fontFamily || void 0;
          if (f && !S) return (0, m.jsxs)("span", {
            "data-solo-key": j,
            "data-bp-main": f ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => Xy(e, j) : void 0,
            onTouchStart: i ? e => Qy(e, j) : void 0,
            style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
              textTransform: "none" === T.textCase ? "none" : T.textCase
            } : null), {}, {
              display: "inline",
              fontFamily: (0, It.oc)(Y, e, h),
              cursor: i ? "move" : "default",
              touchAction: "none",
              textDecoration: W ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: i ? "auto" : "none"
            }),
            children: [L, !L && (0, m.jsxs)(m.Fragment, {
              children: [g(e, !0, l), r < d.length - 1 ? " " : ""]
            })]
          }, j);
          const K = f ? {
              backgroundImage: c,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              filter: p
            } : (0, o.A)({
              color: u,
              WebkitTextFillColor: u,
              fontSize: kc(b, 1, "0.52em") || "0.52em",
              fontWeight: 300,
              letterSpacing: "0.02em",
              fontFamily: (0, It.oc)("'".concat(Y || F, "', 'Montserrat', sans-serif"), e)
            }, pa.current ? {
              filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.8))"
            } : {
              textShadow: "1px 2px 3px rgba(0,0,0,0.8)"
            }),
            Q = (0, m.jsx)("span", {
              className: R && !O ? "word-span" : void 0,
              style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)({
                display: "inline-block",
                fontFamily: (0, It.oc)(Y, e, f ? h : F)
              }, f ? {
                fontSize: kc(b, 0)
              } : {}), {}, {
                animationDelay: "".concat(z, "s")
              }, K), ds(T)), y(z)),
              children: O ? E(g(e, f, l), z, _, n + z, v((0, o.A)((0, o.A)({}, K), ds(T)))) : g(e, f, l)
            });
          return (0, m.jsxs)("span", {
            "data-solo-key": j,
            "data-bp-main": f ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => Xy(e, j) : void 0,
            onTouchStart: i ? e => Qy(e, j) : void 0,
            style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
              textTransform: "none" === T.textCase ? "none" : T.textCase
            } : null), {}, {
              display: "inline-flex",
              alignItems: "baseline",
              position: "relative",
              marginInlineEnd: r < d.length - 1 ? f ? "0.24em" : "0.12em" : 0,
              transform: "translate(".concat(G / 100 * Z, "px, ").concat(U / 100 * q, "px) scale(").concat(H, ") rotate(").concat(T && "number" === typeof T.rotation ? T.rotation : 0, "deg)"),
              transformOrigin: "center center",
              cursor: i ? "move" : "default",
              touchAction: "none",
              outline: W ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: i ? "auto" : "none"
            }),
            children: [L, !L && (0, m.jsx)(m.Fragment, {
              children: R ? (0, m.jsx)("span", {
                className: N,
                style: {
                  display: "inline-flex"
                },
                children: Q
              }) : Q
            }), W && (0, m.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => Vy(e, j),
              onTouchStart: e => Vy(e, j),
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
          }, j);
        });
      };
    return (0, m.jsxs)("span", {
      className: "creator2-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: (0, zt.sp)(e) ? 1.12 : .98,
        fontWeight: 600,
        textTransform: Array.isArray(b.lineCases) || "uppercase" !== rs(b, null, "none") ? "none" : "uppercase"
      },
      children: [(0, m.jsx)("span", {
        style: (0, o.A)({
          display: "block",
          whiteSpace: "nowrap",
          fontFamily: (0, It.oc)("'".concat(h, "', sans-serif"), e),
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "1.14em",
          letterSpacing: "2px",
          padding: "0 0.28em 0 0.14em"
        }, S ? null : (0, o.A)({
          backgroundImage: c,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: p
        }, (0, zt.Xr)(e))),
        children: j(a[0] || "", 0)
      }), void 0 !== a[1] && "" !== a[1] && (0, m.jsx)("span", {
        style: {
          display: "flex",
          justifyContent: "center",
          whiteSpace: "nowrap",
          marginTop: (0, zt.sp)(e) ? "0.06em" : "0"
        },
        children: j(a[1], 1)
      })]
    });
  }
  if (b.creator) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      i = !f && !Ji && !pa.current,
      a = String(e).split("\n"),
      l = b.creatorColor || "#2baeff",
      u = b.creatorLine1Color || St.BM,
      c = (0, St.JQ)(l),
      p = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      D = e => p[e] || b.fontFamily || "Montserrat",
      h = (b.textCase || "uppercase").toLowerCase(),
      F = e => {
        const t = String(e);
        return "uppercase" === h ? t.toUpperCase() : "lowercase" === h ? t.toLowerCase() : t;
      },
      g = d && "default" !== d.id && d.cssClass ? d : null,
      x = g ? g.cssClass : "",
      C = !(!g || "char" !== g.type),
      A = g && g.delayBase || .04,
      k = (e, t) => {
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
        const o = _d[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = (0, Te.A5)(o.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: x,
          anim: !!x,
          char: C,
          step: A
        };
      },
      B = String(a[1] || "").split(/\s+/).filter(Boolean),
      S = String(a[0] || "").split(/\s+/).filter(Boolean).length,
      j = B.some((e, n) => {
        const o = "".concat(t, ":").concat(S + n),
          r = _d[o] || null,
          i = "".concat(t, ":line1");
        return k(o, i).anim || !(!r || !(r.color || r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      M = function (e, l) {
        let d = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const p = String(e).split(/\s+/).filter(Boolean),
          h = r && r[l] || [],
          f = 1 === l,
          g = !!d,
          x = D(l);
        return p.map((e, r) => {
          var D, C, b;
          let A = r;
          for (let t = 0; t < l; t += 1) A += String(a[t]).split(/\s+/).filter(Boolean).length;
          const B = "".concat(t, ":").concat(A),
            S = "".concat(t, ":line").concat(l),
            M = _d[B] || null,
            T = h[r],
            I = T ? Math.max(0, T.start - n) : 0,
            z = i && op === B,
            W = w(e, B, M, null !== (D = T && T.start) && void 0 !== D ? D : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (C = T && T.end) && void 0 !== C ? C : null !== (b = null === s || void 0 === s ? void 0 : s.end) && void 0 !== b ? b : (null === s || void 0 === s ? void 0 : s.start) || 0, M && M.transition),
            L = k(B, S),
            P = L.cls,
            N = L.anim,
            R = L.char,
            O = L.step,
            _ = M && "number" === typeof M.scale ? M.scale : 1,
            H = M && "number" === typeof M.dx ? M.dx : 0,
            G = M && "number" === typeof M.dy ? M.dy : 0,
            U = ka.width || 360,
            Z = ka.height || 640,
            q = M && M.fontFamily || void 0,
            Y = !!f && j;
          if (g && W) {
            const e = f && !Y;
            return (0, m.jsxs)("span", {
              "aria-hidden": "true",
              style: (0, o.A)({
                visibility: "hidden",
                pointerEvents: "none",
                display: e ? "inline" : "inline-block"
              }, e ? null : {
                marginInlineEnd: r < p.length - 1 ? "0.24em" : 0
              }),
              children: [W, e && r < p.length - 1 ? " " : ""]
            }, B);
          }
          const K = (0, St.Py)(p, r),
            Q = f && g ? {
              color: d,
              WebkitTextFillColor: d,
              fontSize: "1em",
              letterSpacing: "-0.02em"
            } : f ? (0, o.A)((0, o.A)({}, Y ? (0, o.A)((0, o.A)({
              backgroundImage: c
            }, K), {}, {
              WebkitBackgroundClip: "text",
              backgroundClip: "text"
            }, (0, zt.Xr)(e)) : null), {}, {
              WebkitTextFillColor: "transparent",
              color: "transparent",
              fontSize: "1em",
              letterSpacing: "-0.02em"
            }) : {
              color: u,
              WebkitTextFillColor: u,
              letterSpacing: "-0.02em"
            };
          if (f && !Y) return g ? (0, m.jsxs)("span", {
            "aria-hidden": "true",
            "data-bp-main": "1",
            "data-bp-unit": "1",
            style: {
              display: "inline",
              fontSize: "1em",
              letterSpacing: "-0.02em",
              fontFamily: (0, It.oc)(q || x, e, x),
              color: d,
              WebkitTextFillColor: d,
              pointerEvents: "none"
            },
            children: [F(e, l), r < p.length - 1 ? " " : ""]
          }, B) : (0, m.jsxs)("span", {
            "data-solo-key": B,
            "data-bp-main": f ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => Xy(e, B) : void 0,
            onTouchStart: i ? e => Qy(e, B) : void 0,
            style: (0, o.A)((0, o.A)({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline",
              fontSize: "1em",
              letterSpacing: "-0.02em",
              fontFamily: (0, It.oc)(q || x, e, x),
              cursor: i ? "move" : "default",
              touchAction: "none",
              textDecoration: z ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: i ? "auto" : "none"
            }),
            children: [W, !W && (0, m.jsxs)(m.Fragment, {
              children: [F(e, l), r < p.length - 1 ? " " : ""]
            })]
          }, B);
          const X = (0, m.jsx)("span", {
            className: N && !R ? "word-span" : void 0,
            style: (0, o.A)((0, o.A)((0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)(q || x, e, x),
              animationDelay: "".concat(I, "s")
            }, Q), ds(M)), y(I)),
            children: R ? E(F(e, l), I, O, n + I, v((0, o.A)((0, o.A)({}, Q), ds(M)))) : F(e, l)
          });
          return (0, m.jsxs)("span", {
            "aria-hidden": g ? "true" : void 0,
            "data-solo-key": g ? void 0 : B,
            "data-bp-main": f ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i && !g ? e => Xy(e, B) : void 0,
            onTouchStart: i && !g ? e => Qy(e, B) : void 0,
            style: (0, o.A)((0, o.A)({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: r < p.length - 1 ? "0.24em" : 0,
              transform: "translate(".concat(H / 100 * U, "px, ").concat(G / 100 * Z, "px) scale(").concat(_, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
              transformOrigin: "center center",
              cursor: i ? "move" : "default",
              touchAction: "none",
              outline: z && !g ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: i && !g ? "auto" : "none"
            }),
            children: [W, !W && (0, m.jsx)(m.Fragment, {
              children: N ? (0, m.jsx)("span", {
                className: P,
                style: {
                  display: "inline-flex"
                },
                children: X
              }) : X
            }), z && !g && (0, m.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => Vy(e, B),
              onTouchStart: e => Vy(e, B),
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
          }, B);
        });
      };
    return (0, m.jsxs)("span", {
      className: "creator-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.02,
        fontFamily: (0, It.oc)(b.fontFamily || "Montserrat", e),
        fontWeight: 900,
        textTransform: "uppercase" === h ? "uppercase" : "none",
        maxWidth: "92%",
        marginLeft: "auto",
        marginRight: "auto"
      },
      children: ["" !== String(a[0] || "").trim() && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          fontSize: "1.2em",
          padding: "0 0.06em"
        },
        children: M(a[0] || "", 0)
      }), void 0 !== a[1] && "" !== a[1] && (() => {
        const t = (0, o.A)((0, o.A)({
          display: "block",
          whiteSpace: "nowrap",
          fontSize: "1.5em"
        }, j ? null : {
          backgroundImage: c,
          WebkitBackgroundClip: "text",
          backgroundClip: "text"
        }), {}, {
          WebkitTextFillColor: "transparent",
          color: "transparent",
          padding: "0 0.06em"
        }, j ? null : (0, zt.Xr)(a[1]));
        return (0, m.jsx)("span", {
          style: {
            display: "block",
            position: "relative",
            marginTop: (0, zt.sp)(e) ? "0" : "-0.2em"
          },
          children: (0, m.jsx)("span", {
            style: (0, o.A)((0, o.A)({}, t), {}, {
              position: "relative"
            }),
            children: M(a[1], 1)
          })
        });
      })()]
    });
  }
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
  if (b.typographyDynamic) {
    const t = b.accentColor || "#ff3344",
      n = b.color || "#000000",
      r = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      i = (null === s || void 0 === s ? void 0 : s.start) || 0,
      a = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      u = !f && !Ji && !pa.current,
      c = ka.width || 360,
      p = ka.height || 640,
      D = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      h = (a ? a.flat() : []) || [],
      F = fc(r, i, D.length),
      g = vu.g3[F] || {
        big: 1,
        base: 1,
        small: 1
      },
      x = vu.s0[F] || "typo-pop-up",
      C = Dc(r, _d, D.length) || Oc(b, D.length),
      A = ((e, t) => t && e && Array.isArray(e.lines) ? (0, o.A)((0, o.A)({}, e), {}, {
        lines: e.lines.map(e => e.map(e => {
          const n = t.has(e.idx);
          return (0, o.A)((0, o.A)({}, e), {}, {
            accent: n,
            size: n ? "big" : "big" === e.size ? "base" : e.size
          });
        }))
      }) : e)((0, vu.du)(F, D), C),
      E = 5 === F && !C && Math.round(10 * i) % 2 === 1,
      v = d && "default" !== d.id && d.cssClass && "char" !== d.type ? d.cssClass : "",
      k = e => {
        var a;
        const l = "".concat(r, ":").concat(e.idx),
          d = _d[l] || null,
          D = h[e.idx],
          f = D ? Math.max(0, D.start - i) : .12 * e.idx,
          C = u && op === l,
          A = w(e.word, l, d, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (a = null === s || void 0 === s ? void 0 : s.end) && void 0 !== a ? a : (null === s || void 0 === s ? void 0 : s.start) || 0, d && d.transition);
        let k = v;
        if (d && void 0 !== d.transition) if ("none" !== d.transition && "default" !== d.transition && d.transition) {
          const e = (0, Te.A5)(d.transition);
          k = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        } else k = "";
        const B = !!k,
          S = E ? !e.accent : e.accent,
          j = d && d.color || (S ? t : n),
          M = (g[e.size] || 1) * (S && hc[F] || 1),
          T = d && "number" === typeof d.scale ? d.scale : 1,
          I = d && "number" === typeof d.rotation ? d.rotation : 0,
          z = d && "number" === typeof d.dx ? d.dx : 0,
          W = d && "number" === typeof d.dy ? d.dy : 0,
          L = d && d.fontFamily || void 0,
          P = (0, m.jsx)("span", {
            className: B ? "word-span" : x,
            style: (0, o.A)({
              display: "inline-block",
              color: j,
              WebkitTextFillColor: j,
              fontFamily: (0, It.oc)(L, e.word, b.fontFamily),
              fontSize: "".concat(M, "em"),
              lineHeight: 1,
              textShadow: "0 2px 6px rgba(0,0,0,0.12)",
              animationDelay: "".concat(f, "s")
            }, y(f)),
            children: e.word
          }),
          N = B ? (0, m.jsx)("span", {
            className: k,
            style: {
              display: "inline-flex"
            },
            children: P
          }) : P;
        return (0, m.jsxs)("span", {
          "data-solo-key": l,
          onMouseDown: u ? e => Xy(e, l) : void 0,
          onTouchStart: u ? e => Qy(e, l) : void 0,
          style: (0, o.A)((0, o.A)({}, d && d.textCase ? {
            textTransform: "none" === d.textCase ? "none" : d.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            transform: "translate(".concat(z / 100 * c, "px, ").concat(W / 100 * p, "px) scale(").concat(T, ") rotate(").concat(I, "deg)"),
            transformOrigin: "center center",
            cursor: u ? "move" : "default",
            touchAction: "none",
            outline: C ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: d ? 2 : 1,
            pointerEvents: u ? "auto" : "none"
          }),
          children: [A, !A && (0, m.jsx)(m.Fragment, {
            children: N
          }), C && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, l),
            onTouchStart: e => Vy(e, l),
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
        }, l);
      },
      B = e => "start" === e ? "flex-start" : "end" === e ? "flex-end" : "center";
    if ("grid8" === A.layout) {
      const e = (0, l.A)(A.lines, 3),
        t = e[0],
        n = e[1],
        o = e[2],
        i = t.map(e => k(e)),
        a = n.map(e => k(e)),
        u = o.map(e => k(e));
      return (0, m.jsxs)("span", {
        className: "typo-block",
        style: {
          display: "grid",
          gridTemplateColumns: "max-content max-content",
          columnGap: "0.3em",
          rowGap: "0.15em",
          justifyContent: "center",
          alignItems: "center",
          lineHeight: 1.1,
          maxWidth: "86%",
          margin: "0 auto"
        },
        children: [t.length > 0 && (0, m.jsx)("span", {
          style: {
            display: "flex",
            gap: "0.3em",
            whiteSpace: "nowrap",
            justifyContent: "flex-end",
            gridColumn: "1 / 2",
            gridRow: "1 / 2"
          },
          children: i
        }), (0, m.jsx)("span", {
          style: {
            display: "flex",
            whiteSpace: "nowrap",
            gridRow: "1 / 2",
            gridColumn: t.length ? "2 / 3" : "1 / 3",
            justifyContent: t.length ? "flex-start" : "center"
          },
          children: a
        }), o.length > 0 && (0, m.jsx)("span", {
          style: {
            display: "flex",
            gap: "0.3em",
            whiteSpace: "nowrap",
            gridRow: "2 / 3",
            gridColumn: t.length ? "2 / 3" : "1 / 3",
            justifyContent: t.length ? "flex-start" : "center"
          },
          children: u
        })]
      }, r);
    }
    const S = 6 === F || 7 === F,
      j = A.lines.map((e, t) => {
        const n = e.map(e => k(e));
        return (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)({
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            justifyContent: B(A.align[t] || "center"),
            alignItems: S ? "center" : "baseline",
            gap: S ? "0.18em" : "0.28em",
            alignSelf: "start" === A.align[t] ? "flex-start" : "end" === A.align[t] ? "flex-end" : "center"
          }, 7 === F && 0 === t ? {
            marginBottom: "-0.12em"
          } : null), 7 === F && 2 === t ? {
            marginTop: "0.04em"
          } : null),
          children: n
        }, "tl_".concat(t));
      });
    return (0, m.jsx)("span", {
      className: "typo-block",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.05,
        maxWidth: "86%"
      },
      children: j
    }, r);
  }
  if (b.solo) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = (null === s || void 0 === s ? void 0 : s.start) || 0,
      i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      a = b.color || "#FFFFFF",
      l = b.glowColor || "#8A52BC",
      u = !!b.glowEffect,
      c = !f && !Ji && !pa.current,
      p = ka.width || 360,
      D = ka.height || 640,
      h = String(e).split("\n"),
      F = d && "default" !== d.id && d.cssClass ? d : null,
      g = F ? F.cssClass : "",
      x = (!F || F.type, F && F.delayBase, (e, r) => {
        const d = String(e).split(/\s+/).filter(Boolean),
          F = i && i[r] || [],
          f = [];
        return d.forEach((e, n) => {
          var o;
          let i = n;
          for (let t = 0; t < r; t += 1) i += String(h[t]).split(/\s+/).filter(Boolean).length;
          const a = "".concat(t, ":").concat(i),
            l = null === (o = _d[a]) || void 0 === o ? void 0 : o.groupId,
            u = f[f.length - 1];
          l && u && u.gid === l ? (u.words.push(e), u.keys.push(a), u.timings.push(F[n] || null)) : f.push({
            gid: l,
            words: [e],
            keys: [a],
            timings: [F[n] || null],
            first: n
          });
        }), f.map((e, r) => {
          var i;
          const d = e.keys[0],
            h = e.keys.length > 1,
            F = e.words.join(" "),
            x = _d[d] || null,
            C = e.timings[0],
            A = e.timings[e.timings.length - 1],
            E = C ? Math.max(0, C.start - n) : 0,
            v = c && e.keys.some(e => op === e || lp.includes(e)),
            w = c && e.keys.includes(op),
            k = x && x.color || a,
            B = x && void 0 !== x.glow ? !!x.glow : u,
            S = x && x.glowColor || l,
            j = x && "number" === typeof x.scale ? x.scale : 1,
            M = x && "number" === typeof x.rotation ? x.rotation : 0,
            T = x && "number" === typeof x.dx ? x.dx : 0,
            I = x && "number" === typeof x.dy ? x.dy : 0,
            z = x && x.fontFamily || void 0,
            W = B ? "0 0 6px ".concat(S, ", 0 0 14px ").concat(S, ", 0 0 24px ").concat(S) : "0 2px 6px rgba(0,0,0,0.55)";
          let L = g,
            P = !!g,
            N = null;
          if (x && void 0 !== x.transition) if ("none" !== x.transition && "default" !== x.transition && x.transition) {
            const e = (0, Te.A5)(x.transition);
            if (e && e.cssClass && "char" === e.type) N = e, L = e.cssClass, P = !0;else {
              const t = e && e.cssClass;
              L = t ? e.cssClass : "", P = !!t;
            }
          } else L = "", P = !1;
          const R = {
              color: k,
              WebkitTextFillColor: k,
              fontFamily: (0, It.oc)(z, F, b.fontFamily),
              textShadow: W
            },
            O = N ? (0, m.jsx)("span", {
              style: {
                display: "inline-block"
              },
              children: (0, Te.p$)(F).map((e, t) => {
                const n = E + t * (N.delayBase || .04);
                return (0, m.jsx)("span", {
                  className: "char-span",
                  style: (0, o.A)((0, o.A)({}, R), {}, {
                    animationDelay: "".concat(n, "s")
                  }, y(n)),
                  children: e
                }, t);
              })
            }) : (0, m.jsx)("span", {
              className: P ? "word-span" : "solo-word",
              style: (0, o.A)((0, o.A)({
                display: "inline-block",
                whiteSpace: "pre"
              }, R), {}, {
                animationDelay: "".concat(E, "s")
              }, y(E)),
              children: F
            }),
            _ = x && x.themeId && x.themeId !== b.id ? (0, Fe.gh)(x.themeId) : null,
            H = _ && !Bc(_) ? Nc(Rc((0, o.A)((0, o.A)({}, _), x.themeOverrides || {}), null !== (i = null === x || void 0 === x ? void 0 : x.mainWordRange) && void 0 !== i ? i : null === x || void 0 === x ? void 0 : x.mainWordIdx), null === x || void 0 === x ? void 0 : x.textCase) : null;
          let G = P ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: O
          }) : O;
          if (H) {
            var U, Z, q, Y, K, Q;
            const o = null !== (U = C && C.start) && void 0 !== U ? U : n,
              r = null !== (Z = A && A.end) && void 0 !== Z ? Z : null !== (q = null === s || void 0 === s ? void 0 : s.end) && void 0 !== q ? q : n,
              i = e.words.map((t, n) => {
                var i, a;
                return {
                  word: t,
                  start: null !== (i = e.timings[n] && e.timings[n].start) && void 0 !== i ? i : o,
                  end: null !== (a = e.timings[n] && e.timings[n].end) && void 0 !== a ? a : r
                };
              }),
              a = Number(null === s || void 0 === s ? void 0 : s.start),
              l = Number(null === s || void 0 === s ? void 0 : s.end),
              u = Uc(H) ? Number(null === (Y = i[0]) || void 0 === Y ? void 0 : Y.start) : NaN,
              c = !(Number.isFinite(u) && Number.isFinite(a) && u > a + .001) || oa + .001 >= u,
              d = {
                block: {
                  blockId: "".concat(t, "_pw").concat(e.keys[0]),
                  start: Number.isFinite(a) ? a : o,
                  end: Number.isFinite(l) ? l : r,
                  lineWords: qc(H, i, null !== (K = null === x || void 0 === x ? void 0 : x.mainWordRange) && void 0 !== K ? K : null === x || void 0 === x ? void 0 : x.mainWordIdx),
                  captionPos: {
                    x: 50,
                    y: 50
                  },
                  captionScale: 1
                },
                settings: H,
                transition: (0, Te.A5)(P && null !== x && void 0 !== x && x.transition ? x.transition : "pop-in"),
                wordByWord: !0,
                captionScale: 1,
                focused: !1,
                transitionAssignments: {},
                isOverlay: !1
              };
            G = (0, m.jsx)("span", {
              className: "pw-crisp",
              style: {
                fontFamily: (0, It.oc)(H.fontFamily, F, b.fontFamily),
                color: H.color || void 0,
                WebkitTextFillColor: "currentcolor",
                textShadow: "none",
                WebkitTextStroke: "0"
              },
              children: (0, m.jsx)("span", {
                style: c ? void 0 : {
                  visibility: "hidden"
                },
                children: hy.current ? hy.current(Zc(H, i, null !== (Q = null === x || void 0 === x ? void 0 : x.mainWordRange) && void 0 !== Q ? Q : null === x || void 0 === x ? void 0 : x.mainWordIdx), d) : F
              }, c ? "pw-in" : "pw-pre")
            });
          }
          return (0, m.jsxs)("span", {
            "data-solo-key": d,
            "data-solo-group": h ? e.gid : void 0,
            onMouseDown: c ? t => Xy(t, d, e.keys) : void 0,
            onTouchStart: c ? t => Qy(t, d, e.keys) : void 0,
            style: (0, o.A)((0, o.A)({}, x && x.textCase ? {
              textTransform: "none" === x.textCase ? "none" : x.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginRight: r < f.length - 1 ? "0.28em" : 0,
              transform: "translate(".concat(T / 100 * p, "px, ").concat(I / 100 * D, "px) scale(").concat(j, ") rotate(").concat(M, "deg)"),
              transformOrigin: "center center",
              cursor: c ? "move" : "default",
              touchAction: "none",
              outline: v ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              zIndex: x ? 2 : 1,
              pointerEvents: c ? "auto" : "none"
            }),
            children: [G, w && (0, m.jsx)("span", {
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
              title: h ? "Resize group" : "Resize word"
            })]
          }, d);
        });
      });
    return (0, m.jsx)("span", {
      className: "solo-block",
      style: {
        display: "inline-block",
        lineHeight: 1.2,
        textAlign: "center"
      },
      children: h.map((e, t) => (0, m.jsx)(r.Fragment, {
        children: (0, m.jsx)("span", {
          style: {
            display: "block"
          },
          children: x(e, t)
        })
      }, "so_".concat(t)))
    }, t);
  }
  if (b.focus) {
    const t = b.focusColors || {
        bg: "#FFE600",
        text: "#000000",
        base: "#FFFFFF"
      },
      n = t.base || b.color || "#FFFFFF",
      o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
      a = (() => {
        if (!i) return null;
        let e = null;
        return i.forEach((t, n) => (t || []).forEach((t, o) => {
          t && "number" === typeof t.start && oa >= t.start && (e = {
            li: n,
            i: o
          });
        })), e;
      })(),
      l = (e, o) => {
        const r = String(e).split(/\s+/).filter(Boolean),
          l = i && i[o] || null,
          u = [];
        if (l && l.length) {
          let e = 0,
            t = Cl(l[0]);
          for (let n = 0; n < r.length; n += 1) {
            for (; t <= 0 && e < l.length - 1;) e += 1, t = Cl(l[e]);
            u.push(e), t -= 1;
          }
        }
        return r.map((e, i) => {
          const l = !!a && a.li === o && (u.length ? u[i] === a.i : i === a.i);
          return (0, m.jsx)("span", {
            style: {
              display: "inline-block",
              padding: "0.05em 0.25em",
              borderRadius: "0.18em",
              background: l ? t.bg : "transparent",
              color: l ? t.text : n,
              textShadow: l ? "none" : "1px 1px 2px rgba(0,0,0,0.6)",
              transition: "background-color 0.08s ease, color 0.08s ease",
              marginInlineEnd: i < r.length - 1 ? "0.15em" : 0
            },
            children: e
          }, "".concat(o, "_").concat(i));
        });
      },
      u = String(e).split("\n");
    return (0, m.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.4
      },
      children: u.map((e, t) => (0, m.jsxs)(r.Fragment, {
        children: [l(e, t), t < u.length - 1 && (0, m.jsx)("br", {})]
      }, "fc_".concat(t)))
    }, o);
  }
  if (b.perfect) {
    var ge;
    const t = b.perfectColors || {
        hero: "#FFFFFF",
        context: "#FFFFFF",
        scale: 1
      },
      n = t.hero || "#FFFFFF",
      r = t.context || "#FFFFFF",
      i = void 0 !== (null === s || void 0 === s ? void 0 : s.captionScale) ? s.captionScale : D,
      a = ms(ka.width, ka.height),
      l = .6 * (b.fontSize || 40) * i * a,
      u = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      c = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean);
    if (0 === c.length) return null;
    const d = new Set(["b", "d", "f", "h", "k", "l", "t", "i"]),
      h = new Set(["g", "j", "p", "q", "y"]),
      F = e => [...e.toLowerCase()].some(e => d.has(e)),
      y = e => [...e.toLowerCase()].some(e => h.has(e));
    let C = 0;
    for (let e = 1; e < c.length; e += 1) c[e].length > c[C].length && (C = e);
    const A = c[C],
      E = A.length,
      v = E - c.reduce((e, t, n) => n === C ? e : Math.max(e, t.length), 0) <= 1 && c.every(e => e.length >= 5);
    let k;
    if (v) {
      const e = Math.ceil(c.length / 2);
      k = [c.slice(0, e), c.slice(e)];
    } else k = [c.slice(0, C), [A], c.slice(C + 1)].filter(e => e.length > 0);
    const B = v ? -1 : k.findIndex(e => 1 === e.length && e[0] === A),
      S = v ? 1.05 : E <= 3 ? 2 : E <= 5 ? 1.75 : E <= 7 ? 1.45 : 1.25,
      j = Math.round(l * S),
      M = Math.round(l * (v ? 1 : .75)),
      T = e => !v && e === A,
      I = e => {
        if (!g) return null;
        const t = bs(Math.max(0, Math.min(1, (x - e) / .28)));
        return {
          animation: "none",
          opacity: Math.max(0, Math.min(1, t)),
          transform: "translateY(".concat((18 * (1 - t)).toFixed(2), "px) scale(").concat((.92 + .08 * t).toFixed(4), ")")
        };
      },
      z = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      W = z[0] || b.fontFamily || "Montserrat",
      L = z[1] || W,
      P = !f && !Ji && !pa.current,
      N = ka.width || 360,
      R = ka.height || 640,
      O = (null === s || void 0 === s ? void 0 : s.start) || 0,
      _ = null !== (ge = null === s || void 0 === s ? void 0 : s.end) && void 0 !== ge ? ge : O,
      H = (Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : []).flat(),
      G = !(!p || !H.length),
      U = (e, t) => {
        const n = G ? H[e] : null;
        return n && Number.isFinite(Number(n.start)) ? Math.max(0, Number(n.start) - O) : t;
      },
      Z = (e, t, i, a) => {
        const l = "".concat(u, ":").concat(a),
          s = _d[l] || null,
          c = P && op === l,
          d = s && "number" === typeof s.sizeMul ? s.sizeMul : 1,
          p = s && "number" === typeof s.scale ? s.scale : 1,
          D = s && "number" === typeof s.rotation ? s.rotation : 0,
          h = s && "number" === typeof s.dx ? s.dx : 0,
          F = s && "number" === typeof s.dy ? s.dy : 0,
          f = s && s.color || (T(e) ? n : r),
          g = s && s.fontFamily || null;
        let x = null;
        s && s.transition && "none" !== s.transition && "default" !== s.transition && (x = (0, Te.A5)(s.transition));
        const y = x && x.cssClass && "char" !== x.type ? x.cssClass : "",
          C = H[a] || null,
          b = w(e, l, s, C && Number.isFinite(Number(C.start)) ? Number(C.start) : O, C && Number.isFinite(Number(C.end)) ? Number(C.end) : _, s && s.transition),
          A = (0, m.jsx)("span", {
            className: y ? "word-span" : "perfect-word",
            style: (0, o.A)({
              fontSize: "".concat((T(e) ? j : M) * d, "px"),
              fontWeight: T(e) ? 900 : 700,
              color: f,
              WebkitTextFillColor: f,
              letterSpacing: T(e) ? "-0.05em" : "-0.02em",
              lineHeight: T(e) ? .92 : .98,
              textShadow: "2px 4px 12px rgba(0,0,0,0.55)",
              animationDelay: "".concat(t, "s"),
              whiteSpace: "nowrap",
              fontFamily: (0, It.oc)("'".concat(g || (T(e) ? L : W), "', sans-serif"), e)
            }, I(t)),
            children: e
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": l,
          onMouseDown: P ? e => Qy(e, l) : void 0,
          onTouchStart: P ? e => Qy(e, l) : void 0,
          style: (0, o.A)((0, o.A)({}, s && s.textCase ? {
            textTransform: "none" === s.textCase ? "none" : s.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            margin: "0 0.12em",
            transform: "translate(".concat(h / 100 * N, "px, ").concat(F / 100 * R, "px) scale(").concat(p, ") rotate(").concat(D, "deg)"),
            transformOrigin: "center center",
            cursor: P ? "move" : "default",
            touchAction: "none",
            outline: c ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: s ? 2 : 1,
            pointerEvents: P ? "auto" : "none"
          }),
          children: [b, !b && (y ? (0, m.jsx)("span", {
            className: y,
            style: {
              display: "inline-flex"
            },
            children: A
          }) : A), c && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, l),
            onTouchStart: e => Vy(e, l),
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
        }, i);
      };
    let q = 0;
    const Y = .06;
    let K = 0;
    const Q = (e, t) => (0, m.jsx)("div", {
        style: {
          display: "flex",
          flexDirection: "row",
          alignItems: "baseline",
          flexWrap: "nowrap",
          gap: "0.05em",
          width: "100%",
          justifyContent: "center"
        },
        children: e.map((e, n) => {
          const o = Z(e, U(K, q), "pf_".concat(t, "_").concat(n), K);
          return q += Y, K += 1, o;
        })
      }, t),
      X = e => {
        if (v) return "-0.05em";
        const t = e - 1 === B,
          n = e === B && F(A) || t && y(A);
        return t ? "".concat(((n ? .12 * S : 0) - (.1 * S + .16)).toFixed(3), "em") : n ? "-0.22em" : "-0.32em";
      },
      V = [];
    return k.forEach((e, t) => {
      t > 0 && V.push((0, m.jsx)("div", {
        style: {
          width: "100%",
          height: 0,
          marginTop: X(t)
        }
      }, "pfsp_".concat(t))), V.push(Q(e, "l".concat(t)));
    }), (0, m.jsx)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        textTransform: as(b.textCase) ? "none" === b.textCase ? "none" : b.textCase : "lowercase",
        fontFamily: (0, It.oc)(W, e),
        lineHeight: 1
      },
      children: V
    }, u);
  }
  if (b.boxed) {
    const t = b.boxedColors || {
        lineColor: "#c4ff4d",
        boxBg: "rgba(0,0,0,0.65)",
        line1Text: "#f0f0f0",
        line2Top: "#ffffff",
        line2Bottom: "#c4ff4d"
      },
      n = El(e),
      r = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      i = vl(n, (null === s || void 0 === s ? void 0 : s.blockId) || null, _d),
      a = wl(n, i),
      l = a.small,
      u = a.large,
      c = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display"],
      d = c[0] || "Inter",
      p = c[1] || "Playfair Display",
      D = (() => {
        const e = String(t.lineColor || "#c4ff4d").replace("#", ""),
          n = 3 === e.length ? e.split("").map(e => e + e).join("") : e.padEnd(6, "0"),
          o = parseInt(n.slice(0, 2), 16) || 0,
          r = parseInt(n.slice(2, 4), 16) || 0,
          i = parseInt(n.slice(4, 6), 16) || 0;
        return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.4)");
      })();
    return (0, m.jsxs)("span", {
      className: "boxed-wrapper",
      style: (0, o.A)({
        position: "relative",
        display: "inline-block",
        padding: "10px 24px",
        boxSizing: "border-box",
        border: "1px solid ".concat(t.lineColor),
        background: t.boxBg,
        backdropFilter: pa.current ? "none" : "blur(3px)",
        WebkitBackdropFilter: pa.current ? "none" : "blur(3px)",
        boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)",
        overflow: "visible",
        textAlign: "left",
        lineHeight: 1.1
      }, y(0)),
      children: [(0, m.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          top: "-1px",
          left: "-2000px",
          right: "-2000px",
          height: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(D),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, m.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          bottom: "-1px",
          left: "-2000px",
          right: "-2000px",
          height: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(D),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, m.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          left: "-1px",
          top: "-2000px",
          bottom: "-2000px",
          width: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(D),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, m.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          right: "-1px",
          top: "-2000px",
          bottom: "-2000px",
          width: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(D),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, m.jsx)("span", {
        style: {
          position: "absolute",
          top: "-2px",
          left: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, m.jsx)("span", {
        style: {
          position: "absolute",
          top: "-2px",
          right: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, m.jsx)("span", {
        style: {
          position: "absolute",
          bottom: "-2px",
          left: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, m.jsx)("span", {
        style: {
          position: "absolute",
          bottom: "-2px",
          right: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, m.jsxs)("span", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          pointerEvents: "none"
        },
        children: [l.length > 0 && (0, m.jsx)("span", {
          className: "boxed-line1",
          style: (0, o.A)({
            fontFamily: d,
            fontSize: "0.24em",
            fontWeight: 300,
            color: t.line1Text,
            letterSpacing: "0.5px",
            marginBottom: (0, zt.sp)(e) ? "0.1em" : "-0.25em",
            whiteSpace: "nowrap"
          }, y(.04)),
          children: l.join(" ")
        }, "".concat(r, "_line1")), (0, m.jsx)("span", {
          className: "boxed-line2",
          style: (0, o.A)((0, o.A)((0, o.A)({
            fontFamily: p,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: "1em",
            lineHeight: (0, zt.sp)(e) ? 1.6 : 1.1,
            backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: "drop-shadow(0 0 10px ".concat(D, ") drop-shadow(0 0 20px ").concat(D, ")"),
            whiteSpace: "nowrap",
            display: "inline-block"
          }, (0, zt.Xr)(e, .45)), (0, zt.sp)(e) ? {
            paddingLeft: "0.12em",
            paddingRight: "0.22em",
            marginLeft: "-0.12em",
            marginRight: "-0.22em"
          } : null), y(.08)),
          children: u.join(" ")
        }, "".concat(r, "_line2"))]
      }, "".concat(r, "_content"))]
    }, r);
  }
  if (b.master) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
    return (0, m.jsx)(kt.re, {
      text: e,
      style: {
        color: b.color || "#f3f4f6"
      }
    }, t);
  }
  if (b.scatter) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      i = Number.isFinite(Number(b.scatterLayout)) ? Number(b.scatterLayout) : void 0,
      a = sc(t, _d, n.length) || _c(b.miniHighlightPick, n.length),
      l = Js(t, _d, n.length),
      u = ec(t, _d),
      c = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
      p = c && c.length === n.length ? c.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null,
      D = {};
    n.forEach((e, n) => {
      var o;
      const r = null === (o = _d["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color;
      r && (D[n] = r);
    });
    const h = d && "default" !== d.id && d.cssClass ? d : null,
      F = e => {
        const n = _d["".concat(t, ":").concat(e)];
        if (n && void 0 !== n.transition) {
          if (!n.transition || "none" === n.transition || "default" === n.transition) return null;
          const e = (0, Te.A5)(n.transition);
          return e && e.cssClass ? e : null;
        }
        return h;
      },
      g = e => {
        const t = p ? Number(p[e]) : NaN;
        return Number.isFinite(t) && t >= 0 ? t : e * ((null === h || void 0 === h ? void 0 : h.delayBase) || .06);
      };
    let x = 0;
    const C = (e, t, n) => {
        const i = F(t);
        if (!i) return e;
        const a = g(t);
        if ("char" === i.type) {
          const t = i.delayBase || .04;
          return (0, m.jsx)("span", {
            className: i.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, Te.p$)(String(n)).map((n, i) => {
              const l = a + x++ * t;
              return (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  animationDelay: "".concat(l, "s")
                }, y(l)),
                children: r.cloneElement(e, {}, n)
              }, i);
            })
          });
        }
        return (0, m.jsx)("span", {
          className: i.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(a, "s")
            }, y(a)),
            children: e
          })
        });
      },
      A = !f && !Ji && !pa.current,
      E = ka.width || 360,
      v = ka.height || 640,
      k = (e, n, r, i, a) => {
        var l;
        const u = "".concat(t, ":").concat(n),
          c = _d[u] || null,
          d = A && (op === u || lp.includes(u)),
          p = A && op === u,
          D = w(r, u, c, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (l = null === s || void 0 === s ? void 0 : s.end) && void 0 !== l ? l : (null === s || void 0 === s ? void 0 : s.start) || 0, c && c.transition),
          h = c && "number" === typeof c.dx ? c.dx : 0,
          F = c && "number" === typeof c.dy ? c.dy : 0,
          f = c && "number" === typeof c.scale && c.scale > 0 ? c.scale : 1,
          g = c && "number" === typeof c.rotation ? c.rotation : 0,
          x = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1;
        return (0, m.jsxs)("span", {
          "data-solo-key": u,
          "data-bp-main": "huge" === i ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: A ? e => Qy(e, u) : void 0,
          onTouchStart: A ? e => Qy(e, u) : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            position: "relative",
            transform: pc(h, F, f, g, E, v),
            transformOrigin: "center center"
          }, 1 !== x ? {
            fontSize: "".concat(x, "em")
          } : null), c && c.fontFamily ? {
            fontFamily: (0, It.oc)("'".concat(c.fontFamily, "', sans-serif"), r)
          } : null), c && c.textCase ? {
            textTransform: "none" === c.textCase ? "none" : c.textCase
          } : null), {}, {
            cursor: A ? "move" : "default",
            touchAction: "none",
            outline: d ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: A ? "auto" : "none"
          }),
          children: [D || C(e, n, r), p && (0, m.jsx)("span", {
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
            title: "Resize"
          })]
        }, a);
      };
    return (0, m.jsx)(At.Z4, {
      text: e,
      seed: t,
      layoutIndex: i,
      heroRange: a,
      accentSet: l,
      noHero: u,
      animate: e => !F(e),
      fontFamily: b.fontFamily || At.dn,
      highlightColor: b.color || At.ko,
      secondaryColor: b.scatterSecondaryColor || At.m4,
      hugeColor: b.scatterHugeColor || At.Nw,
      wordDelays: p,
      wordColors: D,
      seekStyle: y,
      wrapWord: k
    }, t);
  }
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
  if (b.ransom) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
    return (0, m.jsx)(wt.NT, {
      text: e,
      animate: !!b.ransomAnimate,
      seed: b.ransomSeed || 0
    }, t);
  }
  if (b.tornPaper) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = b.fontFamily || "Archivo Black",
      r = b.color || yn.YB,
      i = b.tornPaperColor || yn.Ph,
      a = b.tornShadowColor || yn.Xt,
      l = b.textCase || "none",
      u = e => "uppercase" === l ? e.toUpperCase() : "lowercase" === l ? e.toLowerCase() : "capitalize" === l ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e,
      c = (e, t, o, l) => (0, m.jsx)("span", {
        className: o,
        style: l,
        children: (0, m.jsx)(yn.eY, {
          text: e,
          fontFamily: n,
          fillColor: r,
          paperColor: i,
          shadowColor: a,
          textCase: "none"
        })
      }, t),
      p = String(e).split("\n");
    if (M && "char" === (null === d || void 0 === d ? void 0 : d.type)) {
      let e = 0;
      const n = d.delayBase || .04,
        r = "0.2em";
      return (0, m.jsx)("span", {
        className: d.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: p.map((t, i) => (0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: (0, Te.p$)(u(t)).map((t, a) => {
            const l = e++ * n;
            return " " === t ? (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                display: "inline-block",
                width: "0.25em",
                animationDelay: "".concat(l, "s")
              }, y(l))
            }, "".concat(i, "_").concat(a)) : c(t, "".concat(i, "_").concat(a), "char-span", (0, o.A)({
              display: "inline-block",
              verticalAlign: "baseline",
              marginLeft: r,
              marginRight: r,
              animationDelay: "".concat(l, "s")
            }, y(l)));
          })
        }, i))
      }, "".concat(t, "_").concat(d.id));
    }
    const D = (0, m.jsx)(yn.eY, {
      text: e,
      fontFamily: n,
      fillColor: r,
      paperColor: i,
      shadowColor: a,
      textCase: l
    }, t);
    return T(D);
  }
  if (b.girly) {
    const t = b.color || bt.Un,
      n = Array.isArray(b.lineFonts) ? b.lineFonts : bt.bi,
      o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      r = b.textCase || "none",
      i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      a = sc(o, _d, i.length) || _c(b.miniHighlightPick, i.length) || void 0,
      l = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
      u = l && l.length === i.length ? l.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null;
    return (0, m.jsx)(bt.aS, {
      className: u ? void 0 : "girly-wrapper",
      text: e,
      color: t,
      fonts: n,
      textCase: r,
      heroPick: a,
      wordDelays: u,
      seekStyle: y,
      style: (u ? null : y(0)) || void 0
    }, o);
  }
  if (b.bubble) {
    const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      n = b.color || "#ffdaec",
      i = (0, Fe.h3)(b),
      a = b.textCase || "capitalize",
      l = e => "uppercase" === a ? e.toUpperCase() : "lowercase" === a ? e.toLowerCase() : "capitalize" === a ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e,
      u = (e, t, o, r) => (0, m.jsx)("span", {
        className: o,
        style: r,
        children: (0, m.jsx)(Sn.Ty, {
          text: e,
          fillColor: n,
          outlineColor: i,
          textCase: "none"
        })
      }, t),
      c = String(e).split("\n");
    if (M && "char" === (null === d || void 0 === d ? void 0 : d.type)) {
      let e = 0;
      const n = d.delayBase || .04;
      return (0, m.jsx)("span", {
        className: d.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: c.map((t, r) => (0, m.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: (0, Te.p$)(l(t)).map((t, i) => {
            const a = e++ * n;
            return " " === t ? (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                display: "inline-block",
                width: "0.32em",
                animationDelay: "".concat(a, "s")
              }, y(a))
            }, "".concat(r, "_").concat(i)) : u(t, "".concat(r, "_").concat(i), "char-span", (0, o.A)({
              verticalAlign: "baseline",
              animationDelay: "".concat(a, "s")
            }, y(a)));
          })
        }, r))
      }, "".concat(t, "_").concat(d.id));
    }
    if (W) {
      const e = (null === s || void 0 === s ? void 0 : s.start) || 0,
        n = d.delayBase || .06;
      let i = 0;
      return (0, m.jsx)("span", {
        className: d.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: c.map((t, a) => {
          const c = l(t).split(/\s+/).filter(Boolean),
            d = (null === s || void 0 === s ? void 0 : s.lineWords) && s.lineWords[a] || null;
          return (0, m.jsx)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap"
            },
            children: c.map((t, l) => {
              const s = d && d[l] ? Math.max(0, d[l].start - e) : i * n;
              return i += 1, (0, m.jsxs)(r.Fragment, {
                children: [u(t, "wu".concat(a, "_").concat(l), "word-span", (0, o.A)({
                  verticalAlign: "baseline",
                  animationDelay: "".concat(s, "s")
                }, y(s))), l < c.length - 1 ? (0, m.jsx)("span", {
                  style: {
                    display: "inline-block",
                    width: "0.28em"
                  }
                }) : null]
              }, "w".concat(a, "_").concat(l));
            })
          }, a);
        })
      }, "".concat(t, "_").concat(d.id, "_wbw"));
    }
    const p = (0, m.jsx)(Sn.Ty, {
      text: e,
      fillColor: n,
      outlineColor: i,
      textCase: a
    }, t);
    return T(p);
  }
  if (b.popupChat) {
    const t = b.popupChatColor || "#5EE5AC",
      n = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      r = "left" === b.popupChatDirection ? " popup-chat-flipped" : "";
    return (0, m.jsx)("span", {
      className: "popup-chat-wrapper".concat(r),
      style: (0, o.A)({
        "--pc-color": t
      }, y(.05)),
      children: e
    }, n);
  }
  if (b.notificationBanner) {
    const t = (0, Tn.Hm)(b.notifAppType || "instagram"),
      n = b.notifSenderName || t.appName,
      o = (null === s || void 0 === s ? void 0 : s.blockId) && F[s.blockId] || b.notifDefaultTransition || "notif-slide-down",
      r = (0, Te.A5)(o),
      i = (null === r || void 0 === r ? void 0 : r.cssClass) || "anim-notif-slide-down",
      a = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
      l = "".concat(a, "_").concat(o),
      u = t.gradient ? {
        background: t.gradient
      } : {
        background: t.bg
      };
    return (0, m.jsxs)("div", {
      className: "notif-wrapper ".concat(i),
      style: y(.05) || void 0,
      children: [(0, m.jsx)("div", {
        className: "notif-icon-tile",
        style: u,
        children: (0, m.jsx)("svg", {
          viewBox: t.viewBox,
          xmlns: "http://www.w3.org/2000/svg",
          fill: t.fg,
          children: (0, m.jsx)("path", {
            d: t.path
          })
        })
      }), (0, m.jsxs)("div", {
        className: "notif-body",
        children: [(0, m.jsxs)("div", {
          className: "notif-row-top",
          children: [(0, m.jsx)("span", {
            className: "notif-sender",
            children: n
          }), (0, m.jsx)("span", {
            className: "notif-time",
            children: "now"
          })]
        }), (0, m.jsx)("span", {
          className: "notif-text",
          children: e
        })]
      })]
    }, l);
  }
  const xe = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (a = h.current) || void 0 === a ? void 0 : a.blockId) || "none";
  return py(e, d, xe, u);
};
