/**
 * WhiteStair production renderer branch: hind
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1047006-1048526
 * Condition: b.hind
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
