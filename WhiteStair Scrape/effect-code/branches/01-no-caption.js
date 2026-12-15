/**
 * WhiteStair production renderer branch: noCaption
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1002906-1003189
 * Condition: b.noCaption||"no-caption"===C.id||"no-caption"===(null===s||void 0===s?void 0:s.themeId)
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.noCaption || "no-caption" === C.id || "no-caption" === (null === s || void 0 === s ? void 0 : s.themeId)) {
  return !u && !Ji && !pa.current && jl ? (0, m.jsx)("span", {
    style: {
      fontFamily: "'Montserrat', sans-serif",
      fontSize: "12px",
      fontWeight: 600,
      letterSpacing: "0.04em",
      opacity: .85
    },
    children: "No caption"
  }) : null;
}
