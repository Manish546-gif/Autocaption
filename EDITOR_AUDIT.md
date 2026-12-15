# EDITOR_AUDIT.md

Audit of the current editor + effects system (`client/src/pages/Editor.jsx`,
`shared/src/effects/*.js`) against the SUBSCRIPT design language (`code/`).

## Method

Opened the running editor against projects with a **real** AssemblyAI
transcript (not sample text) and compared every control against the `code/`
design source of truth and the required option list in the task. The mock
provider is still available for offline work, but every verification recorded
below used a real transcription or a real render.

## Current state summary

The editor has a layered recipe renderer, a 35-preset catalogue, an expanded
inspector, scoped transcript overrides and a multi-lane timeline. The table
below distinguishes implemented controls from partial or unavailable ones.

## Broken / missing / fake controls

| # | Control / area | Status | Original gap | Outcome |
|---|----------------|--------|---------|-----|
| 1 | Editor layout | Fixed | Old transcript / preview / style columns | Top bar, six left tabs, centre preview, inspector and multi-lane timeline implemented. |
| 2 | Top bar | Fixed | No aspect ratio or save status | Aspect ratio, undo/redo, save status, preview quality and export actions present. |
| 3 | Left tabs | Fixed/partial | No requested library tabs | Transcript, Templates, Effects, Stickers, Sounds and Brand panels exist; sound and real sticker assets are unavailable and say so. |
| 4 | Inspector | Partial | Many text, position and animation settings missing | Most common text/colour/position/layer/scope controls and custom font upload are present. Emoji suggestions and some recipe fields are absent. |
| 5 | Timeline | Partial | Single clip lane, no gestures | Caption/effect/zoom/sticker/sound lanes, seeking, zoom, caption clip move/trim/snap, transcript split/merge and style copy/paste exist. No waveform and no functional sound clips. |
| 6 | Captions preview | Fixed | Single effect only | Remotion Player and worker export use the shared `CaptionComposition` and layered recipe data. |
| 7 | Text effects | Fixed/partial | No composed layers or separate animation phases | The recipe engine supports layout, text, animation, backdrop, seeded extra and optional video layers; all 15 requested text effects are registered (fade, pop, bounce, slide, zoom, typewriter, karaoke, word highlight, box highlight, underline, glow, outline, shake, glitch, wave, blur reveal, motion blur). Some are CSS/DOM approximations rather than dedicated WebGL/Lottie systems. |
| 8 | Presets | Fixed/partial | No recipe schema or 30 presets | 35 recipes exist; 34 render frame tests. The listed source-specific adapters remain skipped. |
| 9 | Stickers / sounds / behind speaker | Partial | Missing or fake implementations | Generated glyph/particle accents are identified as such; real sticker packs, licensed sounds and segmentation are not bundled. |
| 10 | Scope controls | Fixed | No word/line/all override support | Word, line, selected-lines and all scopes plus reset are implemented. |
| 11 | Keywords | Partial | No AI-suggested emphasis/emoji approval | Deterministic emphasis toggle exists; no AI suggestion/approval flow and no emoji suggestions. |
| 12 | Randomise | Fixed | No saved-seed remix | The remix action saves a deterministic seed and uses it to vary compatible layers. |
| 13 | Timeline interactions | Partial | No move/trim/snap/zoom | Caption clip move/trim/snap, seeking and zoom exist; direct preview transforms are available. Waveform and timeline clip split/merge are absent. |
| 14 | Export parity | Partial | New presets were unverified in the render pipeline | The shared composition generated all available preset PNG frames, Slam MP4s for three language samples and a Paint Brush ProRes 4444 overlay. The API rejects MP4-only layers for overlay export, including scoped overrides. All-preset MP4/overlay parity and real-footage video reactions remain unverified. |
| 15 | Hindi/Hinglish/English | Partial | No multilingual export evidence | Slam MP4s with English, Hinglish and Hindi word text were generated and probed; no perceptual/language QA was done for every preset. |
| 16 | Brand styles | Fixed | Styles were workspace-only | The Brand tab now creates, renames, updates and deletes saved styles and can attach one to a client; the Clients page manages the same records. |
| 17 | Accessible names | Fixed | Icon-only buttons had no accessible name | Every icon-only control now carries an `aria-label` (search, zoom in/out, the nine alignment-grid buttons). |

## Not fixed (documented blockers and unfinished requirements)

