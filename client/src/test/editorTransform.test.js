import { describe, expect, it } from "vitest";
import { calculateCaptionTransform, snapTimelineTime } from "../lib/editorTransform.js";

describe("caption preview transforms", () => {
  it("converts drag distance to bounded percentage offsets", () => {
    const gesture = {
      mode: "move",
      startX: 100,
      startY: 100,
      width: 200,
      height: 400,
      positionX: 0,
      positionY: 0,
    };

    expect(calculateCaptionTransform(gesture, { x: 120, y: 180 })).toEqual({
      positionX: 10,
      positionY: 20,
    });
    expect(calculateCaptionTransform(gesture, { x: 500, y: 800 })).toEqual({
      positionX: 40,
      positionY: 40,
    });
  });

  it("resizes and rotates from their pointer gestures without exceeding style limits", () => {
    const resize = {
      mode: "resize",
      centerX: 100,
      centerY: 100,
      startX: 200,
      startY: 100,
      startDistance: 100,
      scale: 1,
      width: 200,
      height: 100,
    };
    const rotate = {
      mode: "rotate",
      centerX: 100,
      centerY: 100,
      startX: 200,
      startY: 100,
      rotation: 15,
      width: 200,
      height: 100,
    };

    expect(calculateCaptionTransform(resize, { x: 300, y: 100 })).toEqual({ scale: 2 });
    expect(calculateCaptionTransform(rotate, { x: 100, y: 200 })).toEqual({ rotation: 105 });
    expect(calculateCaptionTransform({ ...resize, scale: 2.4 }, { x: 400, y: 100 })).toEqual({ scale: 2.5 });
  });

  it("snaps clip timing to nearby caption edges, otherwise to 100ms steps", () => {
    expect(snapTimelineTime(960, [0, 1000])).toBe(1000);
    expect(snapTimelineTime(1121, [0, 1000])).toBe(1100);
    expect(snapTimelineTime(-4, [])).toBe(0);
  });
});
