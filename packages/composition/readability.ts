import { freeSpace, safeSlot } from "./safeDepth";
export function depthY(crown: number, lineHeight: number, overlap = 60) {
  if (crown < 0) return 0.26;
  return Math.max(
    0.025 + lineHeight / 2,
    crown + Math.min(0.17, lineHeight) * (overlap / 100 - 0.5),
  );
}

export function placeDepthText(
  root: HTMLElement,
  images: Map<number, HTMLImageElement>,
  frame: number,
  width: number,
  height: number,
  rx: number,
  ry: number,
  from: number,
  to: number,
  preference?: number,
) {
  const stage = root.getBoundingClientRect();
  const zoom = stage.width / width;
  if (!zoom) return;
  const boxes = freeSpace(images, from, to, rx, ry);
  const cleanups: (() => void)[] = [];
  const items = [
    ...root.querySelectorAll<HTMLElement>("[data-track-title], [data-layer]"),
  ].filter(
    (node) =>
      node.hasAttribute("data-track-title") ||
      node.querySelector("[data-word]"),
  );
  // A split lead may have a visible part on each plane. Fit both after
  // allocating the headline, keeping occupied rows out of the fallback too.
  for (const lead of root.parentElement!.querySelectorAll<HTMLElement>(
    "[data-depth-lead]",
  )) {
    if (!root.contains(lead) && lead.querySelector("[data-word]"))
      items.push(lead);
  }
  items.sort(
    (a, b) =>
      Number(a.hasAttribute("data-depth-lead")) -
      Number(b.hasAttribute("data-depth-lead")),
  );
  const occupied: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  }[] = [];
  const remaining = (space: typeof boxes) =>
    occupied.reduce(
      (clear, { top, bottom, left, right }) =>
        clear.flatMap((b) =>
          b.y >= bottom || b.y + b.h <= top || b.x >= right || b.x + b.w <= left
            ? [b]
            : [
                { ...b, h: top - b.y },
                { ...b, y: bottom, h: b.y + b.h - bottom },
                { ...b, w: left - b.x },
                { ...b, x: right, w: b.x + b.w - right },
              ].filter((v) => v.h > 0.025 && v.w > 0.04),
        ),
      space,
    );
  let headline: { x: number; y: number; h: number } | undefined;
  for (const node of items) {
    const overlay = node.hasAttribute("data-track-title");
    const inner = overlay
      ? node
      : (node.firstElementChild as HTMLElement | null);
    if (!inner) continue;
    const visible = overlay
      ? [node]
      : [
          ...node.querySelectorAll<HTMLElement>(
            "[data-word], [data-word] [data-animated-letter]",
          ),
        ];
    const bounds = visible.map((w) => w.getBoundingClientRect());
    const x1 = (Math.min(...bounds.map((b) => b.left)) - stage.left) / zoom;
    const y1 = (Math.min(...bounds.map((b) => b.top)) - stage.top) / zoom;
    const x2 = (Math.max(...bounds.map((b) => b.right)) - stage.left) / zoom;
    const y2 = (Math.max(...bounds.map((b) => b.bottom)) - stage.top) / zoom;
    if (x2 <= x1 || y2 <= y1) continue;
    // Use the resting line size for the layout decision, and the transformed
    // glyph bounds (including perspective and per-word keyframes) for containment.
    const k = Math.min(
      1,
      (width * 0.88) / Math.max(1, inner.offsetWidth),
      (height * 0.26) / Math.max(1, inner.offsetHeight),
    );
    const wantedWidth = Math.max(0.025, (inner.offsetWidth * k) / width);
    const wantedHeight = Math.max(0.02, (inner.offsetHeight * k) / height);
    const old = node.getBoundingClientRect();
    const anchorX =
      (old.left - stage.left) / zoom + (overlay ? old.width / zoom / 2 : 0);
    const anchorY = (old.top + old.height / 2 - stage.top) / zoom;
    const anchored =
      preference !== -1 &&
      (overlay ||
        node.hasAttribute("data-depth-title") ||
        node.hasAttribute("data-track-phrase"));
    const lead = node.hasAttribute("data-depth-lead") && headline;
    const aim = lead
      ? Math.max(0, lead.y - lead.h / 2 - wantedHeight / 2 - 0.013)
      : anchored
        ? 0.235 + ((preference ?? 50) - 50) * 0.001
        : anchorY / height;
    const align = inner.style.textAlign;
    const targetX = lead
      ? lead.x
      : align === "left"
        ? 0.05 + wantedWidth / 2
        : align === "right"
          ? 0.95 - wantedWidth / 2
          : 0.5;
    let slot = safeSlot(
      remaining(boxes),
      wantedWidth,
      wantedHeight,
      aim,
      targetX,
    );
    // A cut or a crossing person may leave no common space for the entire
    // phrase. In that case fit against the actual frame, never remove the mask.
    if (!slot || slot.w < wantedWidth * 0.32) {
      const now = safeSlot(
        remaining(freeSpace(images, frame, frame, rx, ry)),
        wantedWidth,
        wantedHeight,
        aim,
        targetX,
      );
      if (now && (!slot || now.w > slot.w)) slot = now;
    }
    if (!slot) continue;
    const scale = Math.min(
      1,
      (slot.w * width) / (x2 - x1),
      (slot.h * height) / (y2 - y1),
    );
    const dx = slot.x * width - anchorX - scale * ((x1 + x2) / 2 - anchorX);
    const dy = slot.y * height - anchorY - scale * ((y1 + y2) / 2 - anchorY);
    node.style.transformOrigin = "0 0";
    node.style.scale = String(scale);
    node.style.translate = dx + "px " + dy + "px";
    node.dataset.fitted = String(frame);
    cleanups.push(() => {
      node.style.removeProperty("translate");
      node.style.removeProperty("scale");
      node.style.removeProperty("transform-origin");
      delete node.dataset.fitted;
    });
    if (node.hasAttribute("data-depth-title")) headline = slot;
    occupied.push({
      top: slot.y - slot.h / 2,
      bottom: slot.y + slot.h / 2,
      left: slot.x - slot.w / 2,
      right: slot.x + slot.w / 2,
    });
  }
  root.dataset.protected = String(frame);
  return () => {
    for (const reset of cleanups) reset();
    delete root.dataset.protected;
  };
}
