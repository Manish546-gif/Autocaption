/**
 * WhiteStair production renderer branch: punch
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1061954-1066659
 * Condition: b.punch
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.punch) {
  var te;
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (te = h.current) || void 0 === te ? void 0 : te.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).split("\n"),
    a = b.punchAccent || bn.sS,
    l = b.punchColor || bn.LY,
    u = b.punchSeed || 0,
    c = !f && !Ji && !pa.current,
    d = pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    F = Array.from({
      length: bn.Y_
    }, (e, t) => (i[t] || "").split(" ").filter(Boolean)),
    x = Math.max(.4, (Number(null === s || void 0 === s ? void 0 : s.end) || n + 2) - n),
    y = !!b.punchExit,
    C = F.filter(e => e.length).length,
    A = (0, bn.db)(t, C, F.map(e => e.length), u),
    E = [];
  F.forEach((e, t) => {
    e.length && E.push(t);
  });
  const v = (() => {
      const e = Jd[t];
      if (!e) return null;
      const n = (0, bn.Xf)(((null === s || void 0 === s ? void 0 : s.words) || []).map(e => e.word));
      return void 0 === e.sig || e.sig === n ? e : null;
    })(),
    k = E.length ? E[Math.min(A.loud, E.length - 1)] : 0,
    B = v && Number.isInteger(v.loud) ? v.loud : null,
    S = null != B && (F[B] || []).length ? B : k,
    j = e => e === S ? bn.ui : bn.bP,
    M = F.map((e, t) => (0, bn.q5)(e.join(" ").length, j(t))),
    T = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    I = e => e === S ? T[0] : T[1],
    z = [];
  F.reduce((e, t) => (z.push(e), e + t.length), 0);
  const W = Oc(b, F.reduce((e, t) => e + t.length, 0)),
    L = (e, n, r) => {
      var i;
      const u = j(e),
        h = "".concat(t, ":").concat(z[e] + n),
        F = _d[h] || null,
        f = c && op === h,
        g = w(r, h, F, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (i = null === s || void 0 === s ? void 0 : s.end) && void 0 !== i ? i : (null === s || void 0 === s ? void 0 : s.start) || 0, F && F.transition),
        x = F && "number" === typeof F.sizeMul ? F.sizeMul : 1,
        y = F && "number" === typeof F.scale ? F.scale : 1,
        C = F && "number" === typeof F.rotation ? F.rotation : 0,
        E = F && "number" === typeof F.dx ? F.dx : 0,
        v = F && "number" === typeof F.dy ? F.dy : 0,
        k = F && F.fontFamily || null,
        B = W ? W.has(z[e] + n) : A.highlights[e] === n,
        T = F && "boolean" === typeof F.punchHighlight ? F.punchHighlight : B,
        L = u.rem * bn.D6 * M[e] * x,
        P = F && F.textCase || rs(b, e),
        N = as(P) ? os(r, P) : (0, bn.ZF)(r, u),
        R = F && F.color || (e === S || T ? a : l),
        O = (0, o.A)((0, o.A)({
          fontFamily: (0, It.oc)("'".concat(k || I(e) || u.font, "', ").concat(u.italic ? "serif" : "sans-serif"), N),
          fontWeight: u.weight,
          fontStyle: u.italic ? "italic" : "normal",
          fontSize: "".concat(L.toFixed(4), "em"),
          lineHeight: u.lh,
          whiteSpace: "nowrap",
          display: "inline-block"
        }, u.ls ? {
          letterSpacing: (0, bn.$o)(u.ls, L)
        } : null), d ? {
          filter: (0, bn.X5)(u, L)
        } : null),
        _ = d ? null : (0, bn.SE)(u, L);
      let H = null;
      if (F && F.transition && "none" !== F.transition && "default" !== F.transition) {
        const e = (0, Te.A5)(F.transition);
        e && e.cssClass && (H = e);
      }
      const G = H && "char" !== H.type ? H.cssClass : "";
      return (0, m.jsxs)("span", {
        "data-solo-key": h,
        onMouseDown: c ? e => Xy(e, h) : void 0,
        onTouchStart: c ? e => Qy(e, h) : void 0,
        style: (0, o.A)((0, o.A)({}, F && F.textCase ? {
          textTransform: "none" === F.textCase ? "none" : F.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(E / 100 * p, "px, ").concat(v / 100 * D, "px) scale(").concat(y, ") rotate(").concat(C, "deg)"),
          transformOrigin: "center center",
          cursor: c ? "move" : "default",
          touchAction: "none",
          outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: c ? "auto" : "none"
        }),
        children: [g, !g && (G ? (0, m.jsx)("span", {
          className: G,
          style: {
            display: "inline-flex"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: O,
            children: (0, m.jsx)(bn.DG, {
              text: N,
              color: R,
              line: u,
              emSize: L,
              previewShadow: _
            })
          })
        }) : (0, m.jsx)("span", {
          style: O,
          children: (0, m.jsx)(bn.DG, {
            text: N,
            color: R,
            line: u,
            emSize: L,
            previewShadow: _
          })
        })), f && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, h),
          onTouchStart: e => Vy(e, h),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      }, h);
    };
  return (0, m.jsx)("span", {
    className: "punch-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      lineHeight: 1,
      textShadow: "none"
    },
    children: F.map((e, i) => {
      if (!e.length) return null;
      const a = r && r[i] && r[i][0] || null,
        l = a ? Math.max(0, Number(a.start) - n) : 0,
        u = a && Number.isFinite(Number(a.start)) ? Number(a.start) : n,
        s = g ? {
          "--cap-delay": "".concat(u - oa, "s")
        } : null,
        c = (0, m.jsx)("span", {
          className: A.anims[i],
          style: (0, o.A)({
            display: "block",
            animationDelay: "".concat(l, "s")
          }, s),
          children: (0, m.jsx)("span", {
            style: (0, o.A)({
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              whiteSpace: "nowrap",
              gap: "".concat(bn._3.toFixed(4), "em")
            }, i === S ? null : {
              margin: "".concat(bn.u.toFixed(4), "em 0")
            }),
            children: e.map((e, t) => L(i, t, e))
          })
        }, "pl_".concat(t, "_").concat(i));
      if (!y) return c;
      const d = (0, bn.i3)(x, l),
        p = g ? {
          "--cap-delay": "".concat(n + d - oa, "s")
        } : null;
      return (0, m.jsx)("span", {
        className: bn.cx[A.anims[i]],
        style: (0, o.A)({
          display: "block",
          animationDelay: "".concat(d, "s")
        }, p),
        children: c
      }, "px_".concat(t, "_").concat(i));
    })
  });
}
