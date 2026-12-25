# Auto Caption Studio · Phase 1 architecture

**Status** Phase 1 approved, amended for the requested MERN stack in Phase 2. See the [active MongoDB schema](mongodb.md), [layout](folder-structure.md) and [research](research.md). The SQL sketch is retained only as historical design. Features after inspection and billing are plans.

## Decisions and boundaries

| Area | Decision | Reason |
|---|---|---|
| Web | React, Vite, TypeScript, Tailwind and Express 5 on Node | One authenticated application for projects, editor and admin. Long work runs outside HTTP requests. |
| Identity | Email/password and Google OAuth with opaque sessions | A unique email or verified Google subject identifies the account. Native email signup does not verify mailbox ownership. Keep role assignment server-side. |
| Data | Private MongoDB replica set and Node driver | Unique indexes and snapshot transactions keep account updates and ledger events together. |
| Files | Private S3-compatible storage, R2 or S3 in production, private disk in local mode | Direct uploads avoid routing large media through Express. Store object keys, never durable public URLs. |
| Jobs | BullMQ and Redis with durable job documents | Separate queue delivery from authoritative state and billing. |
| Media | FFmpeg and ffprobe in restricted workers | Normalize one timebase and produce a seekable proxy, audio, thumbnail and exports. |
| Preview and export | Shared Remotion composition in Player and a pinned server renderer | Use the same layout, frame math and licensed assets for both. Confirm hosted rendering license before Phase 4. |
| Speech and masks | One configurable transcription adapter in Phase 3, optional segmentation worker in Phase 6 | Provider choice remains open. Compare model quality and license on approved footage. |

**Approved pricing direction.** Keep caption pricing configurable and defer its unit and rate. Charge **one coin per newly computed mask** and **zero on reuse**. No additional render or subtitle charge is proposed. Signup grants 10 coins by default. Payment integration stays inactive.

**Scope.** Support one source per project, private history, editable word timing, template selection, emphasis and depth by word, MP4 and timed subtitle downloads. Original caption treatments from the research are the design reference. Automatic scene editing, tracked 3D, a stock library and brand or music replication are outside this proposal.

## Runtime and trust boundaries

```mermaid
flowchart LR
  U[Browser and Player] -->|login| A[Express sessions]
  U -->|session and commands| W[Express API]
  W -->|verify subject| A
  U <-->|signed transfers| S[Private object storage]
  W --> D[(MongoDB)]
  D -->|queued jobs| Q[Dispatcher]
  Q --> R[(Redis and BullMQ)]
  R --> M[Media and speech workers]
  R --> G[Mask worker]
  R --> E[Render worker]
  M <-->|audio only| P[Chosen speech provider]
  M <--> S
  G <--> S
  E <--> S
  M --> D
  G --> D
  E --> D
```

MongoDB owns state, cost and history. The job document doubles as the dispatch record. Only server processes receive database credentials, storage signing secrets or provider keys. Restrict runtime ledger permissions to read and insert. Avoid direct database access from the browser. Client requests cannot set role, owner, cost or object key.

## User journey and API contracts

Paths are a design contract for later phases. Requests use the authenticated subject. For mutations with external effects, require an idempotency key and compare a canonical input hash. Replays return the previous result, mismatched reuse returns 409. Protect cookie-authenticated mutations with origin and CSRF checks.

| Action | Proposed contract | Result |
|---|---|---|
| Sign in | Auth callback and GET /api/me | Verify session, provision account and signup event once, return role and ledger balance. |
| Create and upload | POST /api/projects | Filename, media type, byte count and unique request key. Return upload URL and project ID. |
| Complete | POST /api/projects/{id}/complete | One free inspection job per project. Poll the projects list for state. |
| Quote | POST /api/projects/{id}/quotes | Supply operation and relevant revision or settings. Return cost, policy version, cache status, duration and expiry. |
| Start | POST /api/projects/{id}/jobs | Accept operation, settings, quote proof and request key. Return 202 with job ID or cache result. Require a fresh quote for a higher charge. |
| Track | GET /api/jobs/{id} | Return state, stage, progress, safe error code, retryability and result reference. Poll with backoff and stop at a terminal state. |
| History | GET /api/projects, GET /api/projects/{id} | Cursor by updated time and ID, then latest revision, assets and jobs. Exclude deleted projects. |
| Edit | GET /api/templates, POST /api/projects/{id}/revisions | Load published versions. Submit base revision and validated document, reject stale saves with 409. |
| Export | Same jobs endpoint with mp4, srt or vtt | Freeze the revision, output settings and optional mask generation. Return a short-lived signed download after ownership check via GET /api/assets/{id}/download. |
| Delete | DELETE /api/projects/{id} | Hide immediately, block new work, revoke future access and schedule cleanup. |
| Admin | GET /api/admin and POST /api/admin/grants | Server-authorized account lookup, recent jobs, usage and audited coin grants. |

