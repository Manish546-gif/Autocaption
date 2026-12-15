/**
 * WhiteStair production renderer branch: pillBg
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1042834-1043179
 * Condition: b.pillBg
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.pillBg) {
  const t = b.pillBg,
    n = b.customCSS || {};
  return G((0, m.jsx)("span", {
    style: {
      display: "inline-block",
      padding: n.padding || "2px 28px",
      borderRadius: "9999px",
      backgroundColor: t,
      boxShadow: n.boxShadow || "0 8px 20px rgba(0,0,0,0.5)",
      border: n.border || "1px solid rgba(255,255,255,0.08)",
      textShadow: n.textShadow,
      lineHeight: 1.2
    },
    children: H(e, 0, "pill")
  }));
}
