# EDITOR_PROGRESS.md

Editor and caption effects rebuild. Track phases here. Tick only after the
relevant test/build/run is green. Status: `[ ]` not done · `[x]` done and
verified · `[~]` documented blocker.

## Phase 1 — Audit and fix the current editor
- [x] EDITOR_AUDIT.md records the original gaps and current outcomes
- [x] Existing transcript editing, export navigation, save/conflict handling and review link flow remain covered by workspace tests
- [x] Direct preview drag/resize/rotate controls are implemented and persist through the inspector style
- [x] Mock-provider transcripts are identified as sample text in the editor instead of being presented as speech recognition
- [x] Retrying project creation after insufficient tokens reuses the upload's existing project/video instead of duplicating its storage key
- [x] Worker reclaims stale processing jobs after the lease expires; the stuck 14% upload completed after recovery

## Phase 2 — Layer-based effect engine and JSON preset schema
- [x] shared/src/effects/presets.js — preset Zod schema + 35 original recipes
- [x] shared/src/effects/PresetRenderer.jsx — frame-driven text, backdrop, particles and video-reaction layers
- [x] shared/src/effects/components.jsx — shared preview/worker composition uses preset recipes and scoped overrides
- [x] Legacy effect registry remains available
- [x] Recipe, remix and multilingual grapheme unit tests (shared suite)

## Phase 3 — New editor layout and timeline
- [x] client/src/pages/Editor.jsx — top bar, left tabs, centre preview, right inspector, bottom timeline
- [x] client/src/index.css — editor layout, safe-area guides, inspector panels and multi-track timeline
- [x] Transcript tab retains word editing, confidence filtering, split/merge and transcript timing actions
- [x] Template/effect cards animate with project words only while visible; cards are muted and use no source footage, while the editor video preview is unmuted
- [x] Timeline supports caption move/trim, snapping, zoom, seeking, transcript split/merge and style copy/paste
- [~] Timeline has no waveform; sound assets and functional sound clips are unavailable

## Phase 4 — Inspector options and scope controls
- [x] Text controls: bundled fonts, weight, size, case, letter/line spacing, alignment, words per line and max lines
- [x] Colour controls: solid/active colour, preset fill, strokes, shadows, glow, background, opacity and blend mode
- [x] Position controls: X/Y, rotation, scale, skew, 3D tilt, safe-area, alignment and placement presets
- [x] Animation layers: entrance, active, exit, duration, delay, stagger, easing, spring, intensity and speed
- [x] Scope controls: word, line, selected lines and all; per-word/line overrides and reset
- [x] Custom font upload: WOFF2/WOFF/TTF/OTF ≤ 2 MB stored as a data URL on the project style, injected via `@font-face` in the Player and worker render, verified across save/reload
- [x] Preview drag/resize/rotate handles are implemented
- [x] Words-per-line and max-lines settings page every caption word by its active timing instead of clipping overflow; preset layouts follow inspector changes
- [x] Global style and preset-recipe color values are normalized before autosave so invalid colors do not block unrelated edits
- [~] AI keyword/emoji approval and some recipe fields are not implemented

## Phase 5 — 30+ presets, then library styles
- [x] Impact: Slam, Earthquake, Shockwave, Stamp, Hammer Drop
- [x] Energy: Neon Flicker, Electric Arc, Fire Trail, Speed Lines, Comic Burst
- [x] Glitch: RGB Split, VHS, Pixel Sort, Matrix Decode, Scanline
- [x] 3D: Flip Cube, Extruded Pop, Tunnel Fly-in, Orbit, Depth Stack
- [x] Liquid/texture: Liquid Fill, Paint Brush, Gold Foil, Chrome, Smoke Dissolve
- [x] Kinetic: Giant Keyword, Word Tower, Ransom Note, Magnet Letters
- [~] Behind Speaker Giant is unavailable without a licensed segmentation model/mask
- [x] Clean (5): Minimal Line, Soft Fade, Hairline Box, Ghost Type, Quiet Underline
- [~] Requested source-specific adapters from the seven listed projects are not implemented; see EFFECTS.md

