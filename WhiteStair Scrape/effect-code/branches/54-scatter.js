/**
 * WhiteStair production renderer branch: scatter
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1281374-1284893
 * Condition: b.scatter
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
