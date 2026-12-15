/**
 * WhiteStair production renderer branch: blockTransition
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1003360-1006046
 * Condition: !u&&(0,Te.Q9)(null===d||void 0===d?void 0:d.id)&&Cs(b)&&Array.isArray(S)&&S.length>1
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