## Phase 6 — Video reactions, sounds, stickers, behind speaker
- [x] Video reaction recipe layer is frame-driven; video-dependent presets are marked MP4-only
- [x] Seeded particles and built-in glyph accents render with Remotion frame timing
- [~] Real sticker/emoji library is not imported; current accents are generated glyphs/shapes
- [~] Sound effects: unavailable (no licence-verified assets) — not faked
- [~] Behind speaker: unavailable (no segmentation model) — not faked

## Phase 7 — Export testing and performance
- [x] Saved PNG test frames for all 34 available recipes in English, Hinglish and Hindi; behind-speaker preset is explicitly skipped (manifest: `server/.data/render-tests/preset-frames/preset-results.json`)
- [x] Synthetic MP4 exports of Slam verified for English, Hinglish and Hindi word strings
- [x] Server rejects transparent-overlay jobs when project, caption or word-scoped layers require source video; export UI disables the format and explains why
- [x] Real MP4 export via the export screen verified end-to-end after the local-video loopback-server fix (720p draft, 191 KB, status Ready)
- [x] Export screen rebuilt around real project data: Remotion preview, real title, resolution/quality-aware size estimate, polling by export id, real byte size and signed download
- [~] MP4 export was not run for every preset; video-reaction presets were not tested against a source-video clip
- [~] Low-quality preview toggle exists; effects are not lazy-loaded by preset
- [~] Custom presets/favourites are saved only in browser storage, not project/workspace history
- [~] No keyboard shortcut system or persistent version history
- [x] EFFECTS.md lists all presets, source references, licence status and per-language test evidence
- [x] Paint Brush transparent overlay export verified as ProRes 4444 (`yuva444p10le`)
- [~] Overlay export was not run for every overlay-safe preset

## Verification
- [x] `npm test` — all workspace tests pass (227 tests: 81 shared, 42 server, 16 worker with 3 skipped, 88 client)
- [x] `npm run test:e2e` — Playwright happy path passes against the **production build** served by `vite preview`: signup → upload → transcribe → edit → share → export → review
- [x] `npm run build` — client, SSR and prerender build pass
- [x] Changed JavaScript/JSX files pass targeted ESLint; `npm run lint` passes
- [x] Focused server tests prove project-level and individual-word MP4-only effects reject transparent-overlay export
- [x] The editor autosave works on videos longer than five minutes (live check on a 19:55 project: 800 captions, 3 878 words, save answered `200`), and selecting a word no longer shifts the transcript (0 px, inline editor opens)

## Phase 8 — WhiteStair catalog and range editing
- [x] Generated 73 WhiteStair catalog entries from `themes.json`; Solo and No Caption remain utility templates outside the public catalog
- [x] Added word/template/caption multi-track rows, range and multi-select tools, template-chunk scope, apply-to-all, reset-all and caption grouping
- [x] Added Transitions, canvas backgrounds, export frame-rate selection and export-style persistence
- [x] Added exact scraped theme metadata to normalized native template defaults
- [x] Template library can search/filter all templates by category, including all 73 WhiteStair entries, then apply any result with one click
- [x] Scraped WhiteStair feature flags map to supported native animation effects; No Caption entries render nothing
- [~] Source-specific layouts and color palettes still use native approximations rather than a dedicated renderer for each scrape

