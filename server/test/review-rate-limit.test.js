import { describe, it, expect, vi } from "vitest";

// The review limiter is exercised with a deliberately tiny limit. The
// environment variable is set before any module import so the limiter is
// created with the small value.
vi.hoisted(() => {
  process.env.RATE_LIMIT_REVIEW_PER_MINUTE = "3";
});

import { setupTestDb, client } from "./helpers.js";

setupTestDb();

describe("review link rate limiting", () => {
  it("blocks a flood of review requests and reports RATE_LIMITED", async () => {
    const agent = client();
    const statuses = [];
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const response = await agent.get("/api/review/not-a-real-token");
      statuses.push(response.status);
    }
    expect(statuses).toContain(429);
    const blocked = await agent.get("/api/review/not-a-real-token");
    expect(blocked.status).toBe(429);
    expect(blocked.body.error.code).toBe("RATE_LIMITED");
  });
});
