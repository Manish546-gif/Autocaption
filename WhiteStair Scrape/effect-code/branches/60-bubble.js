/**
 * WhiteStair production renderer branch: bubble
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1291510-1293489
 * Condition: b.bubble
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
