# Phase 10 · Direct VEED and free MODNet

Open **Depth** in a transcribed project. **MODNet · Free** runs locally by default. **VEED · Refined** calls the [VEED Standard API](https://api.veed.io/docs/guides/background-removal) directly with person targeting, edge refinement and VP9 transparency. [WhiteStair](https://whitestair.com/text-behind-person) describes per-frame cutouts without naming a provider. Its user interface informs the interaction design.

## Configuration

1. Set VEED_API_KEY in the ignored root .env for the server and worker. Use the [VEED dashboard](https://api.veed.io/docs/quickstart) to replace exposed keys. Never use a VITE_ variable.
2. VEED must be able to read an HTTPS video URL. Use a private S3 or R2 bucket with the storage settings in .env.example. If internal and external endpoints differ, configure S3_PUBLIC_ENDPOINT for signing. The worker uploads a silent copy to private/veed/ and generates a one-hour signed GET. Set a bucket expiration rule on that prefix to clean up abandoned files after a machine crash.
3. For local development without a bucket, VEED_PUBLIC_ORIGIN can point to a public HTTPS origin forwarding GET and HEAD requests under /api/veed-input/ to the API. Forward just this path. Each URL contains a random capability token, so suppress access logs for this path. The route supports byte ranges, expires after an hour and serves only the temporary silent MP4. The worker removes the copy after processing. With no reachable storage route, use MODNet.
4. Restart the API and worker or restart pnpm dev. Select **VEED · Refined** and **Create mask**. Switching providers turns off the comparison switch until a mask is ready and you turn on **Behind person** or send a word behind. Use only video you may share with VEED.

## Processing and cost

The worker strips audio and metadata, encodes a silent H.264 copy at 30 fps with a maximum long edge of 1280 pixels and submits it to /v1/video-background-removal. It requests one-hour result links and disables provider request-body logging. The application stores the job ID for recovery. It does not repeat a paid POST if its outcome is uncertain. The bearer token travels only to api.veed.io. The worker downloads the alpha file from an allowed VEED HTTPS host without authorization headers. FFmpeg decodes transparency with libvpx-vp9 and alphaextract. The shared preview and renderer use the same mask.

SEGMENT_COINS defaults to one app coin per newly computed VEED mask. MODNet and cached reuse cost zero. Owner, source digest and provider recipe determine reuse. A failed VEED job refunds the app coin and queues or reuses MODNet. Insufficient app funds also trigger fallback. A retry is explicit. VEED account credits are separate and a remote job may still incur a charge after a timeout.

## Tests

Run pnpm check, pnpm test and pnpm build. For the isolated Chrome exercise, set EDITOR_VIDEO and EDITOR_TRANSCRIPT, then TEST_VEED to a matching VP9 alpha WebM path. Run pnpm exec tsx tests/editor.ts. The exercise simulates provider HTTP responses and tests a ranged request and removal of the temporary media link. Use TEST_FALLBACK=1 instead to simulate a 503 and run real MODNet. Add TEST_EXPORT=1 to render. These tests override credentials.

A separate paid test sent the [public sample](https://static-assets.veed.io/api-examples/bg-v2v-input.mp4) to VEED directly. The worker resumed the completed job and retrieved the actual alpha file. The browser exercise used this result with the matching silent footage and a demonstration caption. No personal footage was submitted.
