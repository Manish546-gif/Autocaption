/**
 * WhiteStair public-preview renderer branch: notificationBanner
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 69201-70864
 * Condition: e.notificationBanner
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.notificationBanner) {
  const t = (0, o.Hm)(e.notifAppType || "instagram"),
    n = e.notifSenderName || t.appName,
    u = t.gradient || t.bg;
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-grid",
      gridTemplateColumns: "auto 1fr",
      gap: "5px",
      alignItems: "start",
      background: "rgba(255,255,255,0.82)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      borderRadius: "7px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(255,255,255,0.55)",
      padding: "5px 6px 5px 5px",
      minWidth: "110px",
      maxWidth: "140px",
      textAlign: "left",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    children: [(0, U.jsx)("div", {
      style: {
        width: "16px",
        height: "16px",
        borderRadius: "4px",
        background: u,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        flexShrink: 0,
        boxShadow: "0 1px 2px rgba(0,0,0,0.12)"
      },
      children: (0, U.jsx)("svg", {
        viewBox: t.viewBox,
        fill: t.fg,
        xmlns: "http://www.w3.org/2000/svg",
        style: {
          width: "65%",
          height: "65%",
          display: "block"
        },
        children: (0, U.jsx)("path", {
          d: t.path
        })
      })
    }), (0, U.jsxs)("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0
      },
      children: [(0, U.jsxs)("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "4px"
        },
        children: [(0, U.jsx)("span", {
          style: {
            fontSize: "6.5px",
            fontWeight: 700,
            color: "rgba(0,0,0,0.85)",
            letterSpacing: "0.3px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          },
          children: n
        }), (0, U.jsx)("span", {
          style: {
            fontSize: "6px",
            fontWeight: 400,
            color: "rgba(0,0,0,0.4)",
            flexShrink: 0
          },
          children: "now"
        })]
      }), (0, U.jsx)("span", {
        style: {
          fontSize: "8px",
          fontWeight: 500,
          color: "rgba(0,0,0,0.92)",
          lineHeight: 1.25,
          marginTop: "1px",
          wordWrap: "break-word"
        },
        children: c("this is sample text now")
      })]
    })]
  });
}
