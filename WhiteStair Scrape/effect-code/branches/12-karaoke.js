/**
 * WhiteStair production renderer branch: karaoke
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1043598-1044763
 * Condition: b.karaoke
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.karaoke) {
  const t = b.karaokeColors || {
      active: "#000000",
      bg: "rgba(235,235,235,0.85)"
    },
    n = (e => {
      const t = String(e || "#000000").replace("#", ""),
        n = 3 === t.length ? t.split("").map(e => e + e).join("") : t.padEnd(6, "0"),
        o = parseInt(n.slice(0, 2), 16),
        r = parseInt(n.slice(2, 4), 16),
        i = parseInt(n.slice(4, 6), 16);
      return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.15)");
    })(t.active),
    o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    a = (e, o) => {
      const r = String(e).split(/\s+/).filter(Boolean),
        a = i && i[o] || [];
      return r.map((e, i) => {
        const l = a[i],
          u = !!l && oa >= l.start;
        return (0, m.jsx)("span", {
          style: {
            color: u ? t.active : n,
            transition: "color 0.15s ease-out",
            marginInlineEnd: i < r.length - 1 ? "0.35em" : 0
          },
          children: e
        }, "".concat(o, "_").concat(i));
      });
    },
    l = String(e).split("\n");
  return (0, m.jsx)("span", {
    style: {
      background: t.bg,
      padding: "0.25em 0.55em",
      borderRadius: "0.45em",
      backdropFilter: pa.current ? "none" : "blur(8px)",
      WebkitBackdropFilter: pa.current ? "none" : "blur(8px)",
      display: "inline-block",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      lineHeight: 1.25
    },
    children: l.map((e, t) => (0, m.jsxs)(r.Fragment, {
      children: [a(e, t), t < l.length - 1 && (0, m.jsx)("br", {})]
    }, "kl_".concat(t)))
  }, o);
}
