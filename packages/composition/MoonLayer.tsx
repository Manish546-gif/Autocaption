import { useRef, useLayoutEffect, type RefObject } from "react";
import { Img, useVideoConfig } from "remotion";
import { sheetOf } from "./safeDepth";
import type { Mask } from "./Scene";
import { needsSubject, type MoonEvent } from "./library";
const drawn =
  /^(Angel Wings|Big Head|Body Assemble|Clone Fan|Colour Isolation|Ding Sparkle|Dolly Zoom|Echo Trail|Fireball Burst|Flame Eyes|Invisible Cloak|Lens Flare|Lightning Eyes|Manga Focus Lines|Neon Outline|Old Film|Pixelate|Pop Ring|Privacy Mosaic|Rgb Border|Rgb Split|Snow|Stardust Dissolve|Subject Pop Flash|Symbol Rain|Teleport|Vhs|Whoosh Lines)$/;
type Context = CanvasRenderingContext2D;
const surface = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c.getContext("2d")!;
};
function cover(
  ctx: Context,
  img: HTMLVideoElement | HTMLImageElement,
  w: number,
  h: number,
) {
  const x = "videoWidth" in img ? img.videoWidth : img.naturalWidth,
    y = "videoHeight" in img ? img.videoHeight : img.naturalHeight;
  if (!x || !y) return false;
  const s = Math.max(w / x, h / y);
  ctx.drawImage(img, (w - x * s) / 2, (h - y * s) / 2, x * s, y * s);
  return true;
}
// Estimate head position from the first connected, wide rows of the foreground.
function face(matte: HTMLCanvasElement) {
  const small = surface(100, 160);
  small.drawImage(matte, 0, 0, 100, 160);
  const data = small.getImageData(0, 0, 100, 160).data;
  let top = -1,
    x = 0,
    n = 0,
    span = 0;
  for (let y = 0; y < 160; y++) {
    let l = 100,
      r = 0;
    for (let i = 0; i < 100; i++)
      if (data[(100 * y + i) * 4 + 3] > 128) {
        l = Math.min(i, l);
        r = i;
      }
    if (r - l < 6) continue;
    if (top === -1) top = y;
    if (y > top + 12) break;
    span = Math.max(span, r - l);
    x += (l + r) / 200;
    n++;
  }
  const radius = Math.min(0.32, Math.max(0.09, span * 0.005));
  return {
    x: n ? x / n : 0.5,
    y: n ? top / 160 + radius * 0.69 : 0.37,
    radius,
  };
}
export function MoonLayer({
  events,
  source,
  redraw,
  frame,
  mask,
}: {
  events: MoonEvent[];
  source: RefObject<HTMLDivElement | null>;
  redraw: RefObject<((image: CanvasImageSource) => void) | null>;
  frame: number;
  mask?: Mask;
}) {
  const { width: w, height: h } = useVideoConfig(),
    ref = useRef<HTMLCanvasElement>(null),
    sheet = useRef<HTMLImageElement>(null);
  const active = events.filter((v) => v.a > 0.001 && drawn.test(v.name));
  const index = mask ? sheetOf(frame, mask.count) : 0;
  const useMask =
    mask && active.some((e) => needsSubject("Moonshot · " + e.name));
  useLayoutEffect(() => {
    const canvas = ref.current,
      element = source.current?.querySelector<
        HTMLImageElement | HTMLVideoElement
      >("img, video"),
      tile = sheet.current;
    if (!canvas) return;
    let img = element;
    // The worker can replace the previous image after this layout pass.
    // Redraw from the decoder callback before Remotion releases this frame.
    redraw.current = (decoded) => {
      if (
        decoded instanceof HTMLImageElement ||
        decoded instanceof HTMLVideoElement
      ) {
        img = decoded;
        render();
      }
    };
    const render = () => {
      const ctx = canvas.getContext("2d")!;
      if (!img || (tile && !tile.naturalWidth)) return;
      const base = surface(w, h);
      if (!cover(base, img, w, h)) return;
      ctx.clearRect(0, 0, w, h);
      const fg = surface(w, h);
      if (tile && mask) {
        const k = frame % 30,
          tw = tile.naturalWidth / 6,
          th = tile.naturalHeight / 5,
          s = Math.max(w / mask.width, h / mask.height),
          sw = s * mask.width,
          sh = s * mask.height;
        fg.drawImage(
          tile,
          (k % 6) * tw,
          Math.floor(k / 6) * th,
          tw,
          th,
          (w - sw) / 2,
          (h - sh) / 2,
          sw,
          sh,
        );
        fg.globalCompositeOperation = "source-out";
        fg.drawImage(base.canvas, 0, 0);
        fg.globalCompositeOperation = "source-over";
      }
      const head = tile ? face(fg.canvas) : { x: 0.5, y: 0.38, radius: 0.16 };
      for (const event of active) {
        ctx.save();
        paint(ctx, event, base.canvas, fg.canvas, w, h, head, frame);
        ctx.restore();
      }
    };
    render();
    for (const el of [tile, element])
      for (const ev of ["load", "loadeddata", "seeked"])
        el?.addEventListener(ev, render);
    return () => {
      redraw.current = null;
      for (const el of [tile, element])
        for (const ev of ["load", "loadeddata", "seeked"])
          el?.removeEventListener(ev, render);
    };
  });
  if (!active.length) return null;
  return (
    <>
      {useMask && mask && (
        <Img
          ref={sheet}
          src={mask.sheets?.[index] ?? mask.url + index}
          crossOrigin="anonymous"
          style={{ display: "none" }}
        />
      )}
      <canvas
        ref={ref}
        width={w}
        height={h}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />
    </>
  );
}
function paint(
  c: Context,
  { name, p, a, t }: MoonEvent,
  base: HTMLCanvasElement,
  fg: HTMLCanvasElement,
  w: number,
  h: number,
  head: { x: number; y: number; radius: number },
  frame: number,
) {
  const x = head.x * w,
    y = head.y * h,
    r = head.radius * w,
    mid = w / 2,
    cy = h * 0.62,
    s = w / 1080;
  const wave = Math.sin(Math.PI * p),
    rand = (i: number) => {
      const f = Math.sin(i * 1549.17 + 12) * 43758.55;
      return f - Math.floor(f);
    };
  function glow(cx: number, ty: number, rad: number, fill: string) {
    const g = c.createRadialGradient(cx, ty, 0, cx, ty, rad);
    g.addColorStop(0, "white");
    g.addColorStop(0.19, fill);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(cx - rad, ty - rad, rad * 2, rad * 2);
  }
  function stroke(color: string, n: number, ...pts: number[]) {
    c.strokeStyle = color;
    c.lineWidth = n * s;
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.stroke();
  }
  function cutout(scale = 1, dx = 0, dy = 0) {
    c.drawImage(
      fg,
      x * (1 - scale) + dx,
      y * (1 - scale) + dy,
      w * scale,
      h * scale,
    );
  }
  c.globalAlpha = a;
  switch (name) {
    case "Big Head":
      c.beginPath();
      c.ellipse(x, y, r * 1.65, r * 2.05, 0, 0, Math.PI * 2);
      c.clip();
      c.globalAlpha = 1;
      cutout(1 + 0.5 * a * (0.8 + 0.2 * wave));
      break;
    case "Angel Wings":
      for (const d of [-1, 1]) {
        c.save();
        c.translate(x, y + r * 1.6);
        c.scale(d, 1);
        c.rotate(-0.13 * Math.sin(t * 8));
        c.shadowBlur = 8 * s;
        c.shadowColor = "#deb98b";
        c.fillStyle = "#fff9eb";
        for (let i = 0; i < 18; i++) {
          c.beginPath();
          c.moveTo(0, r);
          c.bezierCurveTo(
            w * 0.28,
            r * 0.7,
            w * 0.35,
            h * (i * 0.011 - 0.06),
            w * (0.48 - i * 0.009),
            h * (i * 0.016 - 0.22),
          );
          c.quadraticCurveTo(0.3 * w, -0.02 * h, 0, -0.03 * h);
          c.fill();
        }
        c.restore();
      }
      cutout();
      break;
    case "Clone Fan":
    case "Echo Trail":
      for (let i = 3; i >= 1; i--) {
        c.globalAlpha = a * (1 - 0.22 * i);
        const d = i * w * 0.105 * (0.4 + 0.6 * wave);
        if (name === "Echo Trail") {
          c.filter = "hue-rotate(" + i * 67 + "deg) saturate(2)";
          cutout(1, -d * 0.55, i * 0.013 * h);
        } else {
          cutout(1 - i * 0.06, d, i * h * 0.025);
          cutout(1 - i * 0.06, -d, i * h * 0.025);
        }
      }
      c.globalAlpha = 1;
      c.filter = "none";
      cutout();
      break;
    case "Dolly Zoom": {
      const scale = 1 + 0.38 * a;
      c.globalAlpha = 1;
      c.drawImage(
        base,
        mid * (1 - scale),
        y * (1 - scale),
        scale * w,
        scale * h,
      );
      cutout(1 + 0.08 * a);
      break;
    }
    case "Colour Isolation":
      c.filter = "grayscale(1)";
      c.drawImage(base, 0, 0);
      c.filter = "none";
      cutout();
      break;
    case "Neon Outline":
    case "Subject Pop Flash":
      c.shadowColor = name === "Neon Outline" ? "#00eaff" : "#fff";
      c.shadowBlur = (name === "Neon Outline" ? 13 : 75) * s;
      c.globalAlpha = a;
      for (let i = 0; i < 8; i++)
        cutout(1, Math.sin(i * 0.785) * 7 * s, Math.cos(i * 0.785) * 7 * s);
      c.shadowBlur = 0;
      c.globalAlpha = 1;
      cutout(name === "Neon Outline" ? 1 : 1 + 0.12 * a * wave);
      break;
    case "Body Assemble":
    case "Invisible Cloak":
    case "Teleport":
    case "Stardust Dissolve": {
      const cloak = name === "Invisible Cloak",
        assemble = name === "Body Assemble",
        k = assemble
          ? Math.max(0, 1 - 2 * p)
          : name === "Stardust Dissolve"
            ? Math.min(1, 2 * p)
            : wave;
      const clean = surface(w, h);
      clean.drawImage(fg, 0, 0);
      clean.globalCompositeOperation = "source-in";
      // Fill the silhouette with a mirrored edge sample, preserving the real surroundings.
      clean.filter = "blur(" + 25 * s + "px)";
      clean.drawImage(
        base,
        0,
        0,
        0.08 * w,
        h,
        -0.08 * w,
        -0.08 * h,
        w * 1.16,
        h * 1.16,
      );
      c.globalAlpha = a * Math.min(1, k * 3);
      c.drawImage(clean.canvas, 0, 0);
      if (cloak) {
        c.globalAlpha = 0.18 * a;
        for (let j = 0; j < h; j += 9)
          c.drawImage(
            fg,
            0,
            j,
            w,
            9,
            Math.sin(j * 0.086 + t * 10) * 21 * s,
            j,
            w,
            9,
          );
      } else if (name === "Teleport") {
        c.globalAlpha = a * (1 - k);
        cutout(1, w * k * 0.3, 0);
        glow(x, y + r, w * 0.6 * k + 0.01, "#af7aff");
      } else {
        c.globalAlpha = a;
        const u = Math.max(8, Math.round(24 * s));
        for (let j = 0; j < h; j += u)
          for (let i = 0; i < w; i += u) {
            const seed = rand(i + j * 123),
              delta = Math.max(0, k * 1.5 - seed);
            c.drawImage(
              fg,
              i,
              j,
              u,
              u,
              i + delta * w * (seed - 0.4),
              j - delta * h * 0.47,
              u * (1 - 0.6 * delta),
              u * (1 - 0.6 * delta),
            );
          }
      }
      break;
    }
    case "Pixelate":
    case "Privacy Mosaic": {
      const ww = Math.max(8, Math.round(w / (s * 55 * a + 1))),
        small = surface(ww, Math.ceil((h / w) * ww));
      small.drawImage(base, 0, 0, ww, small.canvas.height);
      if (name === "Privacy Mosaic") {
        c.beginPath();
        c.ellipse(x, y, r * 1.24, r * 1.56, 0, 0, 2 * Math.PI);
        c.clip();
      }
      c.globalAlpha = 1;
      c.imageSmoothingEnabled = false;
      c.drawImage(small.canvas, 0, 0, w, h);
      break;
    }
    case "Flame Eyes":
    case "Lightning Eyes":
      c.globalCompositeOperation = "screen";
      for (const d of [-1, 1]) {
        const cx = x + d * r * 0.33;
        if (name === "Lightning Eyes") {
          c.shadowColor = "#399bff";
          c.shadowBlur = 14 * s;
          const pts = [cx, y];
          for (let i = 1; i < 15; i++)
            pts.push(
              cx + d * i * r * 0.13,
              y + (rand(i + frame) - 0.5) * r * 0.38,
            );
          stroke("#188aff", 7, ...pts);
          stroke("#fff", 2, ...pts);
          glow(cx, y, r * 0.45, "#207eff");
        } else
          for (let i = 0; i < 9; i++)
            glow(
              cx + Math.sin(t * 18 + i) * r * 0.07,
              y - r * i * 0.062,
              r * (0.29 - i * 0.024),
              "#ff5700",
            );
      }
      break;
    case "Fireball Burst":
      c.globalCompositeOperation = "screen";
      for (let i = 0; i < 32; i++)
        glow(
          mid + Math.sin(i) * w * 0.23 * p,
          cy - h * 0.42 * p + Math.cos(i) * h * 0.11 * p,
          (0.025 + rand(i) * 0.115) * w * wave + 0.01,
          "#f4490f",
        );
      break;
    case "Lens Flare": {
      const xx = w * (0.12 + 0.75 * p),
        yy = h * 0.18;
      c.globalCompositeOperation = "screen";
      glow(xx, yy, w * 0.19, "#fbe1bf");
      c.scale(1, 0.014);
      glow(xx, yy / 0.014, w * 0.8, "#c2e4ff");
      break;
    }
    case "Ding Sparkle":
    case "Pop Ring":
      c.translate(mid, h * 0.81);
      c.strokeStyle = "#edff58";
      c.lineWidth = 5 * s;
      c.globalAlpha = a * wave;
      for (let i = 0; i < 3; i++) {
        const radius = w * (0.025 + 0.13 * p + i * 0.025);
        if (name === "Pop Ring") {
          c.beginPath();
          c.arc(0, 0, radius, 0, 2 * Math.PI);
          c.stroke();
        } else {
          c.rotate(Math.PI / 4);
          c.strokeRect(-radius / 2, -radius / 2, radius, radius);
          glow(0, 0, radius, "#f8ffac");
        }
      }
      break;
    case "Manga Focus Lines":
      for (let i = 0; i < 145; i++) {
        const angle = rand(i) * Math.PI * 2,
          dx = Math.cos(angle) * w,
          dy = Math.sin(angle) * h,
          k = 0.25 + 0.25 * rand(i + Math.floor(t * 18));
        c.globalAlpha = a * (0.4 + rand(i) * 0.6);
        stroke(
          "white",
          1 + rand(i) * 5,
          mid + dx * k,
          h / 2 + dy * k,
          mid + dx,
          h / 2 + dy,
        );
      }
      break;
    case "Whoosh Lines":
      c.lineCap = "round";
      for (let i = 0; i < 8; i++) {
        const xx = w * (p * 1.6 - 0.8 + rand(i) * 0.18),
          yy = h * (0.37 + 0.044 * i);
        stroke("#fff", 14, xx, yy, xx + w * 0.54, yy - h * 0.09);
      }
      break;
    case "Rgb Border":
      c.shadowBlur = 15 * s;
      for (const d of [-1, 1]) {
        c.shadowColor = c.strokeStyle = d === 1 ? "#fe2074" : "#0affff";
        c.lineWidth = 5 * s;
        c.strokeRect(
          10 * s + d * 4 * s,
          12 * s - d * 4 * s,
          w - 20 * s,
          h - 24 * s,
        );
      }
      break;
    case "Rgb Split": {
      const layer = surface(w, h);
      c.globalCompositeOperation = "screen";
      for (const d of [-1, 1]) {
        layer.globalCompositeOperation = "source-over";
        layer.drawImage(base, 0, 0);
        layer.globalCompositeOperation = "multiply";
        layer.fillStyle = d === 1 ? "#ff0000" : "#00ffff";
        layer.fillRect(0, 0, w, h);
        c.drawImage(layer.canvas, d * 22 * s * wave, 0);
      }
      break;
    }
    case "Snow":
    case "Symbol Rain":
      for (let i = 0; i < 112; i++) {
        const z = rand(i + 2),
          xx = w * rand(i) + Math.sin(i + t) * w * 0.017,
          yy = ((rand(i + 300) + t * (0.16 + z * 0.47)) % 1) * h;
        c.globalAlpha = a * (0.25 + 0.75 * z);
        c.fillStyle = name === "Snow" ? "white" : "#7aff86";
        if (name === "Snow") {
          c.beginPath();
          c.arc(xx, yy, (1 + z * 5) * s, 0, Math.PI * 2);
          c.fill();
        } else {
          c.shadowColor = "#48ff62";
          c.shadowBlur = 11 * s;
          c.font = "bold " + (26 + z * 85) * s + "px Inter";
          c.fillText("$₹€£¥"[i % 5], xx, yy);
        }
      }
      break;
    case "Old Film":
    case "Vhs": {
      const old = name === "Old Film";
      c.filter = old
        ? "grayscale(1) sepia(.76) contrast(1.23)"
        : "saturate(.66) brightness(1.15) contrast(.86)";
      c.drawImage(base, 0, 0);
      c.filter = "none";
      const noise = surface(320, 480),
        data = noise.createImageData(320, 480);
      let seed = frame + 129;
      for (let i = 0; i < data.data.length; i += 4) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        data.data[i] = data.data[i + 1] = data.data[i + 2] = seed >>> 24;
        data.data[i + 3] = 48;
      }
      noise.putImageData(data, 0, 0);
      c.drawImage(noise.canvas, 0, 0, w, h);
      if (old) {
        const xx = w * rand(Math.floor(frame / 4));
        stroke("#fff5", 2, xx, 0, xx + 5, h);
        const g = c.createRadialGradient(
          mid,
          h / 2,
          w * 0.33,
          mid,
          h / 2,
          h * 0.61,
        );
        g.addColorStop(0, "transparent");
        g.addColorStop(1, "#1d1004dc");
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
      } else {
        for (let j = 0; j < h; j += 8) stroke("#38305040", 2, 0, j, w, j);
        c.fillStyle = "white";
        c.font = 32 * s + "px monospace";
        c.fillText("● REC", 0.07 * w, 0.085 * h);
        c.fillText(
          new Date(t * 1000).toISOString().slice(11, 19),
          0.07 * w,
          0.11 * h,
        );
      }
      break;
    }
  }
}
