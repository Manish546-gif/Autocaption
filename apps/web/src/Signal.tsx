import { useRef, useEffect } from "react";

// Parametric ribbon projected across a field of fine audio traces.
export function Signal({ banner = false }: { banner?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d")!;
    let frame = 0,
      previous = 0,
      target = 0.5,
      pointer = 0.5;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const move = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      target = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    };
    const draw = (time: number) => {
      const w = el.clientWidth,
        h = el.clientHeight;
      const d = Math.min(devicePixelRatio, 2);
      if (!w || !h) return;
      if (el.width !== Math.round(w * d) || el.height !== Math.round(h * d)) {
        el.width = w * d;
        el.height = h * d;
      }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);
      pointer += (target - pointer) * 0.06;
      const t = still.matches ? 0 : time * 0.00032 + (pointer - 0.5) * 1.2;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      const colors = banner
        ? ["#affc37", "#56813e", "#253828", "#35452c", "#456936", "#cdff60"]
        : ["#ddff69", "#75e13c", "#e0ff74", "#a2f53b", "#d8ff73", "#5fe492"];
      colors.forEach((c, i) => grad.addColorStop(i / (colors.length - 1), c));
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = grad;
      for (let i = 0; i < 94; i++) {
        const a = i / 93;
        ctx.beginPath();
        for (let j = 0; j <= 180; j++) {
          let u = j / 180;
          const x = u * w;
          const k = banner ? 12 : 7.3;
          const y =
            h *
            (0.5 +
              0.205 * Math.sin(u * k - 1.8 + a * 3 + t) +
              0.134 * Math.sin(u * 10.5 + a * 1.7 - t * 0.73) +
              0.19 * (a - 0.5) * Math.cos(u * 6 + t * 0.58) +
              0.045 * Math.sin(u * 15 + t * 1.25 - a * 4));
          if (!j) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineWidth = i % 9 === 0 ? 1.35 : 0.8;
        ctx.globalAlpha =
          0.18 + 0.47 * Math.pow(Math.abs(Math.cos(a * 4.8)), 3);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    const loop = (time: number) => {
      if (time - previous > 38 && !document.hidden) {
        previous = time;
        draw(time);
      }
      if (!still.matches) frame = requestAnimationFrame(loop);
    };
    const resize = new ResizeObserver(() => draw(previous));
    resize.observe(el);
    const start = () => {
      cancelAnimationFrame(frame);
      draw(0);
      frame = requestAnimationFrame(loop);
    };
    still.addEventListener("change", start);
    window.addEventListener("pointermove", move);
    start();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      still.removeEventListener("change", start);
    };
  }, [banner]);
  return <canvas className="signal" aria-hidden ref={ref} />;
}
