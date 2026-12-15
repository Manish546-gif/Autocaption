/**
 * WhiteStair production renderer branch: notificationBanner
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1293767-1294749
 * Condition: b.notificationBanner
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.notificationBanner) {
  const t = (0, Tn.Hm)(b.notifAppType || "instagram"),
    n = b.notifSenderName || t.appName,
    o = (null === s || void 0 === s ? void 0 : s.blockId) && F[s.blockId] || b.notifDefaultTransition || "notif-slide-down",
    r = (0, Te.A5)(o),
    i = (null === r || void 0 === r ? void 0 : r.cssClass) || "anim-notif-slide-down",
    a = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    l = "".concat(a, "_").concat(o),
    u = t.gradient ? {
      background: t.gradient
    } : {
      background: t.bg
    };
  return (0, m.jsxs)("div", {
    className: "notif-wrapper ".concat(i),
    style: y(.05) || void 0,
    children: [(0, m.jsx)("div", {
      className: "notif-icon-tile",
      style: u,
      children: (0, m.jsx)("svg", {
        viewBox: t.viewBox,
        xmlns: "http://www.w3.org/2000/svg",
        fill: t.fg,
        children: (0, m.jsx)("path", {
          d: t.path
        })
      })
    }), (0, m.jsxs)("div", {
      className: "notif-body",
      children: [(0, m.jsxs)("div", {
        className: "notif-row-top",
        children: [(0, m.jsx)("span", {
          className: "notif-sender",
          children: n
        }), (0, m.jsx)("span", {
          className: "notif-time",
          children: "now"
        })]
      }), (0, m.jsx)("span", {
        className: "notif-text",
        children: e
      })]
    })]
  }, l);
}
