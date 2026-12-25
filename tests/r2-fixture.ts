import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
export const r2FixtureEnv = {
  R2_ACCOUNT_ID: "a".repeat(32),
  R2_BUCKET: "studio-test",
  R2_ACCESS_KEY_ID: "test-only",
  R2_SECRET_ACCESS_KEY: "test-only-secret",
  R2_JURISDICTION: "eu",
};
export function fakeBucket(deny = false) {
  const origin =
    "https://" + r2FixtureEnv.R2_ACCOUNT_ID + ".eu.r2.cloudflarestorage.com";
  let key = "",
    data = Buffer.alloc(0),
    reads = 0,
    removed = false;
  const original = S3Client.prototype.send,
    network = globalThis.fetch;
  S3Client.prototype.send = (async (
    command: PutObjectCommand | DeleteObjectCommand,
  ) => {
    assert.equal(command.input.Bucket, r2FixtureEnv.R2_BUCKET);
    if (command instanceof PutObjectCommand) {
      assert.equal(command.input.ContentType, "video/mp4");
      key = "/studio-test/" + command.input.Key;
      assert.match(key, /^\/studio-test\/private\/veed\/[\da-f-]+\.mp4$/);
      const chunks: Buffer[] = [];
      for await (const part of command.input.Body as Readable)
        chunks.push(part);
      data = Buffer.concat(chunks);
      assert.equal(data.length, command.input.ContentLength);
    } else {
      assert.ok(command instanceof DeleteObjectCommand);
      assert.equal("/studio-test/" + command.input.Key, key);
      removed = true;
    }
    return {};
  }) as unknown as typeof original;
  globalThis.fetch = async (input, init) => {
    const u = new URL(input instanceof Request ? input.url : String(input));
    if (u.origin !== origin) return network(input, init);
    if (deny || !u.searchParams.get("X-Amz-Signature"))
      return new Response(null, { status: 403 });
    if (removed || u.pathname !== key)
      return new Response(null, { status: 404 });
    assert.equal(u.searchParams.get("X-Amz-Expires"), "3600");
    assert.equal(new Headers(init?.headers).get("range"), "bytes=0-15");
    reads++;
    return new Response(data.subarray(0, 16), {
      status: 206,
      headers: {
        "Content-Range": "bytes 0-15/" + data.length,
        "Content-Length": "16",
      },
    });
  };
  return {
    origin,
    reads: () => reads,
    removed: () => removed,
    bytes: () => data,
    close: () => {
      S3Client.prototype.send = original;
      globalThis.fetch = network;
    },
  };
}
