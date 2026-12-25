import {
  S3Client,
  DeleteObjectCommand,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createReadStream } from "node:fs";
import { open, stat } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { z } from "zod";

const config = z.object({
  R2_ACCOUNT_ID: z
    .string()
    .trim()
    .regex(/^[0-9a-f]{32}$/i),
  R2_BUCKET: z
    .string()
    .trim()
    .regex(/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/),
  R2_ACCESS_KEY_ID: z.string().trim().min(1),
  R2_SECRET_ACCESS_KEY: z.string().trim().min(1),
  R2_JURISDICTION: z.enum(["", "eu", "us", "fedramp"]).default(""),
});
export function r2Status() {
  const parsed = config.safeParse(process.env);
  if (parsed.success) return "configured" as const;
  return Object.keys(config.shape).some((k) => process.env[k]?.trim())
    ? ("incomplete" as const)
    : ("absent" as const);
}
function connection() {
  const parsed = config.safeParse(process.env);
  if (!parsed.success)
    throw Error(
      "Check R2 configuration: " +
        parsed.error.issues.map((i) => i.path[0]).join(", "),
    );
  const c = parsed.data,
    zone = c.R2_JURISDICTION ? "." + c.R2_JURISDICTION : "";
  return {
    Bucket: c.R2_BUCKET,
    client: new S3Client({
      endpoint:
        "https://" + c.R2_ACCOUNT_ID + zone + ".r2.cloudflarestorage.com",
      region: "auto",
      forcePathStyle: true,
      requestChecksumCalculation: "WHEN_REQUIRED",
      credentials: {
        accessKeyId: c.R2_ACCESS_KEY_ID,
        secretAccessKey: c.R2_SECRET_ACCESS_KEY,
      },
      maxAttempts: 3,
    }),
  };
}
export async function stageR2(input: string) {
  const { client, Bucket } = connection();
  const target = { Bucket, Key: "private/veed/" + randomUUID() + ".mp4" };
  const size = (await stat(input)).size;
  if (size < 16) throw Error("Empty media");
  const release = async () => {
    try {
      await client.send(new DeleteObjectCommand(target), {
        abortSignal: AbortSignal.timeout(30000),
      });
    } finally {
      client.destroy();
    }
  };
  try {
    await client.send(
      new PutObjectCommand({
        ...target,
        Body: createReadStream(input),
        ContentLength: size,
        ContentType: "video/mp4",
        CacheControl: "private, no-store",
      }),
      { abortSignal: AbortSignal.timeout(300000) },
    );
    const url = await getSignedUrl(client, new GetObjectCommand(target), {
      expiresIn: 3600,
    });
    // Validate the same signed URL VEED receives before submitting paid work.
    const response = await fetch(url, {
      headers: { Range: "bytes=0-15" },
      redirect: "error",
      signal: AbortSignal.timeout(20000),
    });
    if (
      response.status !== 206 ||
      response.headers.get("content-range") !== "bytes 0-15/" + size ||
      response.headers.get("content-length") !== "16"
    ) {
      await response.body?.cancel();
      throw Error("R2 signed range unavailable");
    }
    const expected = Buffer.alloc(16),
      handle = await open(input, "r");
    try {
      await handle.read(expected, 0, 16, 0);
    } finally {
      await handle.close();
    }
    if (!expected.equals(Buffer.from(await response.arrayBuffer())))
      throw Error("R2 media mismatch");
    return { url, release };
  } catch (e) {
    await release().catch(() =>
      console.warn(
        "R2 staging cleanup failed. Check the bucket lifecycle rule.",
      ),
    );
    throw e;
  }
}
