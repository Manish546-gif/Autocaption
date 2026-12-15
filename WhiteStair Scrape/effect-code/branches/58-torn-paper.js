/**
 * WhiteStair production renderer branch: tornPaper
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1289528-1290887
 * Condition: b.tornPaper
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
