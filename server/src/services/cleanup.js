import fs from "node:fs/promises";
import path from "node:path";
import { UploadSession, Video } from "@subscript/shared/models";
import { config } from "../config.js";
import { storage } from "./storage.js";

const TUS_DIR = path.join(config.dataDir, "tus");

export async function cleanupExpiredUploads() {
  const now = new Date();
  const expired = await UploadSession.find({
    status: { $in: ["pending", "uploading", "failed"] },
    expiresAt: { $lt: now },
  })
    .limit(100)
    .lean();
  for (const session of expired) {
    const filePath = path.join(TUS_DIR, String(session._id));
    await fs.rm(filePath, { force: true }).catch(() => null);
    await fs.rm(`${filePath}.json`, { force: true }).catch(() => null);
    await UploadSession.updateOne({ _id: session._id }, { $set: { status: "expired" } });
  }
  return expired.length;
}

export async function cleanupRetainedVideos() {
  const due = await Video.find({
    deletedAt: null,
    retentionDeleteAt: { $ne: null, $lt: new Date() },
    status: { $ne: "deleted" },
  })
    .limit(50)
    .lean();
  for (const video of due) {
    await storage.remove(video.storageKey).catch((error) => {
      console.error("[cleanup] storage delete failed", video.storageKey, error.message);
    });
    await Video.updateOne(
      { _id: video._id },
      { $set: { deletedAt: new Date(), status: "deleted" } }
    );
  }
  return due.length;
}

export function startCleanupLoop() {
  const run = async () => {
    try {
      const [uploads, videos] = await Promise.all([cleanupExpiredUploads(), cleanupRetainedVideos()]);
      if (uploads || videos) console.log(`[cleanup] expired uploads=${uploads} retained videos=${videos}`);
    } catch (error) {
      console.error("[cleanup] failed", error.message);
    }
  };
  run();
  const timer = setInterval(run, 60 * 60 * 1000);
  timer.unref();
  return timer;
}