## Phase 9 — Video-spec editor work
- [x] Core editor state (captions, style, selection, scope, tool, save state and bounded undo/redo history) moved to a Zustand store with reducer tests
- [x] Undo/redo snapshots include captions, style, overlays and dynamic layout ranges
- [x] Selection-following effect only tracks the playhead during playback, not while paused
- [x] Per-word template IDs persist through shared normalization and schema validation; mixed word templates render in the shared composition
- [x] Word-level No Caption hides a single word; caption-level No Caption hides its caption group
- [x] Preview double-click selects a word, switches to word scope, and enables word transform gestures
- [x] Highlighted words are toggleable per selected caption and persist as `word.emphasis`
- [x] Playhead can be dragged to scrub; timeline word double-click opens spelling correction
- [x] Editor and export background controls include original, green, blue, black and transparent/overlay modes
- [x] Reset-all returns to the project’s configured default template; selected caption merge is labeled as a merge operation
- [x] Template-chunk Words on screen stepper stores per-word grouping while preserving timings and overrides
- [x] Line-level style/case/font controls and selected dynamic layout ranges render in the shared composition
- [x] Text and emoji overlays have persisted properties, timeline lanes, preview and shared export rendering
- [x] Workspace-scoped favorites/custom presets migrate once from legacy localStorage data
- [x] Style, captions, overlays and layout ranges save atomically using one editor version; stale versions conflict
- [~] Full page/panel extraction and `useTimelineGestures` / `usePreviewTransform` remain open; autosave/history logic are extracted as hooks
- [~] Behind-person mask processing remains blocked pending a licensed model/provider; see BLOCKERS.md #28
- [~] Licensed sound upload/library and real editable effects/zoom/sticker clips remain open; see BLOCKERS.md #29–30
- [~] Full Player/export rendered-frame parity matrix remains open; see BLOCKERS.md #33

| Feature | Result | Verification |
| --- | --- | --- |
| Zustand history includes captions, style, overlays and layouts | Implemented | `client/src/test/editorStore.test.js` |
| Per-word template assignment and No Caption | Implemented | Shared schema/normalization and composition tests |
| Preview word selection/transform and highlight toggles | Implemented | Editor and composition component tests |
| Playhead scrubbing and timeline word spelling edit | Implemented | Implemented; pointer interaction not covered by automated test |
| Editor/export background modes | Implemented | Background persistence and export request tests |
| Chunk word count, line overrides and dynamic layouts | Implemented | `client/src/test/CaptionComposition.test.jsx` and editor UI |
| Text/emoji overlays and unified editor save | Implemented | Shared render, server save and editor preference tests |
| Workspace favorites/custom presets | Implemented | `server/test/editor-preferences.test.js` |
| Panel/gesture extraction, person masks, licensed sound, waveform/timed effect clips, full frame comparison | Incomplete | See BLOCKERS.md #25, #28–30, #33 |

Latest verification: `npm test` passes (234 passed, 3 skipped), `npm run lint`
passes, and `npm run build` passes. The build still reports existing bundle-size,
dependency-eval and ineffective-dynamic-import warnings.

## Phase 10 — Timeline zoom and WhiteStair templates
- [x] Timeline zoom changes the track's measured pixel width, produces horizontal scrolling, and keeps the playhead centered when zoom level/viewport changes
- [x] WhiteStair themes are searchable, category-filtered and apply with one click to the current editor scope
- [x] Scraped theme flags map to supported native text effects; No Caption catalog items hide captions in preview/export
- [x] Focused tests cover timeline width changes, one-click WhiteStair application, effect mapping and No Caption rendering

Latest verification: `npm test` passes (234 passed, 3 skipped), `npm run lint`
passes, and `npm run build` passes. The build still reports existing bundle-size,
dependency-eval and ineffective-dynamic-import warnings.

## Phase 11 — Curated editor libraries
- [x] Template library opens on nine curated styles; all templates remain searchable and available by category, including all 73 WhiteStair styles
- [x] Effects library opens on eight distinct examples; the complete 35-preset catalog remains available via Browse all, search and categories
- [x] Transition cards use distinct visual examples and the shared renderer produces unique Cut, Fade, Slide and Wipe states
- [x] Tests cover curated counts, access to the full catalogs and distinct transition output

Latest verification: `npm test` passes (234 passed, 3 skipped), `npm run lint`
passes, and `npm run build` passes.
