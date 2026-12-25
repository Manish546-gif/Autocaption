import { test, expect, vi, afterEach } from "vitest";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { veed } from "../apps/workers/src/veed";
import { fixtureVeed, jobId } from "./veed-fixture";
afterEach(() => vi.unstubAllEnvs());
function hooks() {
  return {
    requestId: jobId,
    beforeSubmit: vi.fn(),
    remember: vi.fn(),
    signal: new AbortController().signal,
    stage: vi.fn(),
  };
}
test("VEED resumes an existing request without a second paid submission", async () => {
  vi.stubEnv("VEED_API_KEY", "test-only");
  const folder = await mkdtemp(join(tmpdir(), "veed-check-"));
  try {
    const h = hooks(),
      fixture = fixtureVeed(Buffer.from("recorded response"));
    const path = await veed("", folder, h, fixture.transport);
    expect(await readFile(path, "utf8")).toBe("recorded response");
    expect(fixture.calls()).toBe(0);
    expect(h.beforeSubmit).not.toHaveBeenCalled();
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});
test("VEED refuses third-party output URLs and never forwards credentials to them", async () => {
  vi.stubEnv("VEED_API_KEY", "test-only");
  let requests = 0;
  await expect(
    veed("", "", hooks(), async (url) => {
      requests++;
      return Response.json({
        data: {
          job_id: jobId,
          status: "COMPLETED",
          result: {
            files: [{ url: "https://cdn-api.veed.io.example.org/other" }],
          },
        },
      });
    }),
  ).rejects.toThrow("Unexpected result origin");
  expect(requests).toBe(1);
});
test("a missing credential blocks network calls", async () => {
  vi.stubEnv("VEED_API_KEY", "");
  const transport = vi.fn();
  await expect(veed("", "", hooks(), transport)).rejects.toThrow(
    "Missing VEED credentials",
  );
  expect(transport).not.toHaveBeenCalled();
});
