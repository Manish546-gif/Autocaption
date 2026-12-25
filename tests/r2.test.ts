import { test, expect, vi, afterEach } from "vitest";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { r2FixtureEnv, fakeBucket } from "./r2-fixture";
import { canShareVideo, shareVideo } from "../packages/infrastructure/storage";
import { r2Status } from "../packages/infrastructure/r2";
afterEach(() => {
  vi.unstubAllEnvs();
});
test("incomplete R2 fails closed even with generic S3 configured", () => {
  vi.stubEnv("R2_ACCOUNT_ID", "malformed");
  vi.stubEnv("S3_BUCKET", "other");
  expect(r2Status()).toBe("incomplete");
  expect(canShareVideo()).toBe(false);
});
test.each([true, false])(
  "private R2 staging and cleanup with denied range = %s",
  async (denied) => {
    for (const [k, v] of Object.entries(r2FixtureEnv)) vi.stubEnv(k, v);
    const bucket = fakeBucket(denied);
    const folder = await mkdtemp(join(tmpdir(), "r2-test-"));
    try {
      const input = join(folder, "media");
      await writeFile(input, Buffer.alloc(4096, 8));
      if (denied)
        await expect(shareVideo(input)).rejects.toThrow(
          "R2 signed range unavailable",
        );
      else {
        const ticket = await shareVideo(input);
        expect(new URL(ticket.url).origin).toBe(bucket.origin);
        expect(bucket.reads()).toBe(1);
        expect(ticket.url).not.toContain(r2FixtureEnv.R2_SECRET_ACCESS_KEY);
        await ticket.release();
      }
      expect(bucket.removed()).toBe(true);
    } finally {
      bucket.close();
      await rm(folder, { recursive: true, force: true });
    }
  },
);
