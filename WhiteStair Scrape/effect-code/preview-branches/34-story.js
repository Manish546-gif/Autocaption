/**
 * WhiteStair public-preview renderer branch: story
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 46893-48037
 * Condition: e.story
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.story) {
  const t = "#FFFFFF",
    n = e.storyAccentColor || M.X4,
    u = {
      fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', serif"),
      fontWeight: 400,
      fontSize: "16px",
      letterSpacing: "normal",
      whiteSpace: "nowrap",
      textShadow: "0 2px 5px rgba(0,0,0,0.35)"
    },
    i = "0.24em";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      textAlign: "left",
      lineHeight: 1.1
    },
    children: [(0, U.jsxs)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t,
          marginRight: i
        }),
        children: "this"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t,
          marginRight: i
        }),
        children: "is"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: n,
          fontStyle: "italic"
        }),
        children: "story"
      })]
    }), (0, U.jsxs)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        "aria-hidden": "true",
        style: (0, r.A)((0, r.A)({}, u), {}, {
          display: "inline-block",
          visibility: "hidden",
          marginRight: i
        }),
        children: "this"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t,
          marginRight: i
        }),
        children: "made"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t
        }),
        children: "simple"
      })]
    })]
  });
}
