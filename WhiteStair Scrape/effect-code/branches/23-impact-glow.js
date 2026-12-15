/**
 * WhiteStair production renderer branch: impactGlow
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1075754-1080959
 * Condition: b.impactGlow
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
