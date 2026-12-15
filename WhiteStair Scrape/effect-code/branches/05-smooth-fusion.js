/**
 * WhiteStair production renderer branch: smoothFusion
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1023952-1030485
 * Condition: b.smoothFusion
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
