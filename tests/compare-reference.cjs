const ff = require("@ffmpeg-installer/ffmpeg").path,
  run = (...args) =>
    require("child_process").execFileSync(ff, ["-v", "error", ...args], {
      maxBuffer: 128e6,
    }),
  ref = process.env.WHITESTAIR_VIDEO;
const frames = (s, d, fps, w = 136, h = 242, x = 407, y = 84) =>
  run(
    "-ss",
    String(s),
    "-t",
    String(d),
    "-i",
    ref,
    "-vf",
    "fps=" + fps + ",format=rgb24,crop=" + [w, h, x, y].join(":"),
    "-pix_fmt",
    "rgb24",
    "-f",
    "rawvideo",
    "pipe:1",
  );
const fs = require("fs"),
  sharp = require("sharp"),
  path = require("path"),
  { bundle } = require("@remotion/bundler"),
  { renderMedia, selectComposition } = require("@remotion/renderer");
(async () => {
  if (!ref || !fs.existsSync(ref))
    throw Error("Set WHITESTAIR_VIDEO to the supplied 556x360 tutorial MP4");
  fs.mkdirSync(".local", { recursive: true });
  const dir = fs.mkdtempSync(path.resolve(".local/comparison-"));
  try {
    const save = (buf, name) =>
      sharp(buf, { raw: { width: 136, height: 242, channels: 3 } })
        .png()
        .toFile(dir + "/" + name + ".png");
    for (let [n, s] of [99.9, 138, 615.7].entries()) {
      const data = frames(s, 2.1, 30),
        len = 136 * 242 * 3;
      for (let i = 0; i < 60; i++)
        await save(
          data.subarray(i * len, (i + 1) * len),
          "frame" + (n * 60 + i),
        );
      await save(
        frames([643.1, 643.1, 525][n], 0.1, 30).subarray(0, len),
        "base" + n,
      );
    }
    const opts = {
      serveUrl: await bundle({
        entryPoint: path.resolve("tests/compare-reference.tsx"),
        publicDir: dir,
      }),
      browserExecutable:
        "C:/Program Files/Google/Chrome/Application/chrome.exe",
    };
    const composition = await selectComposition({ ...opts, id: "Compare" });
    await renderMedia({
      ...opts,
      composition,
      concurrency: 3,
      codec: "h264",
      outputLocation: path.resolve(".local/compare.mp4"),
      crf: 15,
      licenseKey: null,
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
})();
