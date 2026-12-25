# Auto Caption Studio · Phase 0 research

20 December 2026 · Public desktop study · Approval pending

## Decision for the editor

Build the first demonstration around **one editable transcript shown five ways**. Use a bottom active-word line, a single-word pop, a three-line emphasis layout, a one-second listing card and a clean boxed subtitle. Then test the same listing with subject occlusion when masks are available in Phase 6. This separates the two things that sell the reference effect: timing the number or headline to speech, and making it appear to occupy the scene.

The [supplied Reel](https://www.instagram.com/reel/Dg_szZISH4C/) shows a persistent headline behind the presenter while a separate line changes across her dress. A single global position, a single current word or a template-wide behind switch would lose that relationship. Store **independent display intervals and depth on spans**. Let a price persist through several spoken words without changing the transcript or the subtitle file.

### How to read the evidence

- **Observed** means visible on the public page, in a rendered element, in a browser response or in a frame. **Published** means described by the vendor. **Proposed** means an original starting point to test.
- Playwright drove a fresh Chrome session at 1400 × 900. Inspected the rendered HTML, computed text styles, video sources, animation names, resource types and responses during page loads, scrolling, category changes and style clicks. For the series of linked detail pages, skipped images, fonts and media after inspecting the main previews. No account, upload, payment, private endpoint replay or editor access. No vendor code, media or fonts are included.
- The catalogues below record separate **public surfaces**. Counts can overlap. A dash means unavailable from that source. For every vendor row, any unlisted font size, stroke, shadow, active state, line count, timing, easing, transition or layer is **unknown**. A movie does not disclose its animation curves. Page keyframes and marketing font files do not identify the production renderer. No observed request supplied a transcription, word array, complete animation preset or identifiable caption Lottie composition. No reliable attribution to GSAP, Framer Motion, WebGL or a specific server compositor.
- The editable libraries behind sign-in remain unverified. A complete private catalogue or exact timing for every effect would require a permitted demonstration or owner-provided exports. Do not fill those fields with proposed values.

## Four public entry points

### 1 · [Captions home](https://captions.ai/home)

**Observed.** Signed-out navigation landed at [the public redirect](https://captions.ai/?redirectTo=%2Fhome). This is a creative-agent pitch. The example asks for a short edit, reviews a plan and cost, approves work, then reviews or requests changes. The page offers login and signup. No public style picker or named caption inventory appeared there.

**Published editing path.** The [caption guide](https://captions.ai/help/guides/creators/add-captions) describes importing footage, specifying speech and optional translation languages, generating text, correcting words and dragging timing handles. Preview a global style, change size, font, background, location and word emphasis, optionally keyframe positions, then export with captions burned in. The [keyword guide](https://captions.ai/help/guides/engagement/highlight-keywords) distinguishes automatic current-word color, enlargement and backing box from manual supersizing, individual weight/color/size changes and editable emoji suggestions. This is the public effect inventory supported by those guides. The agent page does not establish availability of each control on desktop.

**Inspection.** 36 video elements, 184 SVGs and no canvas at the snapshot. HTML headings, CSS transitions and named page animations including examples-fill and usecases-beat coexist with MP4 examples such as /_astro/winter.…mp4. WOFF2 requests under /_astro/ included DM Serif Display 400, Cormorant 500 italic, Saira 800/900, Inter Tight 700 and Luxurious Script. An initialization fetch returned JSON. No caption-generation request during public browsing.

### 2 · [Moonshot library](https://makemoonshot.co/caption-templates)

**Observed.** Browse by purpose, view an example, open a detail sheet, then carry a selection into upload. Eclipse links to [its detail page](https://makemoonshot.co/caption-templates/ca-split) and a [preselected uploader](https://makemoonshot.co/?template=ca-split#upload). The landing page advertises 364 active styles, 15 families and 127 footage previews. The linked grid yielded 14 headings and 127 entries. Preview and export eligibility differ by style. [Agent Story](https://makemoonshot.co/caption-templates/agent-story) identifies a paid export and AI processing. Continue through the Studio workflow below.

**Inspection.** Initial hero used one video, no canvas, 19 SVGs. Scrolling revealed the card links. The hero requested an MP4 from cdn.kaizynn.com under /moonshot/landing/behind/ca-split-… and Inter and Instrument Serif WOFF2 from fonts.gstatic.com. Session status and logging sampling returned JSON. Public detail pages expose formatted fields as HTML. No corresponding standalone preset JSON or timed transcript appeared. Do not treat a URL slug as a rendering contract.

### 3 · [Moonshot uploader](https://makemoonshot.co/)

**Observed.** Drop video or audio, choose a style, set writing system, select Video or SRT, then Create video. The picker can precede recognition. The homepage separately advertised 391 styles. Category visits produced the inventory below, including format choices and repeats. Counts are not interchangeable.

**Published.** The [graphics workflow](https://makemoonshot.co/motion-graphics) describes recognition at word resolution, then adding a suggested graphic at a sentence, confirming numerical data, trimming or moving it and exporting. The homepage also advertises cutaways, zooms, effects audio, music and audio cleanup. [Agent Story](https://makemoonshot.co/caption-templates/agent-story) combines an emphasized headline, outlined figures, icon glow and smaller speech text. Confirm prices and addresses before export.

**Inspection.** Four video elements, two canvases and 48 SVGs initially. Some buttons contain layered DOM glyphs. Ghost showed an orange stroke around a transparent fill, while Twin Weight used contrasting type weights. Sampled leaves often reported no CSS animation and zero transition time. Ancestor transforms and script-driven updates remain possible. A canvas count cannot establish how a given glyph was drawn. CDNs served Poppins, Black Han Sans, Bangers, Archivo Black, Playfair Display, Bebas Neue and other WOFF2 files plus material WebP resources such as satin and raised lettering. Session and sampling JSON appeared again. No observed timing payload.

### 4 · [WhiteStair](https://whitestair.com/)

**Observed.** A comparison pairs an original clip with a selected style. Thirteen demo buttons and 26 example labels appeared. Selecting Sliding Highlight changed the demo to /caption-previews/demo/dynamic-sliding-highlight-normal.mp4 beside /sample_video.mp4. A separate English card used /caption-previews/cards/english/ with the same basename. The initial page contained 29 videos, nine SVGs and no canvas. CSS float, orbit and scroll animations belong to the page. Montserrat WOFF2 came from Google Fonts. The comparison uses pre-rendered playback. Its appearance alone cannot establish live text rendering.

**Published.** [How to use](https://whitestair.com/how-to-use) describes Google sign-in, Create, upload up to five minutes and 1 GB, choose spoken and output languages including Romanized output, generate, apply styles by segment, correct words, timing and appearance, add graphics or sound and download at 1080p or 4K. The landing page advertises depth on selected plans. These limits and entitlements are vendor examples.

**Network.** [Caption manifest](https://whitestair.com/caption-previews/manifest.json) contains a generation date, languages with id/label/sub, cards with id/name/mode/video and demos with id/name/mode. Classic had a false video flag despite an MP4 preview. [Other previews](https://whitestair.com/template-previews/manifest.json) group motion, bg and fx under a date. Entries include id, label, src and sometimes frame and poster. Observed square and reel formats, JPEG posters and MP4 paths. Both manifests reported 2026-12-13. These describe previews. Neither supplies editable word ranges, font metrics or motion curves. A currency JSON request and analytics were also visible.

## Reel · frame review

Playwright inspected the public video at about 28.43 s. Browser-decoded frames were sampled at 30 positions per second, resized to 135 × 240 and piped into FFmpeg to extract 18 sequential contact sheets. Reviewed all 853 sample positions, including the detailed transition around 20–22 s. A second pass over live playback yielded 819 presented frames. Numbers below are zero-based **sample indices**, not a guarantee of unique encoded frames. The nested screen was filmed at an angle, with changing exposure, camera shake and cuts. Timing refers to this Reel, not a clean export or the speech of the person on the laptop.

| Samples | Seconds approx. | Visible behavior and design implication |
|---|---|---|
| 0–87 | 0–2.93 | White bold serif-like hook on two fitted black strips, centered near the upper tenth, five words then one plus emoji. Steady hold, hard scene change. No visible karaoke. |
| 88–156 | 2.93–5.23 | Cut to laptop. Large pale-yellow rounded lowercase “buyer” above a walking presenter. Smaller light text lower down. The word holds as the phone camera moves. Do not synthesize the camera shake as a caption bounce. |
| 157–283 | 5.23–9.47 | Headline clears, another yellow word appears around 6 s, white lettering follows on a brighter shot. Contrast drops against the window. A dark edge or adaptive backing would help. |
| 284–~435 | 9.47–14.53 | Site walkthrough, animated headline and file selection. This interval illustrates workflow, not the cadence of a spoken caption. |
| ~436–589 | 14.53–19.67 | Gallery browsing and property-style thumbnails. No confirmed identity for the selected preset. |
| ~590–609 | 19.67–20.33 | White short centered grouping above the head, two lines. The underlying shot cuts near sample 607. |
| 610–620 | 20.33–20.70 | Clear interval before the next graphic. Keep silence and gaps representable. |
| ~621–630 | 20.70–21.03 | A wide warm-gold slanted high-contrast serif word rises into place, partially hidden by the presenter. Small white text sits above. The hero occupies most of the inner portrait width. Apparent settle about 0.3 s. |
| ~631–643 | 21.03–21.47 | Gold headline holds behind the head. A small white line appears across the dress around 21.3 s. Separate foreground cue and persistent background title. |
| ~644–693 | 21.47–23.13 | Lower yellow emphasis joins the smaller line. Upper lettering changes while the foreground remains readable. Cut back to host near 23.1 s. |
| ~694–852 | 23.13–28.43 | Talking head without the opening label. No obligation to fill every frame. |

The silhouette interrupting the gold letters supports an occlusion interpretation. It does not identify the segmentation model. Neither a universal one-second preset nor a particular spring curve can be inferred. For a controlled comparison, hold a single numeric fact for 30 frames at 30 fps, enter over five, stay for 22 and leave over three. For the layered variant allow the hero to span successive one-second beats. Do not break a currency symbol, number and unit across beats.

## Original design targets for later phases

These 24 recipes are **proposals**, not measurements or vendor template files. Values are for 1080 × 1920, centered at 72% height unless specified. Scale against the shorter edge, wrap by measured glyph width and reduce type within limits before overflow. W = white, K = #101014, Y = #FFE054, G = #BCFF52, C = #57E7FF, P = #FF8CBC. Stroke in pixels against K. S = black 65% shadow at 0/5 with 12 blur, H = solid 0/6 offset, N = none. Glow uses accent at 65% with 18 blur. Layout = maximum words per line × lines. Type weight 700 unless specified. Check [font licensing](https://developers.google.com/fonts/faq) and retain the specific license for every pinned release. Only adopt freely licensed builds. Vendor CDN files, unnamed faces, material textures, sound, illustrations, logos and footage are excluded.

| Working name | Type / px | Fill → accent | Stroke / shadow | Layout | Entry / exit ms | Trigger and behavior |
|---|---|---|---|---|---|---|
| Read Along | Inter 64 | W → Y | 4 S | 4×2 | fade 90 / fade 80 | Current word switches color for its interval |
| Beat | Anton 148 | W → G | 6 H | 1×1 | pop 140 / cut | Replace at onset, accent stressed words |
| Lead Line | Montserrat 800 76 | W → C | 3 S | 3×2 | rise 160 / fade 90 | Hold group, key token grows 1.3× |
| Listing | Poppins 800 110 | Y → W | 5 S | 2×2 | rise 167 / fade 100 | 1 s card on a fact, unit stays with number |
| Quiet Box | Inter 56 | W on K | 0 N | 5×2 | fade 100 / fade 100 | Phrase hold, no word change |
| Skyline | Playfair Display italic 162 | Y → W | 2 S | 1×1 + 3×1 | rise 300 / cut | Hero behind at 30%, foreground advances by phrase |
| Open House | Poppins 96 | W → Y | 4 S | 2×1 + 2×1 | scale 180 / fade 100 | Price behind, active unit in front |
| Margin | Inter 500 52 | W | 0 S | 5×2 | fade 120 / fade 100 | Static clause at 80% |
| Tube | Barlow Condensed 92 | W → C | 2 glow | 2×2 | glow 140 / fade 120 | Glow follows word |
| Wire | Anton 110 | clear → W | 4 white N | 3×1 | wipe 120 / cut | Outline fills progressively with speech |
| Sunset | Montserrat 900 84 | Y to P gradient | 3 S | 2×2 | scale 150 / fade 120 | Highlight only key word with gradient |
| Side Note | Caveat 90 | W → Y | 2 S | 3×2 | wipe 220 / fade 100 | Handwritten accent reveals on onset |
| Track | Inter 68 | K on W → G | 0 N | 4×1 | slide 120 / cut | Backing pill moves between word bounds |
| Underline | Inter 62 | W → C | 2 S | 4×2 | wipe 100 / fade 80 | Underline grows through active interval |
| Focus Pull | Poppins 78 | W → Y | 0 S | 3×1 | blur 140 / fade 100 | Future words soften 4 px, current sharp |
| Stamp | Anton 118 | K on Y | 0 H | 2×1 | pop 130 / cut | Key beat shakes ±3 px for 90 ms |
| Build | Inter 74 | W → P | 3 S | 3×2 | rise 110 / cut | Accumulate words at their own onsets |
| Column | Playfair Display 98 | W → G | 1 S | 2×3 | slide 180 / fade 100 | Middle line 1.4×, others static |
| Cursor | Roboto Mono 60 | W → G | 0 S | 4×2 | type 180 / cut | Reveal graphemes inside word interval |
| Ticket | Poppins 64 | K on W → Y | 0 H | 2×2 | slide 150 / slide 90 | Alternate colored labels by phrase |
| Dialogue | Noto Sans 64 | W → C | 3 S | 4×2 | fade 90 / fade 90 | Speaker color by turn, manual assignment |
| Bilingual | Noto Sans Devanagari 68 | W → Y | 2 S | 3×2 | rise 150 / cut | Script-aware runs, active word tint |
| Depth Echo | Anton 152 | clear → G | 4 white S | 1×1 + 2×1 | scale 170 / fade 120 | Outline behind, synchronized solid echo in front |
| Pull Quote | Playfair Display 78 | W on K | 0 N | 5×2 | fade 100 / cut | Static top strips at 15%, optional emoji |

Fade, wipe and type use linear progress. Motion enters with cubic ease-out and exits with cubic ease-in. Pop scales 0.82 → 1.09 → 1 at 0/65/100% with ease-out per segment. Rise travels 0.35 em, slide 0.6 em, scale starts at 90%. Cut takes zero frames. Clamp transitions to available duration. Use absolute frame time, half-open word intervals and no accumulating timer. These recipes cover caption behaviors. Full automatic film editing, camera tracking, texture simulation, music synchronization, stock cutaways and general graphics libraries are distinct features requiring scope and rights decisions.

## Architecture recommendation and risks

1. **Editor.** Next.js App Router, TypeScript and Tailwind. Supabase Auth with email and Google, Postgres via Prisma. Keep an immutable original transcript, current edits, stable word IDs, language/script, optional confidence, explicit line breaks, separate emphasis and depth, and presentation spans. Refer to words by ID through split/merge. A versioned data schema should validate allowed fonts, layout, fills, stroke, shadow, animation, background, highlight and overrides. Reject arbitrary executable expressions and external assets.
2. **Preview and export.** Share one deterministic Remotion composition between Player and a pinned Chromium render worker. Preload identical local font releases, measure shaped text, seed any randomness and freeze a project revision per render. Use inexpensive original hover loops. Check [Remotion terms](https://www.remotion.dev/docs/terms) for client and hosted product before commitment. Budget rendering separately. Preview parity needs golden-frame tests at cue boundaries, especially for emoji, ligatures, Indic scripts and variable frame rate.
3. **Jobs.** Signed direct uploads to private R2 or S3. Enforce ownership on every read, job and download. Inspect actual streams in a resource-limited isolated FFmpeg worker, reject malformed, oversized or overlong files, normalize rotation and timestamps, extract audio and a proxy. BullMQ and Redis handle transcription, optional masks and rendering with durable Postgres status, retry limits and progress. Use short-lived read access, server-only credentials, retention/deletion rules and provider consent. Rate limit by account and IP.
4. **Speech.** Keep the provider undecided. Normalize text, start and end in seconds, and nullable confidence. Validate gaps, overlaps, punctuation and out-of-range times. Compare word-boundary error, Hindi/English code switching, number accuracy, turnaround and price on authorized samples. Export SRT/VTT from edited speech cues, excluding decorative repeats. Offer MP4 at 720/1080 short-edge sizes in vertical, square and landscape framing.
5. **Depth.** Original → rear spans → original masked by person alpha → front spans. Test a person segmenter against a higher-quality matting option for hair, hands, motion blur, multiple people and scene cuts. Check model and weight rights separately. Cache by tenant, media hash, decoding timeline, model version and mask settings. Apply identical crop and frame transforms. Reset smoothing at cuts. Offer all-front fallback with explicit notice on low confidence or missing masks.
6. **Coins.** Configurable signup grant of 10 once per account. Quote before enqueue. Atomically check funds and append the charge when a job starts. Use unique job/event keys, a durable dispatch record and compensating refund once on terminal failure. Retry without charging again. Record user, delta, reason, job and time. Test simultaneous jobs, repeated callbacks, failed dispatch and grants. Restrict admin grants and usage views by role. Leave payment integration inactive.
7. **Validation.** Test schema migrations, invalid ranges, fast speech, long prices, mask alignment, private-object access and interrupted renders. Compare smartphone readability and preview/export frames at each aspect ratio. Include Docker Compose, environment sample, setup and template authoring guidance in implementation phases.

**Open decisions.** Is the segmentation surcharge per started minute, per video, or once per newly computed mask? How should partial minutes round? Which languages, upload limits and retention period should launch with the app? Is camera-tracked 3D or automatic scene editing in scope beyond caption templates? Provider choice can wait until Phase 3.

**Approval gate.** No app code or scaffolding. Read this Markdown directly. After approval, Phase 1 produces the architecture document, database design and folder plan for separate sign-off.


## Appendix A · Moonshot detail sheets

[Library index](https://makemoonshot.co/caption-templates). Each name links to its source. Font names and colors are published specifications. Limit is maximum words per line. Depth is the comparison table’s behind-person flag. Trigger summarizes the published spoken-word behavior. Static refers to emphasis, not to all motion.

### AI Edits

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Blackboard](https://makemoonshot.co/caption-templates/chalk) | Gloria Hallelujah | #FFD400 | 4 | active backing | Yes |
| [Marginalia](https://makemoonshot.co/caption-templates/sketch) | Varies by scene | — | — | static | Yes |
| [Kraft](https://makemoonshot.co/caption-templates/paper) | Poppins Bold | #2D2622 #C65A3A | 4 | active box | Yes |
| [Matinee](https://makemoonshot.co/caption-templates/elevate) | Instrument Serif | #FFFFFF | 5 | static | No |
| [Refract](https://makemoonshot.co/caption-templates/prism) | Inter Regular | #FFFFFF | 5 | static | Yes |
| [Petal](https://makemoonshot.co/caption-templates/bloom) | Varies by scene | — | — | static | No |
| [Boldface](https://makemoonshot.co/caption-templates/stack) | Poppins Bold | #FFFFFF | 3 | active backing | Yes |
| [Gallery](https://makemoonshot.co/caption-templates/align) | Varies by scene | — | — | active box | No |
| [Dossier](https://makemoonshot.co/caption-templates/archive) | Bebas Neue | #FFFFFF | 3 | outline to fill | No |
| [Schematic](https://makemoonshot.co/caption-templates/blueprint) | Inter Bold | #FFFFFF | 3 | static | Yes |
| [Daydream](https://makemoonshot.co/caption-templates/zine) | Varies by scene | — | — | static | No |
| [Notes](https://makemoonshot.co/caption-templates/notes) | Inter Medium | #FFFFFF #FFE15A | 4 | active backing | No |
| [Darkroom](https://makemoonshot.co/caption-templates/darkroom) | Varies by scene | — | — | static | No |
| [Riso](https://makemoonshot.co/caption-templates/riso) | Anton | #FFFFFF | 3 | static | No |
| [B-Side](https://makemoonshot.co/caption-templates/vinyl) | Varies by scene | — | — | active box | No |
| [Overclock](https://makemoonshot.co/caption-templates/overclock) | Inter Bold | #FFFFFF | 4 | static | Yes |
| [Feed](https://makemoonshot.co/caption-templates/feed) | Roboto Condensed | #FFFFFF | 6 | static | No |
| [Arcade](https://makemoonshot.co/caption-templates/arcade) | Moonshot Aura | #FFFFFF | 2 | static | No |
| [Afterglow](https://makemoonshot.co/caption-templates/afterglow) | Montserrat Black | #FFFFFF | 3 | static | Yes |
| [Masthead](https://makemoonshot.co/caption-templates/masthead) | Instrument Sans | #FFFFFF | 4 | static | No |
| [Editorial Grain](https://makemoonshot.co/caption-templates/editorial-grain) | Instrument Serif | #1A1A1A #C2412D | 7 | static | Yes |
| [Pop Bold](https://makemoonshot.co/caption-templates/pop-bold) | Bricolage Grotesque | #111111 | 4 | static | No |
| [Cool Girl](https://makemoonshot.co/caption-templates/cool-girl) | Inter Tight SemiBold | #FFF3A8 #FFD6E0 | 5 | static | Yes |
| [Bobblehead](https://makemoonshot.co/caption-templates/bobblehead) | Inter Black | #FFFFFF | 1 | static | No |
| [Slab](https://makemoonshot.co/caption-templates/slab) | Instrument Sans | #F6EBC8 | 3 | active box | Yes |
| [Moments Glass](https://makemoonshot.co/caption-templates/moments-glass) | Inter Bold | #1D1D1F | 4 | active box | Yes |
| [Moments Grain](https://makemoonshot.co/caption-templates/moments-grain) | Instrument Serif | #1A1A1A #C2412D | 4 | active box | Yes |
| [Moments Pop](https://makemoonshot.co/caption-templates/moments-pop) | Bricolage Grotesque | #FFFFFF #C6FF3D | 4 | active tint | Yes |
| [Studio](https://makemoonshot.co/caption-templates/studio) | Montserrat ExtraBold | #F7F4EE | 3 | static | Yes |
| [Podcast Cutout](https://makemoonshot.co/caption-templates/podcast-cutout) | Oswald Bold | #FFFFFF | 3 | static | Yes |
| [Explainer](https://makemoonshot.co/caption-templates/explainer) | Inter Tight SemiBold | #F2EFE8 | 1 | static | No |
| [Grid Notes](https://makemoonshot.co/caption-templates/grid-notes) | Unna | #F6EEDF | 4 | static | Yes |
| [Moodboard](https://makemoonshot.co/caption-templates/moodboard) | Inter Bold | #FFFFFF | 3 | static | Yes |
| [Keepsake](https://makemoonshot.co/caption-templates/keepsake) | Inter Tight ExtraBold | #2A2321 #7A1E2C | 4 | static | Yes |
| [Vox Style Animation](https://makemoonshot.co/caption-templates/paste-up) | Oswald Bold | #ECE6D8 #F5D33A | 3 | active box | Yes |
| [Word Cut](https://makemoonshot.co/caption-templates/word-cut) | Montserrat Black + Anton | #FFFFFF | 4 | static | No |
| [Interview Doc](https://makemoonshot.co/caption-templates/interview-doc) | Inter Tight SemiBold | #FFFFFF | 5 | static | Yes |
| [Video Game](https://makemoonshot.co/caption-templates/video-game) | Moonshot Pixel Bold | #FFFFFF #FFCB3D | 3 | static | Yes |
| [Paper Hook](https://makemoonshot.co/caption-templates/paper-hook) | Nunito Black | #1E2A47 #C8352B | 4 | active box | Yes |
| [News Channel](https://makemoonshot.co/caption-templates/news-channel) | Cousine Bold | #FFFFFF | 4 | active box | No |
| [Movie Trailer](https://makemoonshot.co/caption-templates/movie-trailer) | Libre Baskerville | #F3EEE4 | 4 | static | No |
| [Silent Film](https://makemoonshot.co/caption-templates/silent-film) | Playfair Display | #EFE6D2 | 5 | active box | No |
| [Cartoon](https://makemoonshot.co/caption-templates/cartoon) | Fredoka One | #FFFFFF #FFD23F | 3 | bounce | No |
| [Task Day](https://makemoonshot.co/caption-templates/task-day) | Montserrat ExtraBold | #FFFFFF #FFE500 | 3 | active backing | No |
| [Doodle Room](https://makemoonshot.co/caption-templates/doodle-room) | Nunito Black | #FFFFFF #FFD23F | 4 | static | No |
| [Cutout Board](https://makemoonshot.co/caption-templates/cutout-board) | Instrument Serif + BBH Bartle | #FFFFFF #171816 | 4 | static | Yes |

### Real Estate

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Agent Story](https://makemoonshot.co/caption-templates/agent-story) | Poppins Bold | #FFFFFF #F1F66F | 16 | static | Yes |
| [Number Story](https://makemoonshot.co/caption-templates/reach-counter) | Poppins Bold + Roboto | #FFFFFF #EC00B5 | 16 | static | Yes |
| [Gradient Estate](https://makemoonshot.co/caption-templates/magenta-estate) | Poppins Bold | #FFFFFF #EC00B5 | 16 | static | Yes |
| [Dimension Story](https://makemoonshot.co/caption-templates/dimension-story) | Poppins Bold | #FFFFFF #EC00B5 | 16 | static | Yes |
| [Estate Stack](https://makemoonshot.co/caption-templates/estate-stack) | Poppins Bold | #FFFFFF #E0782C | 6 | static | Yes |
| [Estate Glide](https://makemoonshot.co/caption-templates/estate-glide) | Poppins Bold | #FFFFFF | 5 | static | Yes |
| [Estate Hook](https://makemoonshot.co/caption-templates/estate-hook) | Poppins Bold | #FFFFFF | 5 | static | Yes |
| [Rise Up](https://makemoonshot.co/caption-templates/pack-rise-up) | Inter Bold | #FFFFFF #FFFF1E | 9 | static | Yes |
| [Soft Stack](https://makemoonshot.co/caption-templates/pack-soft-stack) | Inter Bold | #FFFFFF | 6 | static | Yes |
| [Studio Switch](https://makemoonshot.co/caption-templates/pack-studio-switch) | Inter Bold | #FFFFFF | 6 | static | Yes |
| [Big Figure](https://makemoonshot.co/caption-templates/pack-big-figure) | Inter Bold | #FFFFFF #FCFC06 | 6 | static | No |
| [Colour Stack](https://makemoonshot.co/caption-templates/pack-colour-stack) | Inter Bold | #FFFFFF #DA9100 | 8 | static | Yes |
| [Poster Italic](https://makemoonshot.co/caption-templates/pack-poster-italic) | Inter Bold | #FFFFFF | 5 | static | No |

### Spatial

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Spatial Red](https://makemoonshot.co/caption-templates/spatial-red) | Inter Medium + Anton | #FFF8EE #B90000 | 3 | static | Yes |
| [Spatial Yellow](https://makemoonshot.co/caption-templates/spatial-yellow) | Inter Black | #FFFFFF #FFE000 | 3 | static | Yes |
| [Spatial White](https://makemoonshot.co/caption-templates/spatial-white) | Inter Bold | #F6EDE2 #D00A07 | 3 | static | Yes |
| [Spatial Orbit](https://makemoonshot.co/caption-templates/spatial-orbit) | Inter Tight ExtraBold | #FFFFFF #6A97F0 | 4 | static | Yes |
| [Spatial Stretch](https://makemoonshot.co/caption-templates/spatial-stretch) | Montserrat Black + Anton | #FFFFFF #E3262B | 3 | static | Yes |
| [Wall Projection](https://makemoonshot.co/caption-templates/spatial-wall) | Varies by scene | — | — | static | Yes |

### Trends

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Starry night](https://makemoonshot.co/caption-templates/starry-night) | Anton | #FFCE3A | 8 | static | No |

### Behind the Person

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Gatekeep](https://makemoonshot.co/caption-templates/ca-red) | Montserrat Bold + Kaushan Script | #FFFFFF #2742C4 | 4 | active tint | Yes |
| [Retro Cut](https://makemoonshot.co/caption-templates/ca-yellow) | Special Elite + Press Start 2P | #F6EFE2 #F25FA0 | 4 | active tint | Yes |
| [Sticker](https://makemoonshot.co/caption-templates/ca-editorial) | Montserrat Bold + Luckiest Guy | #FFF1DC #FF6A2B | 4 | active tint | Yes |
| [Calligraph](https://makemoonshot.co/caption-templates/ca-blue) | Montserrat ExtraBold + Great Vibes | #EAF0FF #2B53D4 | 4 | active tint | Yes |
| [Soundwave](https://makemoonshot.co/caption-templates/ca-mix) | Poppins Bold + Bagel Fat One | #FBF4E4 #6E7B2E | 4 | active tint | Yes |
| [Signal](https://makemoonshot.co/caption-templates/ca-neon) | Inter Bold + Inter Black | #FFFFFF #A8FF1A | 4 | active tint | Yes |
| [Kumar](https://makemoonshot.co/caption-templates/kumar) | Poppins Medium + Playfair Display Black | #FFFFFF #E2382A | 4 | active tint | Yes |
| [Deep Focus](https://makemoonshot.co/caption-templates/depth) | Anton | #FFFFFF | 2 | static | Yes |
| [Eclipse](https://makemoonshot.co/caption-templates/ca-split) | Montserrat Bold + Anton | #FFFFFF #FFE500 | 4 | active backing | Yes |
| [Sprayline](https://makemoonshot.co/caption-templates/ca-sprayline) | Instrument Serif + Rubik Spray Paint | #FFFFFF #FF0503 | 4 | active tint | Yes |
| [Golden Hour](https://makemoonshot.co/caption-templates/ca-golden-hour) | Gloock | #FFF18F | 3 | active tint | Yes |
| [Ghostline](https://makemoonshot.co/caption-templates/ca-ghostline) | Archivo Black | #FFFFFF | 3 | static | Yes |
| [Lime Swipe](https://makemoonshot.co/caption-templates/ca-acid-slide) | Inter Regular + Inter Medium | #FFFFFF #121212 | 4 | active backing | Yes |
| [Monument](https://makemoonshot.co/caption-templates/ca-monument) | Gloria Hallelujah + Anton | #FFFFFF #96FF1A | 4 | active tint | Yes |
| [Sunburst](https://makemoonshot.co/caption-templates/ca-sunburst) | Unna + Anton | #FFF600 | 4 | active tint | Yes |
| [Crimson](https://makemoonshot.co/caption-templates/ca-crimson) | Instrument Serif | #EEEEEE #E50914 | 4 | active tint | Yes |
| [Tall Bevel](https://makemoonshot.co/caption-templates/ca-tall-bevel) | Inter Tight SemiBold | #FFFFFF #F03E2C | 5 | static | Yes |
| [Pastel Fisheye](https://makemoonshot.co/caption-templates/pastel-lens) | Instrument Serif | #FFF3A8 | 4 | static | No |

### Playful

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Cutout](https://makemoonshot.co/caption-templates/ca-cutout) | Archivo Black | #FFFFFF | 4 | static | No |
| [Blush Lab](https://makemoonshot.co/caption-templates/blush-lab) | Inter Bold + Inter Black | #F7B8D2 #FFFFFF | 8 | static | No |
| [Butter](https://makemoonshot.co/caption-templates/play-butter) | Inter Bold + Poppins Bold | #FFFFFF #F6FBC5 | 3 | static | Yes |
| [Pop Off](https://makemoonshot.co/caption-templates/play-moxie) | Inter Black | #FFFFFF #E3FC3E | 4 | static | Yes |
| [Ribbon](https://makemoonshot.co/caption-templates/play-curve) | Montserrat Bold + Abril Fatface | #FFFFFF #FFE451 | 4 | static | Yes |
| [Cursive](https://makemoonshot.co/caption-templates/play-cursive) | Montserrat ExtraBold | #FFFFFF #F4F1BE | 3 | static | Yes |

### Multiline

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Focusline](https://makemoonshot.co/caption-templates/ca-focusline) | Inter Regular + Inter Black | #F3F0EA #9BCDD0 | 7 | static | Yes |
| [Fireline](https://makemoonshot.co/caption-templates/ca-fireline) | Just Me Again Down Here + BBH Bartle | #FFFFFF #FFC200 | 2 | active tint | No |
| [Moonbeam](https://makemoonshot.co/caption-templates/ml-halo) | Inter Bold + Archivo Black | #67E8F9 | 4 | static | No |
| [Supernova](https://makemoonshot.co/caption-templates/ml-illusion) | Instrument Sans + Archivo Black | #FFFFFF | 6 | static | No |
| [Gold Centre](https://makemoonshot.co/caption-templates/ml-masala) | Montserrat Bold + Black Han Sans | #FFD84D | 6 | static | No |
| [Blue Muse](https://makemoonshot.co/caption-templates/ml-aura) | Playfair Display + Moonshot Aura | #FFFFFF #7FD3FF | 4 | static | No |
| [Diagonal](https://makemoonshot.co/caption-templates/ml-swiss) | Inter Black | #FFFFFF #F5D300 | 4 | static | No |
| [Red Shift](https://makemoonshot.co/caption-templates/ml-redline) | Instrument Sans + Anton | #F43F4A | 6 | static | No |
| [Margin Note](https://makemoonshot.co/caption-templates/ml-scribble) | Caveat Bold + Caveat Brush | #F8EDE2 #FFE08A | 6 | static | No |
| [Wiggle Word](https://makemoonshot.co/caption-templates/ml-wiggle) | Poppins Bold | #FFFFFF #F5EAD3 | 5 | static | No |
| [Headliner](https://makemoonshot.co/caption-templates/ml-blockbuster) | Dancing Script + Anton | #FFFFFF #D53E3E | 4 | static | No |

### Dynamic

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Inception](https://makemoonshot.co/caption-templates/dyn-stretch) | Anton | #D2D2D2 #FFFFFF | 1 | static | No |
| [Linen](https://makemoonshot.co/caption-templates/dyn-linen) | Bricolage Grotesque | #FFFFFF | 5 | static | No |
| [Quill](https://makemoonshot.co/caption-templates/dyn-quill) | Inter Regular + Ballet | #FFFFFF | 4 | static | No |
| [Storyline](https://makemoonshot.co/caption-templates/dyn-storyline) | Inter Regular + Playfair Display | #F5F0D0 | 3 | static | No |
| [Glide](https://makemoonshot.co/caption-templates/dyn-glide) | Inter Regular + Pinyon Script | #FFFFFF #DFFF35 | 3 | static | No |
| [Wiggle](https://makemoonshot.co/caption-templates/dyn-wiggle) | Lacquer | #FFFFFF #FFD700 | 3 | active tint | No |
| [Bubble Pop](https://makemoonshot.co/caption-templates/bubble-pop) | Fredoka One | #FFFFFF #FFD23F | 3 | bounce | No |
| [Word Stack](https://makemoonshot.co/caption-templates/word-stack) | Montserrat Black + Anton | #FFFFFF | 4 | static | No |

### Creators

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Beast Mode](https://makemoonshot.co/caption-templates/beast-mode) | Luckiest Guy | #FFFFFF #3DFF7C | 2 | neon glow | No |
| [Karaoke](https://makemoonshot.co/caption-templates/karaoke-bar) | Black Han Sans | #FFFFFF #FFE500 | 4 | timed color wipe | No |

### Editorial

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Aura](https://makemoonshot.co/caption-templates/aura) | Instrument Serif + Archivo Black | #FFFFFF #7FD3FF | 4 | active tint | Yes |
| [Serif Glint](https://makemoonshot.co/caption-templates/delhi) | Instrument Sans + Instrument Serif | #FFFFFF | 4 | static | No |
| [Soft Script](https://makemoonshot.co/caption-templates/soft-script) | Open Sans + Playfair Display | #FFFFFF | 5 | static | No |
| [Swiss](https://makemoonshot.co/caption-templates/swiss) | Inter Black | #FFFFFF #F5D300 | 4 | static | No |
| [Masala](https://makemoonshot.co/caption-templates/masala) | Montserrat Bold + Archivo Black | #FFFFFF #FFD700 | 4 | active tint | Yes |
| [Chrome](https://makemoonshot.co/caption-templates/chrome) | Black Han Sans | #FFFFFF | 3 | static | Yes |
| [Serif Quote](https://makemoonshot.co/caption-templates/serif-quote) | DM Serif Display | #FFFFFF #FFD9A8 | 5 | static | No |

### Neon & FX

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Frost Pill](https://makemoonshot.co/caption-templates/liquid-glass) | Instrument Sans | #FFFFFF | 5 | active box | No |

### Desi

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Desi Bold](https://makemoonshot.co/caption-templates/desi-bold) | Baloo 2 ExtraBold | #FFFFFF #FFE14F | 4 | active tint | Yes |
| [Dhamaka](https://makemoonshot.co/caption-templates/tabahi) | Baloo 2 ExtraBold + Anton | #FFFFFF | 4 | static | No |

### Social

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Floodlight](https://makemoonshot.co/caption-templates/social-yellow) | Montserrat ExtraBold | #FFFFFF #FFE500 | 3 | active backing | No |
| [Pink Neon](https://makemoonshot.co/caption-templates/social-glow) | Montserrat ExtraBold | #FFFFFF | 3 | static | No |

### Retro

| Name | Typeface | Palette | Limit | Trigger | Depth |
|---|---|---|---|---|---|
| [Flashbulb](https://makemoonshot.co/caption-templates/retro-pop) | Montserrat ExtraBold | #FFE500 | 3 | static | No |
| [Filmstrip](https://makemoonshot.co/caption-templates/retro-yellow-word) | Montserrat ExtraBold | #FFFFFF #FFE500 | 5 | active box | No |
| [Dolly](https://makemoonshot.co/caption-templates/spring) | Montserrat ExtraBold | #FFFFFF #F6C65B | 2 | spring on onset | No |
| [Searchlight](https://makemoonshot.co/caption-templates/sweep) | Montserrat ExtraBold | #FFFFFF #D9FF2F | 4 | speech-led sweep | No |

## Appendix B · [Moonshot home](https://makemoonshot.co/)

373 distinct button labels across shelves, including nine viral formats. Repeated labels retained across categories. A linked detail sheet in Appendix A takes precedence over thumbnail typography.

**Popular** · Stamp Label, Dimension Story, Ghost, Satin Pillow, Fresh Lime, Big Figure, Poster Italic, Twin Weight, Spatial Stretch, News Channel, Sculpted Blue Fur, Word Stack

**Viral formats** · Top 5 countdown, Blind ranking, Tier list, Score out of 10, This or that, Would you rather, Cost receipt, Property tour labels, Fit check

**AI Edits** · Task Day, Word Cut, Vox Style Animation, Movie Trailer, Silent Film, Cartoon, Interview Doc, Video Game, News Channel, Paper Hook, Doodle Room, Grid Notes, Moodboard, Keepsake, Editorial Grain, Pop Bold, Cool Girl, Bobblehead, Slab, Moments Glass, Moments Grain, Moments Pop, Studio, Podcast Cutout, Explainer, Overclock, Feed, Arcade, Afterglow, Masthead, B-Side, Boldface, Petal, Refract, Matinee, Riso, Schematic, Darkroom, Kraft, Gallery, Dossier, Daydream, Notes, Marginalia, Blackboard, Cutout Board

**Real Estate** · Agent Story, Number Story, Gradient Estate, Dimension Story, Estate Stack, Estate Glide, Estate Hook, Rise Up, Soft Stack, Studio Switch, Big Figure, Colour Stack, Poster Italic, Luma Word, Amber Pass, Glass Headline

**Spatial** · Spatial Red, Spatial Yellow, Spatial White, Spatial Orbit, Spatial Stretch, Wall Projection

**Trends** · Starry night

**Behind the Person** · Sprayline, Golden Hour, Ghostline, Lime Swipe, Monument, Sunburst, Crimson, Gatekeep, Retro Cut, Sticker, Calligraph, Soundwave, Signal, Kumar, Deep Focus, Eclipse, Tall Bevel, Tailored Type, Purple Stack, Lime Depth, Pastel Fisheye

**Playful** · Blush Lab, Butter Hook, Cutout, Pink Notes, Sticker Stack, Pink Fur, Pink Plush, Sheep Bouclé, Raised Fur 3D, Sculpted Fur, Sculpted Plush, Sculpted Bouclé, Sculpted Blue Fur, Satin Pillow, Whipped Cream, Soft Fluffy, Butter, Pop Off, Ribbon, Cursive

**Multiline** · Fireline, Focusline, Moonbeam, Supernova, Gold Centre, Blue Muse, Diagonal, Red Shift, Margin Note, Wiggle Word, Headliner, Marquee, Ruby Rise, Twin Weight, Handwritten Note, Neon Circuit, Doodle Script, Orange Cut, Gold Punch, Violet Voice, Cream Focus, Lime Stack, Three Tier, Glow Number, Typewriter, Cascade, Serif Mix, Citrus Chrome, Ink Card, Mint Bounce, Story Notes, Amber Cast, Black Ink, Gold Settle, Stacked Notes, Floating Aside, Lime Impact, Ice Flicker, Pink Marker, Moonshot Signature, Tempting Swiss, Athelas Vanguard, Inter Times, Arial Epic, Shadow Balboa, Archivo Abril, Powder Stack, White Rise, Gold Slide

**Dynamic** · Inception, Linen, Quill, Storyline, Glide, Wiggle, Bubble Pop, Hero Orbit, Luma Word, Amber Pass, Glass Headline, Solar Stack, Scarlet Sweep, Blue Rebound, Word Balance, Serif Glow, Chrome Cascade, Neon Press, Power Drop, Wide Burst, Azure Slant, Blue Punch, Lime Label, Paper Stamp, Type Shuffle, Close Story, Signal Line, Gold Column, Spotlight Pop, Glide Box, Spring Build, Gravity Drop, Pace Size, Trail Bar, Word Reel, Redact Reveal, Beat Slam, Emoji Perch, Pull Back, Label Tape, Ink Stamp, Word Stack

**Creators** · Acid Lesson, Sketch Track, Hormozi, Aurora, Heatwave, Ultraviolet, Color Block, Loudline, Resolve, Property Pop, Footage Blend, Magenta Rise, Amber Cross, Red Editorial, Outline Reveal, Candy Pop, Paper Cut, Beast Mode, Study Pill, Old Money, Karaoke, Tracked, Ultraviolet Stack, Aurora Stack, Heatwave Stack, Gold Stack, Acid Stack, Chrome Stack, Italic Spark, Tall Shine, Deep Extrude, Neon Tube, Echo, Ghost, Script Over, Light Bar, Glitch, Glow Box, Two-Tone, Film Script, Focus Swoosh, Neon Ring, Chrome Quick, Label Pop, Watch Tag, Select Box, Soft Glow, Money Serif, Red Script, Lime Shine, Stamp Label, Script Swoosh, Block 3D, Old Glow, Neon Duo, Lumen, Impact Glow, Whip Italic, Gold Bloom, Lime Drop, Red Underline, Beam Duo, Gold Tower, Ember Punch, Red Rise, Sun Note, Violet Note, Shift Word, Fresh Lime, Gold Rush, Sky Word, Amber Sheen, Cyan Arcade, Sunset Wave, Clean Rise, Marker Glow, Green Card, Green Splash, Yellow Script, Blue Stack, Lime Word

**Editorial** · Slow Mornings, Still Time, Chapter 01, Wish Existed, Whimsical, Be Curious, Trailer, Intertitle, Typewritten, Serif super, Aura, Serif Glint, Soft Script, Swiss, Masala, Chrome, Serif Quote

**Neon & FX** · Frost Pill, Magenta Burn, Terminal, 8-Bit, Pixel Quest, Glitch Pop, Comic Burst

**Desi** · Desi Bold, Dhamaka

**Social** · Rose Flare, Clapboard, Parallax, Magenta Gel, Phosphor, Violet Slate, Daylight, Photon, Contour, Graphite, Greenscreen, Floodlight, Neon Reel, Violet Box, Halo, Pink Neon, Blackout, Tilt

**Speakers** · Anchor, Keyframe, Teleprompt, Newsroom, Penumbra, Softbox, Headline, Byline, Podcast Duo, Creator Badge, Spotlight Card, Whisper

**Retro** · Vignette, Letterbox, Flashbulb, Splice, Filmstrip, Newsreel, Strobe, Shutter, Dolly, Searchlight, Handheld, Jump Cut, Double Exposure, Folio, Telephoto, Slate, Handcam, Soft Cut, Prism, Telecast, Flashframe, Sepia, Crosscut, Footnote, Jelly Pop, Slide Hype, Wiggle Marker, Wobble, Vallah

### Thumbnail measurements

Computed DOM text samples at one desktop viewport, up to three distinct runs per label. Each run shows family, weight, CSS px, fill, stroke and shadow. Colors use CSS RGB or RGBA. Shadows show the first layer only. Ancestor scaling, transparent masks, fallback fonts and duplicate outline layers affect appearance. These are not export sizes. Excludes format prompts and cards without measurable sample text.

| Label | Text runs |
|---|---|
| Stamp Label | Playfair Display / 700 / 8.1px / rgb(17, 17, 17) / 0 / none<br>Bebas Neue / 400 / 47.7px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.72) 0px 0.810392px 1.62078px<br>Bebas Neue / 400 / 47.7px / rgb(255, 255, 255) / 0 / none |
| Ghost | Black Han Sans / 400 / 60.7px / rgba(0, 0, 0, 0) / 1.09175px rgb(249, 117, 16) / rgba(249, 117, 16, 0.6) 0px 0px 0.509482px<br>Inter / 700 / 9.6px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.481772px<br>Inter / 700 / 9.6px / rgb(255, 255, 255) / 0 / none |
| Fresh Lime | Inter / 700 / 12.7px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.507129px<br>Inter / 700 / 12.7px / rgb(255, 255, 255) / 0 / none<br>Inter Tight / 900 / 34.5px / rgba(0, 0, 0, 0) / 0 / rgba(168, 227, 75, 0.22) 0px 0px 4.25887px |
| Twin Weight | Montserrat / 300 / 21.3px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 21.3px / rgb(255, 255, 255) / 0 / none |
| Tailored Type | Inter / 900 / 19.6px / rgb(255, 248, 232) / 0 / rgba(29, 23, 18, 0.34) 0px 1px 4px<br>Pinyon Script / 400 / 19.6px / rgb(142, 37, 48) / 0 / rgba(29, 23, 18, 0.34) 0px 1px 4px<br>Bebas Neue / 400 / 32.1px / rgb(255, 248, 232) / 0 / rgba(29, 23, 18, 0.34) 0px 1px 4px |
| Purple Stack | Inter / 500 / 20.4px / rgb(244, 241, 237) / 0 / rgba(10, 15, 20, 0.52) 0px 1px 6px<br>Inter / 900 / 20.4px / rgb(244, 241, 237) / 0 / rgba(10, 15, 20, 0.52) 0px 1px 6px<br>Black Han Sans / 400 / 42.8px / rgb(137, 113, 250) / 0 / rgba(10, 15, 20, 0.52) 0px 1px 6px |
| Lime Depth | Bebas Neue / 400 / 20.4px / rgb(253, 248, 250) / 0 / rgba(0, 0, 0, 0.52) 0px 1px 5px<br>Archivo Black / 400 / 30.8px / rgb(181, 213, 74) / 0 / rgba(0, 0, 0, 0.52) 0px 1px 5px |
| Butter Hook | Inter / 700 / 19.5px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.42) 0px 2px 6px<br>Fredoka One / 400 / 19.5px / rgb(246, 251, 197) / 0 / rgba(0, 0, 0, 0.42) 0px 2px 6px |
| Pink Notes | Poppins / 700 / 19.0px / rgb(255, 255, 255) / 1px rgba(46, 39, 36, 0.72) / rgba(24, 20, 20, 0.52) 0px 2px 5px<br>Caveat Brush / 400 / 23.2px / rgb(255, 255, 255) / 1px rgba(46, 39, 36, 0.72) / rgba(24, 20, 20, 0.52) 0px 2px 5px |
| Sticker Stack | Inter / 400 / 15.0px / rgb(85, 160, 0) / 0 / rgba(0, 0, 0, 0.2) 0px 1px 1px<br>Inter / 400 / 15.0px / rgb(184, 255, 90) / 0 / rgba(0, 0, 0, 0.2) 0px 1px 1px<br>Inter / 400 / 15.0px / rgb(45, 124, 232) / 0 / rgba(0, 0, 0, 0.2) 0px 1px 1px |
| Pink Fur | Fredoka One / 400 / 19.5px / rgb(245, 141, 173) / 0 / color(srgb 0.983529 0.812235 0.864941) -0.545265px -0.62316px 0.272632px, color(srgb 0.653<br>Fredoka One / 400 / 19.5px / rgb(245, 141, 173) / 0.194737px rgba(245, 141, 173, 0.9) / none |
| Pink Plush | Fredoka One / 400 / 19.5px / rgb(243, 62, 132) / 0 / color(srgb 0.982118 0.712392 0.816706) -0.428422px -0.506317px 0.233685px, color(srgb 0.60<br>Fredoka One / 400 / 19.5px / rgb(243, 62, 132) / 0.428422px rgba(243, 62, 132, 0.92) / none |
| Sheep Bouclé | Fredoka One / 400 / 19.5px / rgb(233, 216, 180) / 0 / rgba(255, 248, 224, 0.78) -0.486844px -0.545265px 0.272632px, color(srgb 0.603059 0.559059<br>Fredoka One / 400 / 19.5px / rgb(233, 216, 180) / 0.31158px color(srgb 0.603059 0.559059 0.465882) / none |
| Raised Fur 3D | Fredoka One / 400 / 19.5px / rgb(169, 212, 238) / 0 / color(srgb 0.905569 0.952784 0.981333) -0.681581px -0.77895px 0.350527px, color(srgb 0.465<br>Fredoka One / 400 / 19.5px / rgb(169, 212, 238) / 0.428422px color(srgb 0.905569 0.952784 0.981333) / none |
| Marquee | Anton / 400 / 16.0px / rgb(250, 35, 45) / 0 / rgba(250, 35, 45, 0.32) 0px 0px 4.128px<br>Great Vibes / 400 / 21.7px / rgb(255, 255, 255) / 0 / rgba(255, 255, 255, 0.5) 0px 0px 5.15984px |
| Ruby Rise | InstrSerif / 400 / 15.2px / rgb(255, 255, 240) / 0 / none<br>Anton / 400 / 44.6px / rgb(166, 25, 13) / 0 / none |
| Pink Marker | Inter / 400 / 18.3px / rgb(255, 255, 255) / 0 / none |
| Moonshot Signature | Instrument Sans / 400 / 22.6px / rgb(255, 255, 255) / 0 / none<br>Inter / 900 / 32.3px / rgb(255, 255, 255) / 0 / rgb(255, 255, 255) 0px 0px 4px |
| Tempting Swiss | Inter / 900 / 16.2px / rgb(255, 255, 255) / 0 / none<br>Pinyon Script / 400 / 32.3px / rgb(232, 240, 255) / 0 / none |
| Athelas Vanguard | Unna / 400 / 15.1px / rgb(242, 246, 255) / 0 / none<br>Moonshot Aura / 850 / 31.5px / rgb(255, 255, 255) / 0 / none |
| Inter Times | Inter / 700 / 15.1px / rgb(255, 255, 255) / 0 / none<br>Playfair Display / 500 / 30.1px / rgb(255, 244, 223) / 0 / none |
| Arial Epic | Open Sans / 700 / 16.2px / rgb(255, 255, 255) / 0 / none<br>Russo One / 400 / 32.3px / rgb(207, 233, 255) / 0 / none |
| Shadow Balboa | Shadows Into Light / 400 / 17.6px / rgb(255, 255, 255) / 0 / none<br>Bebas Neue / 400 / 34.4px / rgb(207, 248, 255) / 0 / none |
| Archivo Abril | Archivo Black / 400 / 15.1px / rgb(255, 255, 255) / 0 / none<br>Abril Fatface / 400 / 30.1px / rgb(232, 242, 255) / 0 / none |
| Powder Stack | Inter / 500 / 15.8px / rgb(190, 215, 255) / 0 / none<br>Inter / 700 / 15.8px / rgb(220, 203, 255) / 0 / none<br>Black Han Sans / 400 / 34.5px / rgb(255, 242, 210) / 0 / none |
| White Rise | Inter / 500 / 15.1px / rgb(255, 255, 255) / 0 / none<br>Inter / 900 / 29.4px / rgb(255, 255, 255) / 0 / none |
| Hero Orbit | Montserrat / 800 / 10.7px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 6.2px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 900 / 32.5px / rgb(138, 247, 255) / 0 / none |
| Solar Stack | Montserrat / 700 / 16.2px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.95) 0px 1.24945px 2.4989px<br>Montserrat / 700 / 16.2px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 33.6px / rgb(255, 255, 255) / 0 / none |
| Scarlet Sweep | Montserrat / 700 / 20.3px / rgb(255, 255, 255) / 0 / none<br>Playfair Display / 700 / 23.4px / rgb(255, 255, 255) / 0 / none |
| Blue Rebound | Montserrat / 800 / 22.3px / rgb(255, 255, 255) / 0 / rgba(255, 255, 255, 0.35) 0px 0px 9.29736px<br>Montserrat / 800 / 22.3px / rgb(4, 174, 252) / 0 / color(srgb 0.0156863 0.682353 0.988235 / 0.4) 0px 0px 6.19824px, color(srgb 0.0156863 0.68 |
| Acid Lesson | Poppins / 500 / 12.0px / rgb(232, 252, 6) / 0 / none<br>Poppins / 700 / 14.2px / rgb(251, 251, 214) / 0 / none<br>Poppins / 900 / 24.6px / rgb(232, 252, 6) / 0 / none |
| Sketch Track | Just Me Again Down Here / 400 / 15.3px / rgb(248, 245, 237) / 1px rgb(73, 60, 49) / none<br>Caveat / 700 / 20.7px / rgb(248, 245, 237) / 1px rgb(73, 60, 49) / none<br>Cabin Sketch / 700 / 32.4px / rgb(241, 223, 149) / 1px rgb(73, 60, 49) / none |
| Aurora | Inter / 700 / 19.0px / rgba(0, 0, 0, 0) / 0 / rgb(127, 123, 123) 0px 0px 19.7923px, color(srgb 1 1 1 / 0.3) 0px 0px 8.7077px, color(srgb<br>Inter / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Inter / 700 / 19.0px / rgba(0, 0, 0, 0) / 0 / rgb(127, 123, 123) 0px 0px 19.7923px, color(srgb 0.972549 0.964706 0.211765 / 0.45) 0px 0p |
| Heatwave | Inter / 500 / 5.2px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.3) 0.86684px 1.15544px 6.64456px, color(srgb 1 1 1 / 0.75) 0px 0px 2.31088<br>Bitter / 800 / 15.6px / rgba(0, 0, 0, 0) / 0 / rgb(122, 42, 36) 1.44456px 1.44456px 11.5549px, color(srgb 0.52549 0.133333 0.133333 / 0.4<br>Bitter / 800 / 15.6px / rgba(0, 0, 0, 0) / 0 / none |
| Ultraviolet | Passion One / 700 / 20.0px / rgba(0, 0, 0, 0) / 0 / rgb(122, 121, 73) 1.388px 1.388px 22.222px, color(srgb 0.980392 0.972549 0.188235 / 0.4) 0<br>Passion One / 700 / 20.0px / rgba(0, 0, 0, 0) / 0 / none |
| Color Block | Inter / 900 / 10.5px / rgb(243, 244, 246) / 0 / rgba(0, 0, 0, 0.7) 3px 3px 6px<br>Inter / 900 / 24.0px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.7) 3px 3px 6px<br>Inter / 900 / 24.0px / rgba(0, 0, 0, 0) / 0 / none |
| Loudline | Montserrat / 700 / 17.0px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 700 / 13.6px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 700 / 20.1px / rgba(255, 255, 255, 0.32) / 0 / none |
| Resolve | Montserrat / 700 / 9.0px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.9) 0px 1px 3px<br>Montserrat / 800 / 27.0px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.9) 0px 1px 3px<br>Alex Brush / 400 / 29.0px / rgb(229, 0, 18) / 0 / rgba(0, 0, 0, 0.8) 1px 1px 2px |
| Property Pop | Poppins / 500 / 7.6px / rgb(255, 255, 255) / 0 / rgba(41, 7, 45, 0.8) 0px 0.266px 0.912px<br>Poppins / 800 / 31.6px / rgba(0, 0, 0, 0) / 0 / rgba(80, 17, 116, 0.8) 1.738px 2.212px 0px<br>Poppins / 800 / 31.6px / rgba(0, 0, 0, 0) / 1.0744px rgb(112, 49, 217) / none |
| Footage Blend | Montserrat / 900 / 30.0px / rgba(0, 0, 0, 0) / 0 / none |
| Magenta Rise | Montserrat / 900 / 36.0px / rgba(0, 0, 0, 0) / 0 / none<br>Inter / 400 / 13.0px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.75) 0px 2px 5px |
| Amber Cross | Montserrat / 900 / 32.0px / rgba(0, 0, 0, 0) / 0 / none<br>Inter / 800 / 13.0px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.75) 0px 2px 5px |
| Red Editorial | Playfair Display / 400 / 16.0px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.35) 0px 2px 5px<br>Playfair Display / 400 / 16.0px / rgb(229, 0, 18) / 0 / rgba(0, 0, 0, 0.35) 0px 2px 5px |
| Outline Reveal | Anton / 400 / 15.0px / rgb(255, 255, 255) / 0.05px rgb(255, 255, 255) / rgba(0, 0, 0, 0.45) 0px 1px 3px |
| Sun Note | Inter Tight / 900 / 31.4px / rgb(255, 255, 255) / 0 / none<br>Shadows Into Light / 400 / 14.2px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.506926px<br>Shadows Into Light / 400 / 14.2px / rgb(255, 255, 255) / 0 / none |
| Violet Note | Caveat / 700 / 14.7px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.507382px<br>Caveat / 700 / 14.7px / rgb(255, 255, 255) / 0 / none<br>Anton / 400 / 33.5px / rgba(0, 0, 0, 0) / 0 / rgb(60, 0, 115) 1.01416px 1.01416px 4.2608px |
| Shift Word | Montserrat / 800 / 10.5px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.9) 0px 0px 0.419903px<br>Montserrat / 800 / 10.5px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 10.5px / rgba(0, 0, 0, 0) / 0 / rgba(34, 229, 91, 0.9) 0px 0px 0.419903px |
| Gold Rush | Montserrat / 700 / 10.0px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.456872px<br>Montserrat / 700 / 10.0px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 900 / 28.3px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.72) 0px 0.730083px 1.46017px |
| Sky Word | Inter / 600 / 11.2px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.6) 0px 0.446273px 1.56196px<br>Inter / 600 / 11.2px / rgb(255, 255, 255) / 0 / none<br>Inter / 800 / 30.4px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.6) 0px 0.508143px 1.6218px |
| Amber Sheen | Poppins / 800 / 15.7px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.507788px<br>Poppins / 800 / 15.7px / rgb(255, 255, 255) / 0 / none<br>Poppins / 800 / 18.8px / rgba(0, 0, 0, 0) / 0 / rgba(255, 143, 0, 0.45) 0px 0px 1.01512px |
| Cyan Arcade | Moonshot Google Kanit / 900 / 21.6px / rgba(0, 0, 0, 0) / 4.74166px rgb(3, 64, 78) / rgba(0, 0, 0, 0.55) 0px 0.239238px 1.91606px<br>Moonshot Google Kanit / 900 / 21.6px / rgb(255, 255, 255) / 0 / none |
| Sunset Wave | Inter / 600 / 9.1px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.456416px<br>Inter / 600 / 9.1px / rgb(255, 255, 255) / 0 / none<br>Moonshot Google Kanit / 800 / 34.5px / rgb(255, 255, 255) / 0 / none |
| Clean Rise | Inter / 700 / 13.8px / rgba(0, 0, 0, 0) / 0 / rgba(255, 255, 255, 0.45) 0px 0px 0.431749px<br>Inter / 700 / 13.8px / rgb(255, 255, 255) / 0 / none |
| Marker Glow | Moonshot Google Reenie Beanie / 400 / 42.6px / rgba(0, 0, 0, 0) / 0 / rgba(245, 231, 26, 0.55) 0px 0px 4.32378px<br>Moonshot Google Reenie Beanie / 400 / 42.6px / rgb(255, 255, 255) / 0 / none |
| Green Card | Inter / 600 / 16.2px / rgb(245, 239, 223) / 0 / none |
| Green Splash | Inter / 600 / 11.7px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.6) 0px 0.845638px 0.845638px<br>Inter / 600 / 11.7px / rgb(255, 255, 255) / 0 / none<br>Inter / 800 / 30.4px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.6) 0px 0.845891px 0.845891px |
| Yellow Script | Archivo Black / 400 / 14.2px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.5) 0px 0.563725px 1.68975px<br>Archivo Black / 400 / 14.2px / rgb(255, 255, 255) / 0 / none<br>Shadows Into Light / 400 / 10.6px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.6) 0px 0.425988px 1.49096px |
| Blue Stack | Montserrat / 800 / 22.3px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.6) 0px 0.50652px 1.6222px<br>Montserrat / 800 / 22.3px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 22.3px / rgba(0, 0, 0, 0) / 0 / rgba(0, 0, 0, 0.6) 0px 1.167px 0.776516px |
| Lime Word | Inter / 700 / 32.9px / rgba(0, 0, 0, 0) / 0 / rgba(181, 230, 106, 0.22) 0px 0px 3.83499px<br>Inter / 700 / 32.9px / rgb(255, 255, 255) / 0 / none |
| Slow Mornings | Libre Baskerville / 400 / 19.5px / rgb(255, 245, 214) / 0 / none |
| Still Time | Anton / 400 / 13.0px / rgb(255, 245, 214) / 0 / none |
| Chapter 01 | Cousine / 700 / 19.5px / rgb(255, 245, 214) / 0 / none |
| Wish Existed | Inter Tight / 800 / 19.5px / rgb(191, 224, 247) / 0 / none |
| Whimsical | Parisienne / 400 / 19.5px / rgb(255, 255, 255) / 0 / none |
| Be Curious | Moonshot Pixel / 700 / 19.5px / rgb(201, 242, 123) / 0 / none |
| Trailer | Libre Baskerville / 400 / 17.0px / rgb(243, 238, 228) / 0 / rgba(0, 0, 0, 0.55) 0px 1px 6px |
| Intertitle | Playfair Display / 500 / 19.5px / rgb(239, 230, 210) / 0 / none |
| Typewritten | Special Elite / 400 / 19.5px / rgb(30, 27, 22) / 0 / none |
| Serif super | Playfair Display / 500 / 19.5px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.6) 0px 2px 10px |
| Magenta Burn | Black Han Sans / 400 / 19.5px / rgb(255, 255, 255) / 0 / none<br>Black Han Sans / 400 / 19.5px / rgb(255, 79, 240) / 0 / rgb(255, 79, 240) 0px 0px 4px |
| Terminal | Space Mono / 700 / 13.0px / rgb(79, 224, 124) / 0 / none<br>Space Mono / 700 / 13.0px / rgb(182, 255, 203) / 0 / none |
| 8-Bit | Press Start 2P / 400 / 9.0px / rgb(255, 255, 255) / 0 / none<br>Press Start 2P / 400 / 9.0px / rgb(159, 255, 106) / 0 / none |
| Pixel Quest | Moonshot Pixel / 700 / 17.0px / rgb(255, 255, 255) / 2px rgb(20, 12, 38) / none<br>Moonshot Pixel / 700 / 17.0px / rgb(255, 203, 61) / 2px rgb(20, 12, 38) / none |
| Glitch Pop | Inter / 900 / 19.5px / rgb(255, 255, 255) / 0 / rgba(255, 0, 200, 0.55) 1px 0px 0px<br>Inter / 900 / 19.5px / rgb(255, 255, 255) / 0 / rgb(255, 0, 200) 2px 0px 0px |
| Comic Burst | Bangers / 400 / 19.5px / rgb(255, 255, 255) / 0 / none<br>Bangers / 400 / 26.3px / rgb(21, 18, 8) / 0 / none |
| Rose Flare | Montserrat / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 700 / 19.0px / rgb(255, 111, 165) / 0 / none |
| Clapboard | Montserrat / 700 / 19.0px / rgb(17, 17, 17) / 0 / rgba(0, 0, 0, 0.3) 0px 3px 10px |
| Parallax | Montserrat / 800 / 19.0px / rgb(43, 111, 255) / 2px rgb(255, 255, 255) / rgb(11, 46, 122) 1px 1px 0px |
| Magenta Gel | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 1px rgb(20, 20, 20) / none<br>Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 0 / none |
| Phosphor | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 1px rgb(20, 20, 20) / none<br>Montserrat / 800 / 19.0px / rgb(61, 220, 151) / 1px rgb(20, 20, 20) / none |
| Violet Slate | Montserrat / 800 / 19.0px / rgb(17, 17, 17) / 0 / rgba(0, 0, 0, 0.3) 0px 3px 10px<br>Montserrat / 800 / 19.0px / rgb(109, 74, 255) / 0 / rgba(0, 0, 0, 0.3) 0px 3px 10px |
| Daylight | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 0 / none |
| Photon | Montserrat / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 700 / 19.0px / rgb(143, 224, 79) / 0 / none |
| Contour | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 2px rgb(20, 20, 20) / none |
| Graphite | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 19.0px / rgb(244, 154, 194) / 0 / none |
| Greenscreen | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 1px rgb(20, 20, 20) / none<br>Montserrat / 800 / 19.0px / rgb(10, 10, 10) / 0 / none |
| Floodlight | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 1px rgb(20, 20, 20) / none<br>Montserrat / 800 / 19.0px / rgb(17, 17, 17) / 0 / none |
| Neon Reel | Montserrat / 800 / 19.0px / rgb(17, 17, 17) / 0 / none |
| Violet Box | Montserrat / 700 / 19.0px / rgb(255, 255, 255) / 0 / none |
| Halo | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 0 / none |
| Pink Neon | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 0 / none |
| Blackout | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 4px rgb(20, 20, 20) / none |
| Tilt | Montserrat / 800 / 19.0px / rgb(158, 232, 79) / 2px rgb(20, 20, 20) / none<br>Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 2px rgb(20, 20, 20) / none |
| Anchor | Montserrat / 700 / 18.0px / rgb(255, 255, 255) / 0 / none |
| Keyframe | Montserrat / 800 / 18.0px / rgb(255, 255, 255) / 0 / none |
| Teleprompt | Montserrat / 700 / 18.0px / rgb(255, 255, 255) / 0 / none |
| Newsroom | Cousine / 700 / 11.0px / rgb(255, 255, 255) / 0 / none |
| Penumbra | Montserrat / 700 / 18.0px / rgb(255, 255, 255) / 0 / none |
| Softbox | Montserrat / 700 / 18.0px / rgb(255, 255, 255) / 0 / none |
| Headline | Montserrat / 800 / 18.0px / rgb(255, 255, 255) / 0 / none |
| Byline | Montserrat / 700 / 18.0px / rgb(255, 255, 255) / 0 / none |
| Podcast Duo | Inter / 700 / 14.0px / rgb(255, 255, 255) / 0 / none |
| Creator Badge | Inter / 700 / 13.0px / rgb(255, 255, 255) / 0 / rgba(0, 0, 0, 0.4) 0px 2px 7px<br>Inter / 700 / 13.0px / rgb(165, 253, 75) / 0 / rgba(0, 0, 0, 0.4) 0px 2px 7px |
| Spotlight Card | Montserrat / 800 / 14.0px / rgb(18, 16, 14) / 0 / rgba(0, 0, 0, 0.35) 0px 4px 13px<br>Montserrat / 800 / 15.1px / rgb(18, 16, 14) / 0 / rgba(0, 0, 0, 0.35) 0px 4px 13px |
| Whisper | Inter / 500 / 14.0px / rgba(255, 255, 255, 0.86) / 0 / none<br>Inter / 700 / 14.0px / rgb(255, 255, 255) / 0 / none |
| Vignette | Montserrat / 800 / 18.0px / rgb(255, 229, 0) / 2px rgb(20, 20, 20) / none |
| Letterbox | Montserrat / 800 / 17.0px / rgb(255, 255, 255) / 0 / none |
| Flashbulb | Montserrat / 800 / 17.0px / rgb(255, 229, 0) / 2px rgb(20, 20, 20) / none |
| Splice | Montserrat / 800 / 17.0px / rgb(255, 255, 255) / 0 / none |
| Filmstrip | Montserrat / 800 / 17.0px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 17.0px / rgb(255, 229, 0) / 0 / none |
| Newsreel | Montserrat / 800 / 18.0px / rgb(255, 255, 255) / 2px rgb(20, 20, 20) / none |
| Strobe | Montserrat / 700 / 16.0px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 700 / 16.0px / rgb(239, 226, 110) / 0 / none |
| Shutter | Montserrat / 800 / 19.5px / rgb(255, 214, 10) / 2px rgb(14, 14, 12) / none |
| Dolly | Montserrat / 800 / 19.5px / rgb(255, 255, 255) / 0 / none<br>Montserrat / 800 / 19.5px / rgb(246, 198, 91) / 0 / none |
| Searchlight | Montserrat / 800 / 19.5px / rgb(255, 255, 255) / 0 / none |
| Handheld | Permanent Marker / 400 / 19.5px / rgb(255, 255, 255) / 0 / none<br>Permanent Marker / 400 / 19.5px / rgb(217, 255, 47) / 0 / none |
| Jump Cut | Montserrat / 800 / 19.5px / rgb(255, 214, 10) / 2px rgb(14, 14, 12) / none |
| Double Exposure | Montserrat / 700 / 19.5px / rgb(255, 255, 255) / 0 / none<br>Anton / 400 / 25.2px / rgb(255, 214, 10) / 0 / none |
| Folio | Montserrat / 800 / 19.0px / rgb(243, 232, 213) / 0 / none<br>Abril Fatface / 400 / 23.3px / rgb(232, 184, 109) / 0 / none |
| Telephoto | Inter / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Bebas Neue / 400 / 22.4px / rgb(255, 255, 255) / 0 / none |
| Slate | Montserrat / 700 / 19.5px / rgb(255, 255, 255) / 0 / none<br>Alfa Slab One / 400 / 23.0px / rgb(255, 90, 54) / 0 / none |
| Handcam | Poppins / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Permanent Marker / 400 / 22.2px / rgb(255, 214, 10) / 0 / none |
| Soft Cut | Nunito / 900 / 19.0px / rgb(255, 246, 240) / 0 / none<br>Pacifico / 400 / 23.4px / rgb(255, 143, 177) / 0 / none |
| Prism | Poppins / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Righteous / 400 / 23.0px / rgb(34, 211, 238) / 0 / none |
| Telecast | Montserrat / 800 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Russo One / 400 / 21.7px / rgb(248, 49, 47) / 0 / none |
| Flashframe | Inter / 900 / 19.5px / rgb(255, 255, 255) / 1px rgb(20, 20, 20) / none<br>Bangers / 400 / 26.2px / rgb(255, 229, 0) / 1px rgb(20, 20, 20) / none |
| Sepia | Oswald / 700 / 19.0px / rgb(243, 232, 213) / 0 / none<br>Special Elite / 400 / 19.4px / rgb(232, 184, 109) / 0 / none |
| Crosscut | Montserrat / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Lobster / 400 / 23.0px / rgb(255, 107, 94) / 0 / none |
| Footnote | Inter / 700 / 19.0px / rgb(255, 255, 255) / 0 / none<br>Caveat / 700 / 25.6px / rgb(167, 243, 208) / 0 / none |
| Jelly Pop | Montserrat / 700 / 19.5px / rgb(255, 255, 255) / 2px rgb(14, 14, 12) / none |
| Slide Hype | Anton / 400 / 18.0px / rgb(255, 255, 255) / 0 / none<br>Anton / 400 / 18.0px / rgb(255, 229, 0) / 0 / none |
| Wiggle Marker | Permanent Marker / 400 / 19.5px / rgb(255, 255, 255) / 0 / none |
| Wobble | Sour Gummy / 800 / 19.5px / rgb(168, 224, 78) / 4px rgb(36, 94, 26) / none |
| Vallah | Caveat Brush / 400 / 19.5px / rgb(255, 226, 58) / 3px rgb(24, 24, 24) / none |

### [Moonshot motion graphics](https://makemoonshot.co/motion-graphics)

**Lower thirds** · Name tag, Location strap, Contact, Handle, Breaking strip, Business card

**Titles** · Big title, Chapter card, Thanks for watching, Typewriter card

**Kinetic text** · Big word, Key phrase

**Callouts** · Tag, Circle it, Underline, Arrow, Tick or cross, Callout, Tape label

**Shapes** · Starburst, Doodle, Charm, Editorial mark

**Numbers** · Big number, Percent ring

**Charts** · Bar chart, Line chart, Cycle diagram, 3D Stat Pedestal

**Money** · Price drop, Product card

**Lists** · Checklist, Progress bar, Playlist, Flow diagram, Ranked board

**Compare** · Versus, Before and after

**Calls to action** · Follow, Comment keyword, Poll

**Notifications** · Notification, Chat message, Soft chat

**Screens & UI** · Tap, Search, Order status, Dashboard card, Code card, Post card, Profile card, Screen step, App moment, Window card, Folders, Soft post card, Soft screen step, Glass widget, 3D Phone Showcase

**Time** · Countdown, Calendar page, Timeline

**Places** · India map, Route, World map, 3D Globe Pin

**Quotes** · Quote, Definition, News clipping, Handwritten note, Soft sticky note

**Logos** · Logo reveal

**Frames** · Photo frame, Screenshot, Scene presets, Audio bars, Magazine cover, Match cut, Annotated image

**Photo carousels** · Photo carousel, Pinned photo wall, Reel spin

**Particles** · Confetti

**Emoji & icons** · Emoji, Icon

## Appendix C · [WhiteStair gallery](https://whitestair.com/templates)

English preview observations in manifest order. Snapshots are at different playback instants. Descriptions give visible type treatment, approximate colors and grouping, not timing guarantees. Some cards were between cues or cropped, so demo observations supplement them. Black in a preview can be the video background.

| Name | Mode | Visible sample |
|---|---|---|
| Classic | normal | Small white bottom sans, short phrase |
| Crazy | normal | Stacked white and orange, enlarged central word |
| Discipline | normal | Small white near center |
| Red Wipe | normal | Large white sans above italic serif |
| Spark | normal | Three tiers, lime serif center and white support |
| Creator 3 | normal | Large lime serif with smaller line |
| Creator 4 | normal | Orange bold over white glowing script |
| Crazy 2 | normal | Three short rows, blue center |
| Perfect | normal | Three centered white rows, enlarged middle |
| Editor | normal | White lead above cyan bold line |
| Hind | normal | Orange italic accent with white text and glow |
| Boxed | normal | Pale green italic between rules |
| Sliding Highlight | normal | Gold translucent strip with end dots |
| Handwritten | normal | White loose handwriting |
| Solo | normal | White narrow single row |
| No Caption | normal | No glyphs |
| Master | normal | Small lead above large white and blue word |
| Simple | normal | Blue small word offset from white bold |
| Podcast | normal | Three diminishing rows, white to gray |
| Kinetic | normal | White two-word grouping |
| Impact | normal | Red condensed caps with halo |
| Impact 2 | normal | Lime handwritten caps with glow |
| Clean Classic | normal | White heavy sans |
| Hook | normal | Large white word over small supporting row |
| Headline | normal | White upper line, orange condensed lower |
| Headline 2 | normal | Orange italic caps over upright caps |
| Vogue | normal | White mixed widths and serif footer |
| Clean | normal | Small pale yellow two-line |
| Clean 2 | normal | Small yellow-green two-line |
| Punch | normal | Yellow and white italic serif |
| Slam | normal | Single tall white uppercase word |
| Scatter | normal | Split white and yellow uppercase stacks |
| Creator | normal | White bold caps with cyan accents |
| Creator 2 | normal | Blue italic lead with faint subline |
| Story | normal | Thin white serif |
| Gamer | normal | No clear cue at capture |
| Cursive | normal | White sans with blue script accent |
| Popular | normal | Chunky white and gold caps |
| Highlight | normal | Yellow lead with white continuation |
| Focus | normal | Black on yellow block, white below |
| Open | normal | White filled and outline caps |
| Karaoke | normal | Dark and gray words in light rounded strip |
| Notification | normal | Light notification panel with icon |
| Mint Punch | normal | Mint bold caps |
| Pop-up Chat | normal | Mint speech bubble, right tail |
| Pop-up Chat Left | normal | Mint speech bubble, left tail |
| Glowly | normal | Bright cyan halo |
| Shine | normal | Blue shading on dark field |
| Fusion | normal | Lime condensed text |
| Triple | normal | Lime backing with black hero and white support |
| Smooth | normal | Red heavy lead over small white |
| Smooth Fusion | normal | Lime emphasis framed by white side notes |
| Girly | normal | White serif and script |
| Girly Serif | normal | Large ivory serif |
| Girly Pop | normal | Pink rounded glyphs with white edge |
| Girly Combo | normal | White serif over rounded pink |
| Editor Duo | normal | Long white lead above condensed caps |
| Bubble | normal | Pale pink rounded two-line |
| Spotlight | normal | Cyan oversized word below white |
| Sticker | normal | Dark red outlined badge |
| Ransom Note | normal | Individual multicolor letter tiles |
| Ransom Live | normal | Offset mixed-color cutouts |
| Torn Paper | normal | Purple type on irregular white backing |
| Glow | normal | Glowing white italic with sans |
| Shadow 3D | normal | Oversized yellow with dark offset and thin support |
| Gilded | normal | Cream textured caps above gold serif |
| Pill | oneWord | One word inside olive capsule |
| Cook | normal | Footage visible through bold capitals |
| Estate | normal | White-blue dimensional word on footage |
| Estate 2 | normal | Magenta layered word on footage |
| Estate 3 | normal | Gold dimensional type on footage |
| Estate 4 | normal | White centered short phrase |
| Estate Flash | normal | No clear cue at capture |

**[Homepage examples](https://whitestair.com/)** · Estate Dynamic, Luxe, Estate Flash, Villa, Classic Dynamic, Creator Dynamic, Simple Dynamic, Doctor Dynamic, Gilded, Estate Mix, Scatter Slam, Red Wipe, Cook, Creator, Glowy, Discipline, Crazy, Estate 4, Spark, Smooth, Creator 3, Spotlight, Boxed, Creator 2, Impact, Perfect. Demo buttons correspond to the first 13 rows. Similar spellings have not been merged across surfaces.

### Effects · 25

- Video boxed, Framed card, Face bubble, Mobile phone, Invert Flash, Flash, Person Flash, Zoom, Shake, Nudge, Bounce, Colour, Cinema Bars, Rainbow, Blur Pulse
- Vibrant, Tilt, Film Look, Whip Pan, Ken Burns, Breathe, Glitch, Fire Flash, Torch, Fade

### Motion graphics · 234

- Slide Carousel, Orbit Carousel, List Carousel, Photo Stack, Vertical Orbit, Tilted Row, Fan Arc, Card Fan, Oval Carousel, Card Row, Card Rows 2, Card Screen, Card Screen 2, Card Screen 3, Match Cut
- Camera Spotlight, Broken Headline, Paper Unfold, Curve Line, Polaroid Drop, Torn Reveal, Breaking News, Lower Third, Key Points, Point Pill, Step Card, Checklist, Check Point, Chapter Title, Big Number
- Countdown, Money Burst, Bar Chart, Number Counter, Growth Graph, Drop Graph, Price Drop, Progress Bar, Percent Ring, Subscribe, Star Rating, Sale Badge, Location Pin, Like Burst, Pointer Arrow
- Social Handle, Follow Button, Chat Bubble, Notification, Stopwatch, Before / After, Versus, Pie Chart, Floating Hearts, Swipe Up, Calendar Date, Speed Gauge, Quote, Step Process, Typewriter
- Highlight Circle, Confetti, Poll Results, Roadmap, Pros & Cons, Skill Bars, Price Tag, Coupon Code, Add to Cart, Map Route, Battery, Idea Bulb, Warning Sign, Stamp, Rank Medal
- Clock, Did You Know, Coin Stacks, Heartbeat, Audio Wave, Hashtag, New Message, Wait! Alert, Weather, Thermometer, Thumbs Up / Down, Mood Slider, Gift Reveal, Trophy, Rocket Launch
- Fire Streak, Loading, Incoming Call, Search Bar, Sale Ends In, Venn Diagram, Funnel, Balance Scale, Podium Top 3, Toggle Switch, Sparkles, Focus Ping, Money Rain, Compare Table, Waffle Chart
- People Stat, Hourglass, Dice Roll, Coin Flip, Spin Wheel, Slot Machine, Magnifier, Q&A Cards, Unlock, Signal / Wi-Fi, Thought Bubble, Tap Here, Download, Plane Banner, Neon Sign
- Highlighter, Social Post, Scoreboard, Insta Profile, YouTube Subs, TikTok Profile, View Counter, Comment Pop, Follower Alerts, Live Badge, Typing Message, Save Post, Milestone, Point X of Y, Doodle Arrow
- Sound On, Link in Bio, Verified Name, REC Frame, Cursor Click, Key Combo, Reveal, Math, Year Arc, Overlay, Focus, Wave, Wave 2, Picture Reveal, Person Intro
- Graph, Lines, Steps, Cursor Select, Message, Circle Pulse, Emoji, Icon Box, Social, View Counter 2, Social Circle, AI Circle, Phone, Editor, Callout Line
- Glitch Title, Bracket Title, Block Reveal, Cinematic Bars, Panel Wipe, Cinematic Title, Google Search, ChatGPT Search, Money Fall, Music, Mac Dock, Semi Circles, Glow Rings, Folder, Skill Pill
- Review, Countdown, Progress Ring, Mac Dock, Google Search, ChatGPT Search, Money Fall, Year Arc, Math, Girly Sticker, Girly Title Card, Girly List Card, Girly Transition, Word Flood, Word Flood
- Word Flood 2, Text Card (White), REC Frame (Full), List, Emoji Pair, Upload, URL Bar, We're Hiring, Sports Car, Premium Diamond, Steaming Bowl, Team Avatars, Deal Handshake, Vacation Mode Toggle, Book and Grad Cap
- Boarding Pass, Bullseye Goal, Dumbbell Reps, Salary Credited, Glass List, Glass Check List, Icon Tile, People Trio, People V, Editor Clips, Stat Rings, Balance Card, Big Word, Number Card, Bullet Pills
- Question Bubbles, Map, State Map, Map Swap, State Swap, Places Swap, Tape Note, Receipt, Folder Reveal

### Backgrounds · 94

- Aurora, Retro Grid, Poster Paper, Sunburst, Breathe, Floating Shapes, Gentle Waves, Ripple, Sliding Stripes, Colour Shift, Moving Grid, Turning Square, Twinkle Grid, Cream Grid, Yellow Card Grid
- Studio Grid, Centre Circle, Soft Arch, Corner Circles, Floor Shadow, Horizon, Solid Color, Checks, Grid Paper, Stripes, Notebook, Soft Glow, Two-Tone, Diagonal Split, Polka Dots
- Dot Grid, Pinstripe, Gingham, Zigzag, Framed, Rising Bubbles, Flow Lines, Starfield, Spotlight, Vignette, Centre Panel, Duo Circles, Morph Blob, Snowfall, Turning Rings
- Dot Wave, Window Light, Pedestal, Rising Sun, Soft Wave, Warm Glow, Mint Mist, Rose Mist, Corner Light, Top Light, Sky Fade, Sand, Dusk, Blue Plaster, Blush
- Torn Paper, Newspaper, Lavender, Sage Wash, Recycled Paper, Slate, Terracotta, Marble, Watercolour, Terrazzo, Sand, Denim, Light Wood, Crumpled Paper, Grainy Gradient
- Swirl Rays, Topo Lines, Blue Dusk, Teal Mist, Cream Petals, Grid Stars, Mesh Gradient, Film Grain, God Rays, Neon Waves, Light Leaks, Studio Sweep, Iso Grid, Gingham, Candy Stripes
- Polka Dots, Starry Dusk, Wavy Checker, Notebook Paper

