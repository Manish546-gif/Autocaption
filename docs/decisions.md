# Phase 5 decisions

## Export

The new brief adds range selection. An in point and inclusive out point follow the 30 fps playhead. The API stores the half-open frame interval [start, end). Remotion receives the equivalent inclusive end. SRT and WebVTT use the same grouped cues, clipped and shifted to the selected interval. The export view shows a centered cover crop. A 1080 short-edge composition scales uniformly for 720 output so typography, shadows and line breaking follow the preview. The same Scene and CaptionLayer run in Player and the renderer. HTML video handles playback and OffthreadVideo decodes server frames. Codec compression and browser decoding can cause pixel differences.

The MongoDB job references the owner, project, source hash, immutable transcript and saved version. Version zero also freezes the initial template. Each attempt writes a private object. A Mongoose render record and the completed job commit together. A unique partial index prevents parallel renders of one project. Lease renewal, three attempts and stale attempt checks reuse the existing jobs service. Rendering and subtitle downloads cost zero coins. The server checks ownership before streaming locally or issuing a 120-second object storage link. Server-sent events update the ten most recent jobs. Polling covers stream outages.

## MERN compatibility

The existing apps/web, apps/api, apps/workers and packages directories serve the suggested client, server and shared roles. React Router handles navigation. Zustand with Immer stores the export range and canvas settings. TanStack Query handles export requests and progress. Earlier editor history and API calls retain their existing state and request code. The separate local worker uses MongoDB dispatch so development still runs without Redis. Server mode dispatches BullMQ jobs through Redis. Compose serves the client build from Express on the same origin. The worker uses the pinned Remotion renderer and Chromium. Reserve disk for source, frame and encoding intermediates.

Mongoose owns the connection and renders model. Existing collections and transactions continue through its native driver to preserve accounts, revisions and balances. New ledger entries include balanceAfter. Templates remain versioned JSON and the transcript plus revision hold project edits. This phase does not migrate historical documents or introduce timeline, mask or user-template data.

New passwords use bcrypt on a fixed-length SHA-256 digest to support long inputs. Existing scrypt records remain valid. Access and refresh JWTs share a revocable server session. Sign in again after the upgrade. Existing verified Google OAuth uses google-auth-library. FFmpeg runs directly with argument arrays. These library choices retain the existing sign-in callback and media validation paths. Vitest runs the transaction and schema suites. Secrets remain in the server environment.

## Real footage validation

The supplied tutorial lasts 19 minutes and 55 seconds. To respect the ten-minute upload limit the test used 01:00–01:12, locally recognized with Whisper. Some timestamps were estimated. The second fixture uses the 18-second W3C accessibility excerpt and its saved word timestamps. No new hosted recognition was required. Private fixtures and generated samples stay under ignored .local.

Run pnpm test and pnpm check, then pnpm build. For an isolated browser run set EDITOR_VIDEO to an MP4 and EDITOR_TRANSCRIPT to a normalized JSON file with a words array, set TEST_EXPORT=1 and run pnpm exec tsx tests/editor.ts. TEST_RANGE=1 adds an interrupted attempt and renders through frame 60. The fixture must contain speech near the beginning. tests/matrix.ts expects .local/real and .local/whitestair MP4 and JSON pairs and probes six two-second output files. No cloud services are needed for those checks.

## Phase 6 · Styling

The Whitestair recording is the editor reference. See [interaction notes](mixed-style-analysis.md). The left gallery and persistent right player follow that reference. The bottom panel remains the transcript until Phase 7. Seven original treatments extend the five existing templates. Word, line, phrase and repeated line operations write per-word overrides through the existing revision history. Style packs use the userTemplates collection with owner and name as the unique key. A pack stores the template and style sequence without transcript content.

The shared resolver applies global defaults, a selected word template and explicit fields in order. Grouping stays with the project template so local edits preserve timing and layout. Preset line entrances run from the cue start. Explicit word animations follow word timestamps. The shared layer uses baseline flex wrapping and measured bounds. Behind currently controls text stacking only. Person masks and Auto Mix remain scheduled for Phases 8 and 9. The existing authentication and pricing policies are unchanged.

## Phase 7 · Multi-track editing

