import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["test/**/*.test.js"],
    fileParallelism: false,
    testTimeout: 30000,
    hookTimeout: 120000,
    // Keep the "upload is still finalising" wait short so the regression test
    // for that path runs in seconds instead of minutes.
    env: { UPLOAD_FINALIZE_TIMEOUT_MS: "2000" },
  },
});
