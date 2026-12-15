import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { loadConfig } from "@subscript/shared/backend/config";

const here = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(here, "../..");
export const WORKER_ROOT = path.resolve(here, "..");

dotenv.config({ path: path.join(REPO_ROOT, ".env") });

export const config = loadConfig(process.env, { rootDir: REPO_ROOT });
export const tempDir = path.join(config.dataDir, "tmp");
export const bundleDir = path.join(config.dataDir, "remotion-bundle");
