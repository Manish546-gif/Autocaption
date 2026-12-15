import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { config, WORKER_ROOT } from "../config.js";

const MIME_BY_EXT = Object.freeze({
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".mkv": "video/x-matroska",
});

/**
 * Remotion's asset proxy only accepts http(s) URLs. Local storage hands us a
 * filesystem path, so expose that single file on an ephemeral loopback port
 * for the duration of the render (with HTTP Range support for video seeking).
 */
function startLocalVideoServer(filePath) {
  return new Promise((resolve, reject) => {
    let stat;
    try {
      stat = fs.statSync(filePath);
    } catch {
      reject(new Error(`Source video not found on disk: ${filePath}`));
      return;
    }
    const contentType = MIME_BY_EXT[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    const server = http.createServer((req, res) => {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" });
        res.end();
        return;
      }
      const headers = { "Content-Type": contentType, "Accept-Ranges": "bytes" };
      const range = req.headers.range;
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        let start = match && match[1] ? Number(match[1]) : 0;
        let end = match && match[2] ? Number(match[2]) : stat.size - 1;
        if (!Number.isFinite(start) || start < 0 || start >= stat.size) {
          res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
          res.end();
          return;
        }
        if (!Number.isFinite(end) || end >= stat.size) end = stat.size - 1;
        res.writeHead(206, {
          ...headers,
          "Content-Range": `bytes ${start}-${end}/${stat.size}`,
          "Content-Length": end - start + 1,
        });
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        const stream = fs.createReadStream(filePath, { start, end });
        stream.on("error", () => res.destroy());
        stream.pipe(res);
      } else {
        res.writeHead(200, { ...headers, "Content-Length": stat.size });
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        const stream = fs.createReadStream(filePath);
        stream.on("error", () => res.destroy());
        stream.pipe(res);
      }
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({
        url: `http://127.0.0.1:${port}/source${path.extname(filePath).toLowerCase() || ".mp4"}`,
        close: () => new Promise((done) => server.close(() => done())),
      });
    });
  });
}

async function resolveRenderVideoSource(source) {
  if (!source) return { url: null, close: null };
  if (/^https?:\/\//i.test(source)) return { url: source, close: null };
  const local = await startLocalVideoServer(source);
  return { url: local.url, close: local.close };
}

const CRF_BY_QUALITY = Object.freeze({ draft: 30, standard: 20, high: 16 });

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
];

export function resolveBrowserExecutable() {
  if (config.remotionBrowserExecutable) {
    if (!fs.existsSync(config.remotionBrowserExecutable)) {
      throw new Error(`REMOTION_BROWSER_EXECUTABLE does not exist: ${config.remotionBrowserExecutable}`);
    }
    return config.remotionBrowserExecutable;
  }
  return CHROME_CANDIDATES.find((candidate) => fs.existsSync(candidate));
}

let serveUrlPromise = null;

export function getServeUrl() {
  if (!serveUrlPromise) {
    const entryPoint = path.join(WORKER_ROOT, "src", "renderer", "index.jsx");
    const publicDir = path.join(WORKER_ROOT, "public");
    serveUrlPromise = bundle({
      entryPoint,
      publicDir,
      onProgress: (progress) => {
        if (progress % 25 === 0) console.log(`[render] bundling ${progress}%`);
      },
    }).catch((error) => {
      serveUrlPromise = null;
      throw error;
    });
  }
  return serveUrlPromise;
}

export async function warmBundle() {
  return getServeUrl();
}

export async function renderCaptionVideo({ render, outputLocation, onProgress }) {
  const serveUrl = await getServeUrl();
  const overlay = render.format === "overlay";
  const browserExecutable = resolveBrowserExecutable();
  const localVideo = overlay
    ? { url: null, close: null }
    : await resolveRenderVideoSource(render.videoSource);
  const inputProps = {
    captions: render.captions,
    style: render.style,
    overlays: render.overlays || [],
    layoutRanges: render.layoutRanges || [],
    videoSrc: localVideo.url,
    overlayMode: overlay,
    durationMs: render.durationMs,
    resolution: render.resolution,
    fps: render.fps || 30,
  };

  try {
    const composition = await selectComposition({
      serveUrl,
      id: "CaptionVideo",
      inputProps,
      browserExecutable,
    });

    await renderMedia({
      composition,
      serveUrl,
      inputProps,
      outputLocation,
      overwrite: true,
      browserExecutable,
      concurrency: config.remotionConcurrency,
      codec: overlay ? "prores" : "h264",
      imageFormat: overlay ? "png" : "jpeg",
      pixelFormat: overlay ? "yuva444p10le" : "yuv420p",
      ...(overlay
        ? { proResProfile: "4444" }
        : { crf: CRF_BY_QUALITY[render.quality] || CRF_BY_QUALITY.standard, audioCodec: "aac", audioBitrate: "192k" }),
      muted: false,
      enforceAudioTrack: !overlay,
      onProgress: ({ progress }) => {
        if (onProgress) onProgress(Math.max(0, Math.min(1, progress)));
      },
    });

    return { outputLocation, composition };
  } finally {
    if (localVideo.close) await localVideo.close();
  }
}
