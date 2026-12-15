import { Router } from "express";
import { verifyFileSignature } from "@subscript/shared/backend/config";
import { config } from "../config.js";
import { storage } from "../services/storage.js";
import { notFound } from "../errors.js";

const router = Router();

function parseRange(header, size) {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(String(header).trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  let start = rawStart === "" ? null : Number(rawStart);
  let end = rawEnd === "" ? null : Number(rawEnd);
  if (start === null && end === null) return null;
  if (start === null) {
    start = Math.max(0, size - end);
    end = size - 1;
  } else if (end === null || end >= size) {
    end = size - 1;
  }
  if (start > end || start >= size) return { invalid: true };
  return { start, end };
}

router.get(/^\/files\/(.+)$/, async (req, res, next) => {
  try {
    if (storage.provider !== "local") throw notFound("Files are served from object storage");
    const key = decodeURIComponent(req.params[0] || "");
    const { exp, sig } = req.query;
    if (!verifyFileSignature({ secret: config.sessionSecret, key, expiresAt: exp, signature: sig })) {
      return res.status(403).json({ error: { code: "FILE_SIGNATURE", message: "This file link is invalid or expired" } });
    }
    if (!(await storage.exists(key))) throw notFound("File not found", "FILE_NOT_FOUND");
    const stat = await storage.stat(key);
    const range = parseRange(req.get("range"), stat.sizeBytes);
    if (range?.invalid) {
      return res.status(416).set("Content-Range", `bytes */${stat.sizeBytes}`).end();
    }
    const mime = mimeFor(key);
    res.set({
      "Content-Type": mime,
      "Accept-Ranges": "bytes",
      "Cache-Control": "private, max-age=300",
      "Content-Disposition": req.query.download === "1" ? `attachment; filename="${filenameFor(key)}"` : "inline",
      "X-Content-Type-Options": "nosniff",
    });
    if (range) {
      res.status(206);
      res.set({
        "Content-Range": `bytes ${range.start}-${range.end}/${stat.sizeBytes}`,
        "Content-Length": String(range.end - range.start + 1),
      });
      return storage.createReadStream(key, range).pipe(res);
    }
    res.set("Content-Length", String(stat.sizeBytes));
    return storage.createReadStream(key).pipe(res);
  } catch (error) {
    next(error);
  }
});

function mimeFor(key) {
  if (key.endsWith(".mp4")) return "video/mp4";
  if (key.endsWith(".mov")) return "video/quicktime";
  if (key.endsWith(".webm")) return "video/webm";
  if (key.endsWith(".srt")) return "application/x-subrip; charset=utf-8";
  if (key.endsWith(".pdf")) return "application/pdf";
  if (key.endsWith(".png")) return "image/png";
  if (key.endsWith(".jpg") || key.endsWith(".jpeg")) return "image/jpeg";
  return "application/octet-stream";
}

function filenameFor(key) {
  const base = key.split("/").pop() || "download";
  return base.replace(/["\\\r\n]/g, "");
}

export default router;
