/**
 * WhiteStair production renderer branch: girly
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1290887-1291510
 * Condition: b.girly
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.girly) {
  const t = b.color || bt.Un,
    n = Array.isArray(b.lineFonts) ? b.lineFonts : bt.bi,
    o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    r = b.textCase || "none",
    i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    a = sc(o, _d, i.length) || _c(b.miniHighlightPick, i.length) || void 0,
    l = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
    u = l && l.length === i.length ? l.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null;
  return (0, m.jsx)(bt.aS, {
    className: u ? void 0 : "girly-wrapper",
    text: e,
    color: t,
    fonts: n,
    textCase: r,
    heroPick: a,
    wordDelays: u,
    seekStyle: y,
    style: (u ? null : y(0)) || void 0
  }, o);
}