- The seven source-specific adapters requested for Templates are not integrated. EFFECTS.md records each source as skipped; the current recipes are original and are not represented as imports.
- Sound effects: no licence-verified audio assets bundled → unavailable, not faked (BLOCKERS.md #12).
- Text behind speaker: no person-segmentation model or mask → unavailable (BLOCKERS.md #11).
- `@remotion/three`, `@remotion/skia` and `three` are not installed. 3D-named styles use CSS perspective/transform, not real WebGL or shader rendering.
- Waveform, timeline clip split/merge, AI keyword approval and overlay retests remain incomplete.

## Design language preserved

Colours, radius, spacing, button variants, Inter Tight, Lucide icons, hairline borders, uppercase 11px labels — all from `code/src/index.css` and `client/src/index.css` `@theme`. `code/` is not modified.

## Verification snapshot (2026-12-15)

- `npm run lint`: pass, zero errors (3 `react-hooks/exhaustive-deps` warnings remain in `client/src/pages/Editor.jsx`).
- `npm test`: pass — 227 tests (81 shared, 42 server, 16 worker with 3 skipped, 88 client).
- `npm run build`: pass (client SPA + prerender). The prerendered HTML now carries Vite's hashed bundle and stylesheet tags and the real page copy.
- `npm run test:e2e`: pass — Playwright happy path run against the production build served by `vite preview`: signup → upload → transcribe → edit → share → export → review.
- Editor component tests (`client/src/test/Editor.test.jsx`) cover the transcript render, brand-style create/update/delete and the client attachment.
- Live AssemblyAI transcription and a real MP4 export were verified in this environment before the audit snapshot.

## Bugs found and fixed during this audit

| Bug | Symptom | Fix |
| --- | --- | --- |
| Temporal dead zone in the Editor | `ReferenceError: Cannot access 'splitAtActiveWord' before initialization` on mount — the keyboard `useEffect` listed it in its dependency array before its declaration. | The callback is now declared above the hook that consumes it and wrapped in `useCallback`. |
| Broken admin token grant | The admin console sent `deltaMinutes`, which the shared Zod schema rejects (`deltaSeconds` is the only accepted field). | The Users tab converts minutes to `deltaSeconds` and requires a reason, which is written to the audit trail. |
| Unread notification count | The shell read `data.total` from `/api/notifications`, which returns `unread`. | The shell now reads `data.unread` and renders a badge plus a notification panel with read receipts. |
| Referral payout could double-mint | `TokenLedger.create([...])` inside a transaction failed without `ordered: true` on Mongoose 9. | The referral service passes `{ session, ordered: true }`, and the idempotency key makes a second payout a no-op. |
| Flag deletion had no route | The admin UI could create and toggle flags but not delete them, and the service had no delete function. | `adminDeleteFlag` + `DELETE /api/admin/flags/:id`, audited like every other admin mutation. |
| Gift received but balance unchanged | The emailed link `/app/gifts?code=SUB-XXXX-XXXX` was never read by the Gifts page and the received list had no redeem action, so a recipient saw "Sent", an unchanged balance and no way to claim the gift. | The page reads `?code=`, previews the gift and redeems it; `POST /api/gifts/:id/redeem` redeems a gift addressed to the signed-in recipient from the list. Both share one atomic `redeemGiftRecord` helper, and gifts sent to a future sign-up are claimed at login. |
| Dev stack restarted mid-job | `node --watch` on Windows watches `node_modules`, fired on unrelated package writes and abandoned transcriptions and exports, leaving them locked until the stale-lock window expired. | `scripts/dev-watch.js` watches only `server/src`, `worker/src` and `shared/src`, so a restart always corresponds to a source edit. |
| Production build shipped blank public pages | The prerender overwrote Vite's built HTML with a document pointing at `/src/main.jsx` (404 in production) and without the stylesheet link; it also rendered a spinner because the auth state started as "loading" and the server never runs effects. | The prerender injects the server-rendered fragment into the empty `#root` of the built document, the auth state is "not loading" when there is no `window`, and the build fails loudly if the bundle or the content is missing. `client/src/test/prerender.test.js` covers the guards. |
| Editor autosave failed on every video longer than five minutes | The duration cap was removed from upload/probe/billing, but the shared Zod schemas still capped caption, word, overlay and layout timestamps at `300000` ms. `PUT /api/projects/:id/editor` answered `400 VALIDATION_ERROR — Too big: expected number to be <=300000`, the editor showed "Save failed", and the error banner shifted the transcript under the pointer. | Timestamps now use `LIMITS.MAX_TIMELINE_MS` (a 24 hour sanity ceiling, not a duration cap), and the client's caption/word drag gestures clamp to the real video length. Verified live on a 19:55 project (800 captions, 3 878 words): the save answers `200`. Regression tests cover the schema, the overlay/layout payloads and the caption helpers. |
| Transcript jumped when a word was selected | Selecting a word mounted the "Words on screen in this template chunk" stepper above the transcript, pushing the list down 65 px (collapsing it to 7.5 px). The second click of "click a word again to edit it" landed on the `HIGHLIGHTED WORDS` label, and `dblclick` never opened the inline editor. | The stepper is always rendered (disabled with a reason when no word is selected), the tools/highlight strip is compacted into one scrolling row, and `.transcript-list` keeps a stable 132 px height. Verified in the browser: 0 px shift on selection and the inline editor opens. |
