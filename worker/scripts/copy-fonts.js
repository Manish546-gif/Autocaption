/**
 * Copies the OFL caption fonts from @fontsource into worker/public/fonts so
 * Remotion can serve them as static files. Idempotent; safe to run on every
 * dev start.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fontFiles } from "../src/renderer/font-manifest.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const sourceRoot = path.resolve(root, "../node_modules/@fontsource");
const targetRoot = path.join(root, "public/fonts");

await fs.mkdir(targetRoot, { recursive: true });
let copied = 0;
let skipped = 0;
for (const file of fontFiles()) {
  const source = path.join(sourceRoot, file.pkg, "files", file.source);
  const target = path.join(targetRoot, file.target);
  try {
    await fs.access(source);
  } catch {
    console.warn(`[fonts] missing ${source}`);
    skipped += 1;
    continue;
  }
  try {
    await fs.access(target);
    skipped += 1;
    continue;
  } catch {
    await fs.copyFile(source, target);
    copied += 1;
  }
}
console.log(`[fonts] copied=${copied} skipped=${skipped} target=${path.relative(root, targetRoot)}`);