Return 401 for invalid sessions, 404 for inaccessible resources, 402 for insufficient coins, 413 for size violations, 422 for invalid documents and 429 with retry guidance for throttling. Apply per-user and IP quotas, concurrency limits and a cap on pending uploads. Never log transcripts, signed URLs, payment information or raw provider responses.

## Storage, processing and editing

1. Upload to a random staging key. Verify actual size, checksum and object version. Promote the validated bytes to an immutable private key using conditional copy or version pinning. A later PUT to staging must never replace a processed source. Isolate untrusted parsing with CPU, memory, disk and time limits, disabled external protocols and malware scanning before release. Validate real streams, decoded dimensions, duration, rotation and audio presence. Reject unusable media with a specific error.
2. Normalize timestamps from zero. Use a common constant-frame-rate timeline for proxy, original-quality render input and masks. Record transforms, timebase, media hash and track information in asset metadata. Inspect returns the ready source as its primary output. Recover the proxy, audio and thumbnail by project and kind. Expire abandoned staging objects independently.
3. The server interface is TranscriptionProvider.transcribe(audioUrl) returning Word[] with text, start, end and nullable confidence. Select one adapter by TRANSCRIPTION_PROVIDER. Pass language hint or automatic detection as adapter options. Give the provider short-lived access to audio only. Validate finite bounds and ordering, preserve punctuation, normalize seconds once to integer milliseconds, assign stable IDs and record detected language and model. Keep original normalized words immutable. Preserve unknown confidence as null. Handle no speech explicitly.
4. Save a new document using a conditional project revision update in a transaction when the submitted base equals the current maximum revision. Start at revision 1. Update project history in that transaction. Debounce autosave and report conflicts without discarding local work. Reverting creates a new revision. A new transcription never silently overwrites edits.
5. A revision stores schema version, edited word IDs/text/startMs/endMs, confidence, line and cue membership, emphasis, depth overrides, presentation spans, style overrides, canvas crop and safe areas. Spans carry ordered word IDs, independent display boundaries and optional template version references. Validate all references, script shaping, allowed font weights, ranges and segment overlaps. Preserve a mapping to original word IDs when splitting or merging. Decorative repeats never enter SRT or VTT.
6. A template version specifies category, preview, font, spacing, case, palette, stroke, shadow, backing, layout, entry/exit, easing, stagger, highlight, emphasis and depth. Use a whitelist of frame functions for fade, slide, scale, pop, bounce, blur, type, shake, glow, wipe and stagger. Reject executable input, remote URLs and unknown primitives. Retire old versions without breaking saved projects. Store original hover previews and pinned font files with license records.
7. Template selection updates local Player props immediately. Provide transcript correction, timing handles, split/merge, styling sliders, drag positioning, language control and per-word emphasis/front/back. The first five designs are Read Along, Beat, Lead Line, Listing and Quiet Box. Phase 7 expands to at least 20. Validate the more complex layered designs after segmentation.

### Frame contract

At frame f and fps r, a word is active when startMs × r ≤ 1000 × f < endMs × r. Derive animation progress from absolute time, clamp short transitions and preserve gaps. For the Reel treatment, hold a large rear title while a separate foreground cue advances. Composite original, rear words, aligned person cutout, then front words. Use identical source-to-canvas transforms and fitted fonts throughout.

Freeze the renderer build, font pack, template versions, frame rate, dimensions, crop, source fingerprint and mask generation in immutable job inputs. Target H.264/AAC MP4. Short edge 720 or 1080 gives 720×1280 or 1080×1920 portrait, the reverse for landscape, and equal sides for square. SRT and VTT follow corrected timing. Use the proxy for interactivity and original-quality media for export. Verify overlay parity independently of video compression and monitor decoding drift. Block depth export if the referenced mask has expired. Offer a deliberate all-front revision or a newly approved computation.

## Jobs, coins and recovery

**Pricing contract.** SIGNUP_BONUS_COINS defaults to 10. Version the caption strategy, rate and rounding together. Examples include fixed per source or started-minute pricing. Neither is selected. If no policy is configured, disable paid transcription with a configuration message. Calculate from server-inspected duration. Store a quote snapshot with unit, quantity, rate, policy version, cost and relevant fingerprint in future jobs.pricing. Bind a short-lived signed quote to the owner, operation and inputs. The API validates it before accepting a job. Never increase a queued job's cost.

**Cache contract.** Derive the mask key from source content hash, decoded timeline, orientation, model and weights version, resolution and segmentation settings. Scope by account. Exclude template, color, text and output crop when masks use source coordinates. Require an owned matching source before lookup. Ready and usable means zero cost. A concurrent request for a building mask follows the existing job. If absent, reserve a slot and pending asset atomically, then create one segment job for that generation. On expired or failed entries, lock the slot, advance generation and requote before recomputing. A previously failed job is refunded. Free reuse applies across projects of the same owner. Reject stale completion by checking generation and attempt. Pin active mask files through rendering. Purge cached bytes after the last matching project and active render release them, subject to retention. Keep minimal tombstones for referenced keys. Do not expose another project's signed link through cache lookup.

