/**
 * WhiteStair production renderer branch: popular
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1044763-1045989
 * Condition: b.popular
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
