import {
  cueLeftEdge,
  cueCrown,
  freeSpace,
  safeSlot,
  clearRects,
} from "./safeDepth";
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
  occlude = false,
) {
  const layer = root.parentElement!;
  const effect = layer.style.transform;
  const crop = layer.style.clipPath;
  const active = !!(effect || crop);
  const matrix = effect
    ? new DOMMatrix(getComputedStyle(layer).transform)
    : new DOMMatrix();
  // Measure in source space, then exclude points cropped by the camera,
  // letterbox, or frame. Rotation changes both axes of a DOM bounding box.
  if (effect) layer.style.transform = "none";
  try {
    return fit();
  } finally {
    if (effect) layer.style.transform = effect;
  }
  function fit() {
    const stage = root.getBoundingClientRect();
    const zoom = stage.width / width;
    if (!zoom) return;
    function available(start: number, end: number) {
      const boxes = occlude
        ? [{ x: 0, y: 0, w: 1, h: 1 }]
        : freeSpace(images, start, end, rx, ry);
      if (!active) return boxes;
      const inset = crop.match(/^inset\(([\d.]+)%\s+([\d.]+)/);
      const circle = crop.match(/^circle\(([\d.]+)%/);
      const sy = Number(inset?.[1] ?? 0) / 100,
        sx = Number(inset?.[2] ?? 0) / 100;
      const cols = 72,
        rows = 128,
        grid = new Uint8Array(cols * rows).fill(1);
      for (const b of boxes) {
        for (
          let y = Math.round(b.y * rows);
          y < Math.round((b.y + b.h) * rows);
          y++
        )
          grid.fill(
            0,
            y * cols + Math.round(b.x * cols),
            y * cols + Math.round((b.x + b.w) * cols),
          );
      }
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          if (grid[j * cols + i]) continue;
          const u = (i + 0.5) / cols,
            v = (j + 0.5) / rows;
          const x = (u - 0.5) * width,
            y = (v - 0.5) * height;
          if (
            u < sx ||
            u > 1 - sx ||
            v < sy ||
            v > 1 - sy ||
            Math.abs(matrix.a * x + matrix.c * y + matrix.e) > width / 2 ||
            Math.abs(matrix.b * x + matrix.d * y + matrix.f) > height / 2 ||
            (circle &&
              Math.hypot(x, y + 0.1 * height) >
                (Number(circle[1]) * 0.01 * Math.hypot(width, height)) /
                  Math.SQRT2)
          )
            grid[j * cols + i] = 1;
        }
      return clearRects(grid);
    }
    const boxes = available(from, to);
    const crown =
      occlude && preference !== -1
        ? cueCrown(images, from, to, rx, ry)
        : undefined;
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
            b.y >= bottom ||
            b.y + b.h <= top ||
            b.x >= right ||
            b.x + b.w <= left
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
    let headline: { x: number; y: number; h: number; w: number } | undefined;
    // Fit a lead and its headline as a single rectangle. Independent searches
    // can push the lead under the title or across the speaker's face.
    const leadNode = items.find((n) => n.hasAttribute("data-depth-lead"));
    const leadInner = leadNode?.firstElementChild as HTMLElement | undefined;
    let reserved: typeof headline;
    for (const node of items) {
      const overlay = node.hasAttribute("data-track-title");
      const explicitTitle = node.hasAttribute("data-user-title");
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
        (width * Number(node.dataset.depthSpan ?? 0.88)) /
          Math.max(1, inner.offsetWidth),
        (height * 0.26) / Math.max(1, inner.offsetHeight),
      );
      const vertical =
        node.dataset.layer === "moonshot-spatial-orbit" &&
        node.hasAttribute("data-depth-title");
      const wantedWidth = Math.max(
        0.025,
        ((vertical ? inner.offsetHeight : inner.offsetWidth) * k) / width,
      );
      const wantedHeight = Math.max(
        0.02,
        ((vertical ? inner.offsetWidth : inner.offsetHeight) * k) / height,
      );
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
      // Only the bottom row of a stack crosses the silhouette. Never chase
      // a moving forehead or convert a user-positioned overlay into a title.
      const intersect =
        crown &&
        !lead &&
        !explicitTitle &&
        (anchored || !node.hasAttribute("data-depth-lead"))
          ? crown
          : undefined;
      const rowHeight =
        wantedHeight /
        (overlay || vertical ? 1 : Math.max(1, inner.childElementCount));
      const overlap = (preference ?? 46) / 100;
      const side =
        vertical && intersect ? Number(node.dataset.depthY ?? 0.5) : undefined;
      const aim =
        side ??
        (intersect
          ? intersect.y - wantedHeight / 2 + rowHeight * overlap
          : explicitTitle
            ? anchorY / height
            : lead
              ? Math.max(0, lead.y - lead.h / 2 - wantedHeight / 2 - 0.013)
              : anchored
                ? Number(node.dataset.depthY ?? 0.235) +
                  ((preference ?? 50) - 50) * 0.001
                : anchorY / height);
      const align = inner.style.textAlign;
      const authoredX = explicitTitle
        ? anchorX / width
        : lead
          ? lead.x + (align === "left" ? (wantedWidth - lead.w) / 2 : 0)
          : align === "left"
            ? 0.05 + wantedWidth / 2
            : align === "right"
              ? 0.95 - wantedWidth / 2
              : 0.5;
      const reach = wantedWidth * 0.24;
      const edge =
        side !== undefined
          ? cueLeftEdge(images, from, to, rx, ry, side)
          : undefined;
      const targetX =
        edge !== undefined
          ? edge + (overlap - 0.5) * wantedWidth
          : intersect
            ? Math.max(
                intersect.x - reach,
                Math.min(intersect.x + reach, authoredX),
              )
            : authoredX;
      const paired =
        leadInner &&
        node.hasAttribute("data-depth-title") &&
        node.dataset.depthY !== undefined;
      const leadH = paired
        ? Math.min(0.105, leadInner.offsetHeight / height)
        : 0;
      const leadW = paired ? Math.min(0.9, leadInner.offsetWidth / width) : 0;
      const gap = paired ? 0.006 : 0;
      const fullHeight = wantedHeight + leadH + gap;
      const fullWidth = Math.max(wantedWidth, leadW);
      const pick = (space: typeof boxes) =>
        safeSlot(
          remaining(space),
          fullWidth,
          fullHeight,
          aim - (leadH + gap) / 2,
          targetX,
          explicitTitle || vertical,
          node.dataset.depthY !== undefined,
        );
      let slot = lead && reserved ? reserved : pick(boxes);
      // A cut or a crossing person may leave no common space for the entire
      // phrase. In that case fit against the actual frame, never remove the mask.
      if (!(lead && reserved) && (!slot || slot.w < fullWidth * 0.32)) {
        const now = pick(available(frame, frame));
        if (now && (!slot || now.w > slot.w)) slot = now;
      }
      if (!slot) continue;
      // When the top of a stack hits the frame boundary, merely shifting
      // down can bury the entire bottom row. Shrink about its fixed top edge.
      if (intersect && !vertical) {
        const top = slot.y - slot.h / 2;
        const above = fullHeight - rowHeight * overlap;
        const room = intersect.y - top;
        if (
          room > 0 &&
          above > 0 &&
          room + 0.001 < (above * slot.h) / fullHeight
        ) {
          const k = Math.max(0.5, room / above);
          if (k < slot.h / fullHeight) {
            slot = {
              ...slot,
              w: fullWidth * k,
              h: fullHeight * k,
              y: top + (fullHeight * k) / 2,
            };
            node.dataset.headroomFit = String(k);
            cleanups.push(() => {
              delete node.dataset.headroomFit;
            });
          }
        }
      }
      if (paired) {
        const factor = slot.h / fullHeight;
        const left = slot.x - slot.w / 2,
          top = slot.y - slot.h / 2;
        const boxFor = (w: number, h: number, y: number, align: string) => ({
          x: align === "left" ? left + (w * factor) / 2 : slot!.x,
          y: top + (y + h / 2) * factor,
          w: w * factor,
          h: h * factor,
        });
        reserved = boxFor(leadW, leadH, 0, leadInner.style.textAlign);
        slot = boxFor(wantedWidth, wantedHeight, leadH + gap, align);
      }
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
    // Auto-placement above defines the unedited pose. A per-word drag must
    // survive that pass even on a one-word headline. Do not include the edit
    // when measuring the resting pose, or centering cancels it on every tick.
    const edits = [
      ...root.querySelectorAll<HTMLElement>("[data-depth-adjust]"),
    ];
    if (edits.length) {
      const words = [
        ...root.querySelectorAll<HTMLElement>("[data-word],[data-track-title]"),
      ];
      const bounds = (el: HTMLElement) => {
        const rects = [
          el,
          ...el.querySelectorAll("[data-animated-letter]"),
        ].map((v) => v.getBoundingClientRect());
        const left =
          (Math.min(...rects.map((r) => r.left)) - stage.left) / stage.width;
        const right =
          (Math.max(...rects.map((r) => r.right)) - stage.left) / stage.width;
        const top =
          (Math.min(...rects.map((r) => r.top)) - stage.top) / stage.height;
        const bottom =
          (Math.max(...rects.map((r) => r.bottom)) - stage.top) / stage.height;
        return {
          left,
          right,
          top,
          bottom,
          x: (left + right) / 2,
          y: (top + bottom) / 2,
          w: right - left,
          h: bottom - top,
        };
      };
      for (const el of edits) {
        const [x, y, k] = JSON.parse(el.dataset.depthAdjust!) as number[];
        if (!x && !y && k === 1) continue;
        const base = bounds(el);
        if (!base.w || !base.h) continue;
        occupied.length = 0;
        for (const other of words)
          if (other !== el) occupied.push(bounds(other));
        const goalX = base.x + x / width,
          goalY = base.y + y / height;
        const choose = (space: typeof boxes) =>
          safeSlot(
            remaining(space),
            base.w * k,
            base.h * k,
            goalY,
            goalX,
            true,
          );
        let slot = choose(boxes);
        if (!slot || slot.w < base.w * Math.min(k, 1) * 0.85) {
          const now = choose(available(frame, frame));
          if (now && (!slot || now.w > slot.w)) slot = now;
        }
        if (!slot) continue;
        const scale = slot.w / base.w;
        const shift = (dx: number, dy: number) => {
          el.style.setProperty(
            "--depth-adjust",
            "translate(" + dx + "px," + dy + "px) scale(" + scale + ")",
          );
        };
        // Resolve screen-space motion through nested scale, tilt and animated
        // row transforms. CSS translations are in the word's local axes.
        shift(0, 0);
        const origin = bounds(el);
        shift(100, 0);
        const ax = bounds(el);
        shift(0, 100);
        const ay = bounds(el);
        const a = ax.x - origin.x,
          b = ax.y - origin.y,
          c = ay.x - origin.x,
          d = ay.y - origin.y,
          det = a * d - b * c;
        if (Math.abs(det) < 1e-12) {
          el.style.removeProperty("--depth-adjust");
          continue;
        }
        const dx = slot.x - origin.x,
          dy = slot.y - origin.y;
        shift((100 * (dx * d - dy * c)) / det, (100 * (dy * a - dx * b)) / det);
        el.dataset.appliedPose = JSON.stringify([
          (slot.x - base.x) * width,
          (slot.y - base.y) * height,
          scale,
        ]);
        if (
          Math.abs(scale - k) > 0.012 ||
          Math.abs(goalX - slot.x) * width > 2 ||
          Math.abs(goalY - slot.y) * height > 2
        )
          el.dataset.depthLimited = "true";
        cleanups.push(() => {
          el.style.removeProperty("--depth-adjust");
          delete el.dataset.appliedPose;
          delete el.dataset.depthLimited;
        });
      }
    }
    root.dataset.protected = String(frame);
    return () => {
      for (const reset of cleanups) reset();
      delete root.dataset.protected;
    };
  }
}
