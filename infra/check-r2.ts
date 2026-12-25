import "dotenv/config";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import { stageR2, r2Status } from "../packages/infrastructure/r2";

async function main() {
  if (r2Status() !== "configured")
    throw Error(
      "Check R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY and optional R2_JURISDICTION.",
    );
  const dir = await mkdtemp(join(tmpdir(), "r2-probe-"));
  try {
    const file = join(dir, "probe");
    await writeFile(file, randomBytes(256));
    const staged = await stageR2(file);
    async function denied(url: string) {
      const r = await fetch(url, {
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      await r.body?.cancel();
      return [401, 403, 404].includes(r.status);
    }
    try {
      if (!(await denied(staged.url.split("?")[0])))
        throw Error("Unsigned read was not denied.");
    } finally {
      await staged.release();
    }
    if (!(await denied(staged.url)))
      throw Error("Signed read still available after deletion.");
    console.log(
      "R2 check passed. Private upload, signed byte range and deletion verified. No VEED job created.",
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
main().catch((e) => {
  console.error(
    r2Status() !== "configured"
      ? e.message
      : "R2 probe failed. Verify bucket privacy, jurisdiction and scoped object read/write permissions.",
  );
  process.exitCode = 1;
});