**Transaction sequence**

1. Provisioning inserts the account and bonus in one transaction using a deterministic signup event key. Skip a zero grant. A repeated callback cannot create another grant.
2. Commit the queued job and any project transition together. The dispatcher scans queued and lease-expired records and submits their IDs to BullMQ. Local development runs the same claim and inspection functions directly.
3. First claim conditionally decrements the cached account balance if it covers the cost. Commit the negative ledger event and running lease in the same MongoDB transaction. Write conflicts retry the transaction. Insufficient funds mark the job blocked. Never call a provider inside the transaction.
4. Heartbeat the lease and fence completion by attempt. Retry transient failures with bounded backoff through retrying → running. Preserve the initial charge. For an uncertain provider submission reconcile the provider request ID before retrying. A watchdog handles abandoned work and terminal timeouts.
5. On success, commit the validated artifact or transcript reference, mask state where applicable, progress 100 and succeeded together. On terminal failure or cancellation, append the exact inverse of any debit and mark the job terminal in one transaction. No debit means no refund. Internal retries never create a second charge. A user-requested fresh run requires a new request key and quote. Clean orphaned outputs.
6. Purchase is a reserved ledger reason only. Future Razorpay or Stripe integration must verify payment independently and deduplicate provider event IDs. No client-triggered minting.

**Enforcement split.** MongoDB indexes protect unique identities and job events. Transactional services authorize grants, fence attempts, enforce sufficient funds and reverse the exact recorded charge on terminal failure. Ownership is checked by server queries. The ledger is authoritative and the account balance is a transactional cache.

## Deployment and verification

Use separate web, dispatcher, media, GPU-capable segmentation and render process entry points. Scale queues independently. Compose provides the API, worker, MongoDB replica set, Redis and ClamAV definitions. Configure external S3-compatible storage separately. The standalone developer launcher uses a private media folder and local MongoDB. Use server environment secrets, a redacted example file and distinct credentials by environment. Monitor queue age, stale leases, job latency, provider failures, cache hits, render drift, refunds and ledger discrepancies. Alert on duplicate billing attempts and failed cleanup.

| Phase | Acceptance checks before sign-off |
|---|---|
| 2 | Email and Google identity, signup replay, owner isolation, malicious uploads, insufficient funds, simultaneous debits, admin grants and duplicate refund handling |
| 3 | Provider contract fixtures, silence, overlapping timestamps, long gaps, mixed-script speech and uncertain retries |
| 4 | Template schema and migration tests, five one-click styles, timing edits, conflict recovery and frame-boundary snapshots |
| 5 | Render retries, seek/preview comparison, all six dimension choices, SRT/VTT validity and expired signed links |
| 6 | Hair, hands, cuts, multiple people, cache collisions, one charge per concurrent build, free reuse and safe failure |
| 7 | At least 20 templates, performance and accessibility checks, Docker startup, setup and template authoring guide |

**Still open.** Caption rate and unit, launch languages, upload limits, retention, provider, object store and model selection. Confirm these before their respective production features become active. Phase 3 remains gated on approval.

## Phase 3 implementation amendment

The MERN studio uses GET and POST on /api/projects/{id}/speech for quote, status, latest transcript and submission. The server recomputes prices and compares cost and provider before accepting each request. Free local runs are the default until commercial rates are selected. Hosted mode requires an explicit billing unit. This endpoint replaces the proposed separate quote and job routes for speech.

Inspection remains independent. Speech requests use a dedicated BullMQ queue in server mode and a separate polling loop in local development. The worker copies the source to a private temporary directory, preserves media timing, decodes the first audio stream to mono 16 kHz PCM and removes temporary files on completion. Provider input is a worker-created file URL. The hosted adapter uploads only audio bytes. The local adapter performs language-token ranking and quiet-gap windowing, then returns absolute times in seconds. Both feed the same millisecond normalization and MongoDB persistence path. The transcript panel supports viewing and copying only.

## Phase 4 implementation amendment

The editor uses React and Remotion Player with an HTML video and independent timed caption layer. The clock is frame / 30. The short edge is 1080 composition units. Video metadata provides display aspect ratio. The source is served through authenticated single-range GET /api/projects/{id}/media in both disk and S3 modes. Playback depends on browser codec support. The preview does not generate a render or proxy.

GET /api/templates returns the validated catalogue. GET and PUT /api/projects/{id}/editor retrieve or save the scoped document. The API and browser use the same strict Zod schemas. Revision checks reject stale tabs. The template snapshot, original transcript and timed edits are distinct. No depth, export or payment operations are enabled.

The active hosted adapter can now be AssemblyAI. The worker wraps 16 kHz mono PCM in WAV, uploads audio, requests recognition and polls for the completed words. Deepgram and local mode remain selectable via environment.

