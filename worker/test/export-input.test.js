import { describe, expect, it } from "vitest";
import { localRenderUrl } from "../src/lib/export-input.js";

describe("local render video sources", () => {
  it("uses the private HTTP file route instead of a file URL", () => {
    const url = localRenderUrl(
      "/api/files/uploads%2Fworkspace%2Fsource.mp4?exp=1890000000&sig=signature",
      3001
    );

    expect(url).toBe("http://127.0.0.1:3001/api/files/uploads%2Fworkspace%2Fsource.mp4?exp=1890000000&sig=signature");
  });
});
