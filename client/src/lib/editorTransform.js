function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function rounded(value) {
  return Math.round(value * 100) / 100;
}

export function calculateCaptionTransform(gesture, point) {
  if (!gesture || !point || gesture.width <= 0 || gesture.height <= 0) return null;

  if (gesture.mode === "move") {
    return {
      positionX: clamp(rounded(gesture.positionX + ((point.x - gesture.startX) / gesture.width) * 100), -40, 40),
      positionY: clamp(rounded(gesture.positionY + ((point.y - gesture.startY) / gesture.height) * 100), -40, 40),
    };
  }

  if (gesture.mode === "resize") {
    const distance = Math.hypot(point.x - gesture.centerX, point.y - gesture.centerY);
    const nextScale = gesture.scale * (distance / Math.max(gesture.startDistance, 1));
    return { scale: clamp(rounded(nextScale), 0.25, 2.5) };
  }

  if (gesture.mode === "rotate") {
    const startAngle = Math.atan2(gesture.startY - gesture.centerY, gesture.startX - gesture.centerX);
    const nextAngle = Math.atan2(point.y - gesture.centerY, point.x - gesture.centerX);
    let delta = ((nextAngle - startAngle) * 180) / Math.PI;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    return { rotation: clamp(rounded(gesture.rotation + delta), -180, 180) };
  }

  return null;
}

export function snapTimelineTime(timeMs, boundaries, thresholdMs = 120) {
  const time = Math.max(0, Number(timeMs) || 0);
  const nearest = boundaries.reduce((best, boundary) => (
    Math.abs(boundary - time) < Math.abs(best - time) ? boundary : best
  ), Number.POSITIVE_INFINITY);
  if (Number.isFinite(nearest) && Math.abs(nearest - time) <= thresholdMs) {
    return Math.max(0, Math.round(nearest));
  }
  return Math.max(0, Math.round(time / 100) * 100);
}
