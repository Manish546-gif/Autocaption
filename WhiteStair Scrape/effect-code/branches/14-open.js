/**
 * WhiteStair production renderer branch: open
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1045989-1047006
 * Condition: b.open
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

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
