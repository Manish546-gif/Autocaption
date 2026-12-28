import { r2Status, stageR2 } from "./r2";
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, rm, stat, copyFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { join, dirname } from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { local, ensure, setting } from "../db";
export const maxBytes = () => setting("MAX_UPLOAD_MB", 250) * 1024 * 1024;
export const maxSeconds = () => setting("MAX_DURATION_SECONDS", 600);
export function publicVideoOrigin() {
  try {
    const u = new URL(process.env.VEED_PUBLIC_ORIGIN || "");
    if (
      u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      !["localhost", "127.0.0.1", "[::1]"].includes(u.hostname)
    )
      return u.origin;
  } catch {}
}
export function canShareVideo() {
  if (r2Status() !== "absent") return r2Status() === "configured";
  return !!process.env.S3_BUCKET || !!(local() && publicVideoOrigin());
}
export const veedPath = (token: string) => path("veed/" + token);
export async function shareVideo(input: string) {
  if (r2Status() !== "absent") return stageR2(input);
  const token = randomUUID();
  if (local() && publicVideoOrigin()) {
    const file = veedPath(token);
    await mkdir(dirname(file), { recursive: true });
    await copyFile(input, file);
    return {
      url: publicVideoOrigin() + "/api/veed-input/" + token + ".mp4",
      release: () => rm(file, { force: true }),
    };
  }
  ensure(
    process.env.S3_BUCKET,
    503,
    "VEED requires private object storage or an HTTPS origin.",
  );
  const target = params("private/veed/" + token + ".mp4");
  const url = await getSignedUrl(client(true), new GetObjectCommand(target), {
    expiresIn: 3600,
  });
  ensure(url.startsWith("https://"), 503, "VEED requires HTTPS media links");
  await client().send(
    new PutObjectCommand({
      ...target,
      ContentType: "video/mp4",
      ContentLength: (await stat(input)).size,
      Body: createReadStream(input),
    }),
  );
  return {
    url,
    release: async () => {
      await client().send(new DeleteObjectCommand(target));
    },
  };
}
function client(external = false) {
  const endpoint =
    (external && process.env.S3_PUBLIC_ENDPOINT) || process.env.S3_ENDPOINT;
  return new S3Client({
    region: process.env.S3_REGION || "auto",
    endpoint: endpoint || undefined,
    forcePathStyle: !!endpoint && process.env.S3_URL_STYLE !== "virtual",
    requestChecksumCalculation: "WHEN_REQUIRED",
  });
}
function params(key: string) {
  return { Bucket: process.env.S3_BUCKET!, Key: key };
}
function path(key: string) {
  ensure(/^[a-z0-9/-]+$/.test(key), 400, "Invalid object key");
  return join(process.env.MEDIA_ROOT!, key);
}
export const stage = (id: string) => "stage/" + id;
export async function putURL(id: string, type: string, bytes: number) {
  if (local() || process.env.PROXY_UPLOADS === "1") return "/api/upload/" + id;
  return getSignedUrl(
    client(true),
    new PutObjectCommand({
      ...params(stage(id)),
      ContentType: type,
      ContentLength: bytes,
    }),
    {
      expiresIn: 900,
      signableHeaders: new Set(["content-type", "content-length"]),
    },
  );
}
export async function readURL(key: string, name?: string) {
  return getSignedUrl(
    client(true),
    new GetObjectCommand({
      ...params(key),
      ResponseContentDisposition: name
        ? `attachment; filename="${name}"`
        : "attachment",
    }),
    { expiresIn: 120 },
  );
}
export async function bounded(
  input: Readable,
  destination: string,
  size: number,
) {
  let total = 0;
  await pipeline(
    input,
    new Transform({
      transform(chunk, _, done) {
        total += chunk.length;
        done(total > size ? new Error("Upload too large") : null, chunk);
      },
    }),
    createWriteStream(destination, { flags: "wx" }),
  );
  ensure(total === size, 422, "Incomplete upload");
}
export async function receiveUpload(
  id: string,
  input: Readable,
  size: number,
  type: string,
) {
  if (!local()) {
    ensure(process.env.PROXY_UPLOADS === "1", 404, "Unavailable");
    await client().send(
      new PutObjectCommand({
        ...params(stage(id)),
        Body: input,
        ContentLength: size,
        ContentType: type,
      }),
    );
    return;
  }
  const dest = path(stage(id));
  await mkdir(dirname(dest), { recursive: true });
  await bounded(input, dest, size);
}
export async function download(
  key: string,
  range?: { start: number; end: number },
) {
  if (local()) return createReadStream(path(key), range);
  const response = await client().send(
    new GetObjectCommand({
      ...params(key),
      Range: range ? "bytes=" + range.start + "-" + range.end : undefined,
    }),
  );
  return response.Body as Readable;
}
export async function save(key: string, file: string, type: string) {
  if (local()) {
    await mkdir(dirname(path(key)), { recursive: true });
    return copyFile(file, path(key));
  }
  await client().send(
    new PutObjectCommand({
      ...params(key),
      ContentType: type,
      ContentLength: (await stat(file)).size,
      Body: createReadStream(file),
    }),
  );
}
export async function remove(key: string) {
  if (local()) return rm(path(key), { force: true });
  await client().send(new DeleteObjectCommand(params(key)));
}
