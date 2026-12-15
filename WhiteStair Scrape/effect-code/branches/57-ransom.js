/**
 * WhiteStair production renderer branch: ransom
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1289378-1289528
 * Condition: b.ransom
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.ransom) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
  return (0, m.jsx)(wt.NT, {
    text: e,
    animate: !!b.ransomAnimate,
    seed: b.ransomSeed || 0
  }, t);
}
