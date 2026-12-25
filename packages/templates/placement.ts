export const tracks: Record<
  string,
  { y: number; subtitle?: number; align?: "left" | "center"; overlap?: number }
> = {
  "moonshot-golden-hour": { y: 20, subtitle: 76, overlap: 45 },
  "moonshot-eclipse": { y: 21, subtitle: 78, overlap: 45 },
  "moonshot-spatial-red": { y: 20, overlap: 29 },
  "moonshot-agent-story": { y: 18, subtitle: 42, overlap: 34 },
  "moonshot-karaoke": { y: 76 },
  "moonshot-blue-muse": { y: 81 },
  "captions-open-house": { y: 22, subtitle: 67, overlap: 21 },
  "captions-sequence": { y: 16, subtitle: 65, overlap: 22 },
  "captions-tour": { y: 21, overlap: 22 },
  "captions-bulletin": { y: 60 },
  "captions-strategist": { y: 80 },
  "captions-cozy": { y: 21 },
  "captions-vox-style": { y: 16 },
  "captions-aura": { y: 65, align: "left" },
  "captions-tiles": { y: 16, align: "left" },
  "captions-commentator": { y: 63 },
  "captions-chronicle": { y: 75, align: "left" },
};
