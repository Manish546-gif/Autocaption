import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  reporter: "list",
  use: {
    baseURL: "http://localhost:5173",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  // The dev stack (mongo 27018, api 3001, client 5173, worker) is started
  // externally with `npm run dev`; Playwright connects to the running client.
  timeout: 30000,
  expect: { timeout: 10000 },
});
