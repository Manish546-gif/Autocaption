/**
 * WhiteStair production renderer branch: typographyDynamic
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1261846-1266379
 * Condition: b.typographyDynamic
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
