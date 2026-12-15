/**
 * WhiteStair production renderer branch: estate
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1204066-1204932
 * Condition: b.estate
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.estate) {
  const t = String(e).split("\n"),
    n = t[0] || "",
    o = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    r = o && o[1] || [],
    i = r.length ? r.map(e => String(e.word || "")) : String(t[1] || "").split(/\s+/).filter(Boolean),
    a = o && o[0] || [],
    l = a.length ? Number(a[0].start) : NaN;
  return (0, m.jsx)(Mt.A, {
    videoRef: Qi,
    mainWord: n,
    subWords: i,
    subTimings: r,
    blockStart: (null === s || void 0 === s ? void 0 : s.start) || 0,
    blockEnd: (null === s || void 0 === s ? void 0 : s.end) || 0,
    mainStart: Number.isFinite(l) ? l : (null === s || void 0 === s ? void 0 : s.start) || 0,
    blockId: (null === s || void 0 === s ? void 0 : s.blockId) || "estate",
    lightHex: b.estateLightColor || rn._g,
    darkHex: b.estateDarkColor || rn.eE,
    subColor: b.estateSubColor || rn.M_,
    fontFamily: b.fontFamily || "Montserrat",
    subFontFamily: Array.isArray(b.lineFonts) && b.lineFonts[1] || "Inter",
    overlay: !!b.estateOverlay,
    textCase: (b.textCase || "none").toLowerCase(),
    isCapturing: pa.current,
    currentTime: oa
  });
}
