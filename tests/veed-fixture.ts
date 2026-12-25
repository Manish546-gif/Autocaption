import assert from "node:assert/strict";
export const jobId = "123e4567-e89b-42d3-a456-426614174000";
export function fixtureVeed(webm: Buffer, check?: (url: URL) => Promise<void>) {
  let count = 0;
  const transport: typeof fetch = async (input, init) => {
    const url = new URL(String(input));
    if (url.origin === "https://api.veed.io") {
      assert.equal(
        new Headers(init?.headers).get("authorization"),
        "Bearer test-only",
      );
      if (
        url.pathname === "/v1/video-background-removal" &&
        init?.method === "POST"
      ) {
        count++;
        const data = JSON.parse(String(init.body));
        assert.deepEqual(data, {
          video_url: data.video_url,
          output_codec: "vp9",
          subject_is_person: true,
          refine_foreground_edges: true,
        });
        const source = new URL(data.video_url);
        if (!process.env.TEST_R2)
          assert.equal(source.origin, "https://video.example.test");
        await check?.(source);
        return webm.length
          ? Response.json(
              { data: { job_id: jobId, status: "PROCESSING" } },
              { status: 202 },
            )
          : new Response(null, { status: 503 });
      }
      if (
        url.pathname === "/v1/video-background-removal/" + jobId &&
        init?.method === "GET"
      )
        return Response.json({
          data: {
            job_id: jobId,
            status: "COMPLETED",
            result: {
              files: [{ url: "https://cdn-api.veed.io/example.webm" }],
            },
          },
        });
    }
    if (url.href === "https://cdn-api.veed.io/example.webm") {
      assert.ok(!new Headers(init?.headers).has("authorization"));
      return new Response(new Uint8Array(webm));
    }
    throw Error("Unexpected test request: " + url.pathname);
  };
  return { transport, calls: () => count };
}
