/**
 * WhiteStair production renderer branch: focus
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1271701-1272890
 * Condition: b.focus
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.focus) {
  const t = b.focusColors || {
      bg: "#FFE600",
      text: "#000000",
      base: "#FFFFFF"
    },
    n = t.base || b.color || "#FFFFFF",
    o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    a = (() => {
      if (!i) return null;
      let e = null;
      return i.forEach((t, n) => (t || []).forEach((t, o) => {
        t && "number" === typeof t.start && oa >= t.start && (e = {
          li: n,
          i: o
        });
      })), e;
    })(),
    l = (e, o) => {
      const r = String(e).split(/\s+/).filter(Boolean),
        l = i && i[o] || null,
        u = [];
      if (l && l.length) {
        let e = 0,
          t = Cl(l[0]);
        for (let n = 0; n < r.length; n += 1) {
          for (; t <= 0 && e < l.length - 1;) e += 1, t = Cl(l[e]);
          u.push(e), t -= 1;
        }
      }
      return r.map((e, i) => {
        const l = !!a && a.li === o && (u.length ? u[i] === a.i : i === a.i);
        return (0, m.jsx)("span", {
          style: {
            display: "inline-block",
            padding: "0.05em 0.25em",
            borderRadius: "0.18em",
            background: l ? t.bg : "transparent",
            color: l ? t.text : n,
            textShadow: l ? "none" : "1px 1px 2px rgba(0,0,0,0.6)",
            transition: "background-color 0.08s ease, color 0.08s ease",
            marginInlineEnd: i < r.length - 1 ? "0.15em" : 0
          },
          children: e
        }, "".concat(o, "_").concat(i));
      });
    },
    u = String(e).split("\n");
  return (0, m.jsx)("span", {
    style: {
      display: "inline-block",
      lineHeight: 1.4
    },
    children: u.map((e, t) => (0, m.jsxs)(r.Fragment, {
      children: [l(e, t), t < u.length - 1 && (0, m.jsx)("br", {})]
    }, "fc_".concat(t)))
  }, o);
}
