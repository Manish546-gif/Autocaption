# Auto Caption Studio · Phase 11

MERN workspace with a React and TypeScript frontend, Node.js and Express API, and MongoDB transactions. [Cloudflare R2 setup](docs/phase-11.md) covers private video links and the pnpm check:r2 probe. [Depth providers](docs/phase-10.md) include the direct VEED API and free local MODNet. Set VEED_API_KEY and configure private S3/R2 or an HTTPS media origin for VEED. [Auto Mix](docs/phase-9.md) adds eight one-click Style Packs, bringing the gallery to 21 templates. [Depth](docs/phase-8.md) adds person segmentation, depth captions and a shared preview/export mask to the [multi-track caption timeline](docs/phase-7.md) with waveform, thumbnails, overlays and keyframes. See [implementation decisions](docs/decisions.md).

## Run on this machine

Use Node 24 and pnpm 9.15.1. From the repository root run

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local studio](http://127.0.0.1:3000). Create an account with a test email and a unique password of at least ten characters. Local development builds React once, starts a single-node MongoDB replica set on loopback port 27431, serves Express on port 3000 and forks a separate worker for inspection, transcription and rendering. Restart after changes. MongoDB may download a binary on first use. Local files and database state persist in the ignored .local directory. Do not expose the local database or use this mode on a shared host. Local mode skips malware scanning unless VIRUS_SCAN_PATH is set.

To try administration, sign in once, then run in a second terminal with your actual local test account

```powershell
pnpm admin local your-email@example.com
```

Refresh to see Admin. Find the user by email, enter a positive coin amount and a reason, then confirm. Server mode uses `pnpm admin server ACCOUNT_UUID` with MONGO_URI set. Verify identity independently before assigning a role. No default administrator or shared password exists.

## Transcribe a video

1. Wait for the project to show Ready. Select **Transcribe**. The studio shows the provider, language selector and cost before starting.
2. Choose automatic detection or select a language explicitly. Press **Start transcription**. The worker extracts the first audio stream. You can close the dialog during processing and reopen it from the project card.
3. Choose **Text** to read or copy the transcript, or **Word timing** for millisecond start and end values. Confidence is shown only when the provider returns it. An asterisk marks boundaries inferred when a provider collapses multiple words to one instant.
4. A new run creates a separate transcript. A failed attempt leaves the previous result available. Use Open editor to change captions without rewriting the source transcript.

With no environment override, TRANSCRIPTION_PROVIDER defaults to local, using multilingual [Whisper Tiny](https://huggingface.co/Xenova/whisper-tiny) via [Transformers.js](https://huggingface.co/docs/transformers.js/api/pipelines). The first run needs internet access to cache roughly 42 MB of model files. WHISPER_CACHE overrides the cache path. The worker runs recognition on the CPU without sending your recording to a third party. Language identification uses the first 30 seconds. Supply a language manually for long introductions. Model accuracy varies, especially for mixed languages, continuous speech, background music and proper nouns.

For [AssemblyAI](https://www.assemblyai.com/docs/api-reference/transcripts/submit), set TRANSCRIPTION_PROVIDER=assemblyai, ASSEMBLYAI_API_KEY and an explicit CAPTION_BILLING in the root .env. The worker uploads a mono WAV, submits one transcription and records the external ID so polling can resume. Starting a transcription sends audio to AssemblyAI and may incur provider charges. Keep keys out of browser environment variables. Restart after changing settings.

For the optional [Deepgram pre-recorded API](https://developers.deepgram.com/reference/speech-to-text/listen-pre-recorded), set TRANSCRIPTION_PROVIDER=deepgram, DEEPGRAM_API_KEY and an explicit CAPTION_BILLING. Restart both API and worker. This sends raw mono audio to Deepgram, never the video. Hosted calls can incur provider fees even when the studio charges zero coins. No automatic fallback sends data to a different provider.

CAPTION_BILLING accepts free, video or minute. The latter two require a positive integer CAPTION_COINS per video or per started minute. Rate changes require a restart. The server rechecks cost and provider on submission and saves the quote with the job. Charges apply at claim, with one refund on terminal failure. Ambiguous hosted timeouts require a deliberate retry to avoid a duplicate external charge.

## Style your captions

Open the editor and try Ember Stack or Sky Stack. Click a word on the player or transcript to open Edit. Select Word, Line or Phrase, use Shift for a range, or use Multi-select for individual words. Drag selected text or its lower-right handle. The Pose panel exposes precise transforms. Highlight chips toggle emphasis. Use Line and Same line in every phrase to repeat styling. Transitions previews entry, exit and loop treatments. Motion exposes timing, easing and intensity. The Style tab edits the global template.

Under Edit → My Style, save the selected pattern or export it as JSON. Applying a pack replaces the global template and repeats its style sequence over the selection. Transcript text and times stay intact. The account library is private. Undo reverses a project edit.

To add an effect, create a pure Effect or Look in packages/composition/effects, import it into index.ts and register its key. The registry drives validation and motion menus. For a new look also add its sample tile and default colors in Words.tsx. Run pnpm test and pnpm check. For browser coverage use TEST_WORDS=1 and optionally TEST_EXPORT=1 with the editor fixtures described in docs/decisions.md. See [reference observations](docs/mixed-style-analysis.md).

## Export a video

After editing, open **Export** and check the center crop in the preview. Choose 9:16, 1:1 or 16:9 and a 720 or 1080 pixel short edge. Use the playhead and **Set in** and **Set out** to include both marked frames. **Full video** restores the entire timeline. Apply any pending word edits and wait for Saved. Choose **Render MP4**, or download SRT or VTT directly. The range applies to all three formats. Subtitle times start relative to the selected range. Only MP4 includes visual styling.

You can leave the editor while an export runs. Return to the same project and open Export for progress and the ten most recent jobs. A failed job lets you restore its settings and render the current saved revision again. Rendering adds no studio charge. Keep the worker running. The first export bundles the composition and can take longer than playback.

Set JWT_SECRET to a unique random secret of at least 32 bytes for server mode. Set RENDER_BROWSER to a Chrome or Chromium executable if needed. The Windows launcher detects the standard Chrome installation. Configure REMOTION_LICENSE_KEY when applicable. Keep all three in the root server environment. Server and worker must run matching builds.

## Preview and edit

On a transcribed project, select **Open editor**. The player starts inside the first word so the selected treatment is visible. Scrub back to zero to hear the complete opening. Click the video to toggle playback or use the controls. The preview uses the source aspect ratio and a 30 fps timeline. Choose a video codec that your browser can decode, preferably H.264 with AAC in MP4. Object storage remains private. The API streams authenticated byte ranges.

- **Templates** applies Read Along, Beat, Lead Line, Listing or Quiet Box immediately. Hover or focus to preview motion. Changing presets resets global styles and retains word edits.
- **Style** sets font, size, vertical position, colors, outline, shadow, entrance and case. Select a transcript word to seek, then edit its text, timing, emphasis or line boundary and press **Apply**. Word times cannot overlap neighboring words. Beat always shows one word. A join cannot bridge a long silence.
- Applied changes autosave after 800 ms. Undo and redo are session-local. If another tab changes the revision, save is rejected. Keep any unsaved changes before reopening. A new successful transcription starts a fresh revision series.

### Adding a template

Add a new ID and version to packages/templates/catalog.json. Use the allowlisted options in packages/templates/index.ts, update the gallery example in apps/web/src/Editor.tsx and add timing and validation tests. The renderer reads data only. Use packages/composition/timeline.ts for deterministic frame math and Scene.tsx for drawing. Review [Remotion's terms](https://www.remotion.dev/docs/terms) for the client before deployment. Font license notices ship at /font-licenses.txt.

## Configuration and behavior

- Copy .env.example to .env for overrides. Keep credentials server-side. Defaults are 10 signup coins, 250 MiB per file and 600 seconds. Uploads are free. The job ledger has balance checks, idempotent charges and terminal refunds. Caption billing defaults to free locally. No commercial rate has been selected. VEED defaults to one coin per newly computed mask. MODNet and all reuse are free.
- Drop an MP4, MOV or WebM. The browser reports transfer progress. The worker checks actual bytes, container, video dimensions, duration and first-frame decode. It stores an immutable private copy and thumbnail. Invalid files remain unavailable. Pending attempts expire after an hour. Original downloads require ownership.
- Google is shown only when GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are present. Register the exact APP_ORIGIN plus /api/auth/callback as a Google web redirect. Use http://127.0.0.1:3000/api/auth/callback locally. Google users sign in through their verified provider subject. Existing password accounts are never silently linked. Native email signup does not verify mailbox ownership or provide password reset. Add verification and recovery before a public launch.
- The browser uses a 15-minute access JWT and seven-day refresh JWT in HTTP-only cookies backed by revocable MongoDB sessions and same-origin API mutations. Use HTTPS outside loopback. Configure TRUST_PROXY_HOPS only for the actual trusted proxy path. In-memory rate limits are per Express process. Add a shared limiter before scaling the web tier.
- Local storage is private and session-protected. Server mode uses a private S3 or R2 bucket with the AWS environment credentials or a workload identity. Set S3_BUCKET and region. For R2 set S3_REGION to auto and S3_ENDPOINT to the account endpoint. Optional S3_PUBLIC_ENDPOINT is the external signing origin. Configure bucket CORS for PUT from the exact app origin and Content-Type. Keep public access off. Expire stage/ objects automatically after one day. Leave private/ objects out of that rule. Signed upload and download links last 15 minutes and two minutes respectively. Treat them as secrets.

## Integration environment

Docker Compose requires a populated .env and an external test bucket. Stop the standalone launcher first. Run `docker compose up --build`. The local topology contains a web container, private single-node replica set, Redis, scanner signature service and BullMQ worker with Chromium. Wait for signatures to download. The loopback web port is 3000. Keep database and queue ports private. This topology is for integration testing. Use authenticated infrastructure, TLS, restricted database roles, CPU and disk quotas, backup and deletion policies before deployment.

Without Compose, configure MONGO_URI with a database name and replica set, REDIS_URL, APP_ORIGIN, private storage and a worker-side VIRUS_SCAN_PATH executable that exits zero only for a clean file. Set FFMPEG_PATH and FFPROBE_PATH to patched system binaries. Run `pnpm build`, `pnpm start` and `pnpm worker` in separate processes as appropriate. Restrict worker access to only the necessary storage and queue services. Inspection fails closed when scanner checks fail in server mode.

## Verification

```powershell
pnpm check
pnpm test
pnpm test:browser
pnpm test:editor
```

Tests use separate ephemeral replica sets, generated videos and temporary media folders. The browser smoke test uses installed Chrome and port 31543, and writes desktop and mobile screenshots under .local. It checks signup, upload, inspection, mobile width, the missing-audio failure, grants, ledger and sign-out. To run real local recognition instead, set SPEECH_FIXTURE to a local WAV containing a few seconds of clear speech before starting the browser test. Hosted unit tests use an isolated simulated response.

See the [architecture](docs/architecture.md), [MongoDB model](docs/mongodb.md), [folder map](docs/folder-structure.md) and [approved research](docs/research.md).

The editor test uses a portrait fixture and an isolated account on port 31545. To replay a real clip without another provider request, set EDITOR_VIDEO to its local path and EDITOR_TRANSCRIPT to matching normalized JSON containing words. The clip must start with a short caption-free interval for the opening-silence assertion.