[Phase 7 notes](phase-7.md) cover the public template review, shortcuts, command semantics and validation. The editor retains the player on the right, following the supplied desktop recording. A custom virtualized ruler and native pointer events integrate the existing player clock, grouped caption model and per-word style controls without a second time model. The source video and waveform remain fixed. Front and Behind store stacking intent until the next approved phase. Overview generation runs in the existing worker with zero coin cost. The MongoDB revision schema now accepts edited words with source provenance, timed overlays and normalized local keyframes.

## Phase 8 · Person matte

Use [MODNet](https://github.com/ZHKKKe/MODNet) with the [Apache-2.0 ONNX conversion](https://huggingface.co/Xenova/modnet/tree/fa2fa546052fba4c08921230a26cc69a333fca12/onnx) directly inside the Node worker. CPU inference keeps footage local and avoids deploying a second runtime. Verify the pinned model SHA-256 before loading. FFmpeg rotates and samples the source at 30 fps. The model input uses a 512-pixel long edge and dimensions divisible by 32.

Store inverse alpha in a private object with one 6 × 5 PNG sprite sheet per second. MongoDB stores source dimensions and a byte-offset table. The owner-scoped endpoint streams only the requested sheet. The render worker pins the job, reads the object once and serves sheets on its temporary loopback route. Both use the same Remotion composition, frame clock and centered cover geometry. Masking the rear text by one minus the foreground alpha yields the original video behind text, restored subject, then front text with just one video decode. Both caption planes measure the same glyphs to retain spacing.

The owner, source digest and algorithm version form a unique partial index for queued, running and successful jobs. Each attempt writes to its own key. A lease and transaction fence publication, debit and refund. Overhead and imported depth presets materialize layer defaults per phrase at application time. Manual overrides win. The saved depth switch is separate from template choice to support an unmasked comparison and avoid implicit charges.

## Phase 9 · Auto Mix

[Auto Mix](phase-9.md) uses shared TypeScript rules and eight data-driven packs. Deterministic ranking keeps the edit local and free of provider latency or additional billing. Persist generated fields separately so manual word styling and timeline edits survive a remix. MongoDB saves the resulting document in the existing revision transaction. Both Remotion entry points resolve that document identically. Depth uses the existing cached person mask and never queues work from a pack click.

## Phase 10 · Hosted person masks

[Direct VEED](phase-10.md) is opt-in. The worker submits a silent clip via an expiring media link, polls the job ID and retrieves a VP9 alpha video. Submission is attempted only once to avoid duplicate provider charges. The existing transactional ledger creates a free local fallback job when VEED fails. The same composition reads both providers' masks. Local MODNet remains the default so opening an existing project cannot send footage to a hosted service.

## Cross-site caption library and depth placement

The public indexes in [the research notes](research.md) include paired typefaces, word-level highlights, separate headline and speech regions, and graphics that live outside the transcript. [Reference coverage](reference-coverage.md) records the sources, approximations and limits. Keep the editable presets in the shared template package and resolve the extra art direction by stable ID so the API, preview and worker use the same catalogue. Load required families before the first export frame. Paginate the gallery and expose source filters so it can grow without mounting every card on entry.

## Readable depth captions

Auto-fit computes a union of the moving silhouette across each cue, using the existing inverse-alpha sheets. Maximal clear rectangles provide a choice of background areas. The layout scores the amount of usable space and its distance from the desired anchor. A stable area is preferred over per-frame tracking. If the full interval has no usable common area, Studio falls back to the current frame. Very long joined captions use five-second windows to keep decoding bounded. The renderer fits transformed glyph bounds into that area and still applies the original per-frame mask. If there is no background space at all, the person remains in front.

During playback the browser’s presented video timestamps select the nearest 30 fps sample for the captions, placement and silhouette together. Paused seeks and worker exports use the absolute composition frame, including for range exports. When building the sheets, FFmpeg rounds each camera timestamp up to the first eligible output frame. This keeps the mask from using a future camera frame on variable-rate footage. New masks record `sampling: "presentation"`.

Auto-fit can also read older masks without headroom metadata. Placement alone requires no new segmentation request, duplicate title, saved revision edit or charge. A legacy mask needs to be regenerated to benefit from the new sampling rule. The earlier headline overlap guidance is superseded.
