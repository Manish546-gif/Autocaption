import fsp from "node:fs/promises";
import path from "node:path";
import { ExportRecord } from "@subscript/shared/models";
import { tempDir } from "../config.js";
import { storage } from "../lib/storage.js";
import { completeJob } from "../lib/jobs.js";
import { getServeUrl } from "../renderer/render.js";

const MAX_TEMP_AGE_MS = 24 * 60 * 60 * 1000;

async function cleanTempFiles() {
  let removed = 0;
  let entries;
  try {
    entries = await fsp.readdir(tempDir, { withFileTypes: true });
  } catch {
    return 0;
  }
  const now = Date.now();
  for (const entry of entries) {
    const target = path.join(tempDir, entry.name);
    try {
      const stat = await fsp.stat(target);
      if (now - stat.mtimeMs < MAX_TEMP_AGE_MS) continue;
      await fsp.rm(target, { recursive: true, force: true });
      removed += 1;
    } catch {
      // best effort; a locked file is retried on the next pass
    }
  }
  return removed;
}

async function cleanBrokenExports() {
  const records = await ExportRecord.find({
    status: "ready",
    storageKey: { $ne: null },
    createdAt: { $lt: new Date(Date.now() - 2 * 24 * 3600 * 1000) },
  })
    .select("storageKey")
    .lean();
  let marked = 0;
  for (const record of records) {
    if (!(await storage.exists(record.storageKey))) {
      await ExportRecord.updateOne(
        { storageKey: record.storageKey, status: "ready" },
        { $set: { status: "failed", error: { code: "EXPORT_FILE_MISSING", message: "Rendered file is no longer in storage" } } }
      );
      marked += 1;
    }
  }
  return marked;
}

export async function runCleanupJob(job) {
  try {
    const [temp, broken] = await Promise.all([cleanTempFiles(), cleanBrokenExports()]);
    // Warm the Remotion bundle so the first paid export does not pay this cost.
    await getServeUrl().catch((error) => console.warn("[cleanup] bundle warm failed", error.message));
    await completeJob(job._id, { stage: "ready", progress: 100 });
    console.log(`[cleanup] temp=${temp} brokenExports=${broken}`);
    return { ok: true, temp, broken };
  } catch (error) {
    console.error("[cleanup] failed", error.message);
    return { ok: false, error: error.message };
  }
}
