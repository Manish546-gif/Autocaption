import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { signFileUrl } from "./config.js";

function assertSafeKey(key) {
  if (!key || typeof key !== "string") throw new Error("Storage key is required");
  const normalised = path.posix.normalize(key.replaceAll("\\", "/"));
  if (normalised.startsWith("..") || path.isAbsolute(normalised) || normalised.includes("\0")) {
    throw new Error(`Unsafe storage key: ${key}`);
  }
  return normalised;
}

export class LocalStorage {
  constructor(config) {
    this.provider = "local";
    this.root = path.join(config.dataDir, "private");
    this.secret = config.sessionSecret;
    this.publicSiteUrl = config.publicSiteUrl;
    fs.mkdirSync(this.root, { recursive: true });
  }

  absolute(key) {
    const safe = assertSafeKey(key);
    const resolved = path.resolve(this.root, safe);
    if (!resolved.startsWith(path.resolve(this.root))) throw new Error("Unsafe storage key");
    return resolved;
  }

  async saveFile(key, sourcePath) {
    const target = this.absolute(key);
    await fsp.mkdir(path.dirname(target), { recursive: true });
    try {
      await fsp.rename(sourcePath, target);
    } catch {
      await fsp.copyFile(sourcePath, target);
    }
    const stat = await fsp.stat(target);
    return { key: assertSafeKey(key), sizeBytes: stat.size };
  }

  async saveBuffer(key, buffer) {
    const target = this.absolute(key);
    await fsp.mkdir(path.dirname(target), { recursive: true });
    await fsp.writeFile(target, buffer);
    return { key: assertSafeKey(key), sizeBytes: buffer.length };
  }

  async stat(key) {
    const stat = await fsp.stat(this.absolute(key));
    return { sizeBytes: stat.size, modifiedAt: stat.mtime };
  }

  async exists(key) {
    try {
      await fsp.access(this.absolute(key));
      return true;
    } catch {
      return false;
    }
  }

  createReadStream(key, range) {
    return range
      ? fs.createReadStream(this.absolute(key), { start: range.start, end: range.end })
      : fs.createReadStream(this.absolute(key));
  }

  async remove(key) {
    await fsp.rm(this.absolute(key), { force: true });
  }

  async removePrefix(prefix) {
    const safe = assertSafeKey(prefix);
    await fsp.rm(path.join(this.root, safe), { recursive: true, force: true });
  }

  async signedUrl(key, ttlSeconds = 3600) {
    const safe = assertSafeKey(key);
    const expiresAt = Math.floor(Date.now() / 1000) + ttlSeconds;
    const signature = signFileUrl({ secret: this.secret, key: safe, expiresAt });
    return `/api/files/${encodeURIComponent(safe)}?exp=${expiresAt}&sig=${signature}`;
  }

  /** Worker-facing: a real filesystem path ffmpeg/Remotion can read directly. */
  async renderSource(key) {
    return this.absolute(key);
  }

  async uploadUrl() {
    return null;
  }
}

export class R2Storage {
  constructor(config) {
    this.provider = "r2";
    this.bucket = config.r2.bucket;
    this.client = null;
    this.config = config;
  }

  async sdk() {
    if (!this.client) {
      const [{ S3Client }, { getSignedUrl }] = await Promise.all([
        import("@aws-sdk/client-s3"),
        import("@aws-sdk/s3-request-presigner"),
      ]);
      this.s3 = await import("@aws-sdk/client-s3");
      this.getSignedUrl = getSignedUrl;
      this.client = new S3Client({
        region: "auto",
        endpoint: this.config.r2.endpoint,
        credentials: {
          accessKeyId: this.config.r2.accessKeyId,
          secretAccessKey: this.config.r2.secretAccessKey,
        },
      });
    }
    return this.client;
  }

  async saveFile(key, sourcePath) {
    const client = await this.sdk();
    const safe = assertSafeKey(key);
    const { PutObjectCommand } = this.s3;
    const body = await fsp.readFile(sourcePath);
    await client.send(
      new PutObjectCommand({ Bucket: this.bucket, Key: safe, Body: body, ContentType: guessMime(safe) })
    );
    return { key: safe, sizeBytes: body.length };
  }

  async saveBuffer(key, buffer) {
    const client = await this.sdk();
    const safe = assertSafeKey(key);
    const { PutObjectCommand } = this.s3;
    await client.send(new PutObjectCommand({ Bucket: this.bucket, Key: safe, Body: buffer }));
    return { key: safe, sizeBytes: buffer.length };
  }

  async stat(key) {
    const client = await this.sdk();
    const { HeadObjectCommand } = this.s3;
    const head = await client.send(new HeadObjectCommand({ Bucket: this.bucket, Key: assertSafeKey(key) }));
    return { sizeBytes: head.ContentLength || 0, modifiedAt: head.LastModified };
  }

  async exists(key) {
    try {
      await this.stat(key);
      return true;
    } catch {
      return false;
    }
  }

  async signedUrl(key, ttlSeconds = 3600) {
    const client = await this.sdk();
    const { GetObjectCommand } = this.s3;
    return this.getSignedUrl(
      client,
      new GetObjectCommand({ Bucket: this.bucket, Key: assertSafeKey(key) }),
      { expiresIn: ttlSeconds }
    );
  }

  async renderSource(key) {
    return this.signedUrl(key, 6 * 3600);
  }

  async remove(key) {
    const client = await this.sdk();
    const { DeleteObjectCommand } = this.s3;
    await client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: assertSafeKey(key) }));
  }

  async removePrefix() {
    // R2 lifecycle rules delete the prefix; no list/delete loop per request.
  }

  async uploadUrl() {
    return null;
  }
}

function guessMime(key) {
  if (key.endsWith(".mp4")) return "video/mp4";
  if (key.endsWith(".mov")) return "video/quicktime";
  if (key.endsWith(".webm")) return "video/webm";
  if (key.endsWith(".srt")) return "application/x-subrip";
  if (key.endsWith(".pdf")) return "application/pdf";
  if (key.endsWith(".png")) return "image/png";
  if (key.endsWith(".jpg") || key.endsWith(".jpeg")) return "image/jpeg";
  return "application/octet-stream";
}

export function createStorage(config) {
  if (config.storageProvider === "r2") return new R2Storage(config);
  if (config.storageProvider === "local") return new LocalStorage(config);
  throw new Error(`Unsupported STORAGE_PROVIDER: ${config.storageProvider}`);
}

export function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}
