# Caption reference coverage

## How to use the editor

Choose **Templates** and a source, then search by style, effect, or font. The labels identify the visual references. Each preset is an independent approximation using local fonts, editable colors, word timestamps and frame-driven motion. Selecting an ordinary whole-video style switches off an inherited person mask while preserving the underlying per-word edits. Selection mode updates the selected words only.

With **Behind person** and **Auto-fit depth text** on, Studio finds empty space across the frames of the phrase. It moves or shrinks the rear text to fit while preserving the actual silhouette mask. The height and anchor controls express a preference within that clear area. Disable auto-fit for deliberate occlusion at the saved position. The front line in a split template excludes the featured word during auto-fit. Earlier manually placed overlays and their keyframes remain editable.

Pause playback in **Depth** or **Words**. Select a rear word and drag it to move it. Drag the purple corner handle to resize it or use **Word size** in Depth. **Reset position & size** clears these three adjustments for the selected word. Auto-fit resolves manual edits after the initial placement. It may move or shrink a requested word if the silhouette or another rear word blocks it. The indicator shows when this happens.

With a mask, **Background** offers 24 procedural backdrops. **Video FX** has 78 treatments. The chart icon on the timeline adds a motion graphic. Choose a typeface, graphic and accent color there. Commas separate values for charts or items in a list. Bar and line graphics are scaled to the largest positive number supplied. The audio wave is decorative. The countdown follows the overlay duration.

## Local reference library

Open **Video FX → Reference library**. Use the two selectors to choose a media type and site. Play the original, then apply a style or effect to a selection or the whole clip. The effect duration follows that selection. For the closest comparison, use 100% strength and a span equal to the original clip length.

The local import contains 811 records. Of the 323 caption and editorial demos, 318 are linked to 290 distinct editable styles. Several language versions and edits share a style. The other five appear under **Video FX → Stories**. Expand **Edit story text** on an applied effect to change the sample wording. The timing stretches to the selected range.

| Effect | Reference duration at 30 fps | Treatment |
| --- | ---: | --- |
| Paste Up | 301 frames | Uses the companion Paste Up Mix as the visual reference for the raw demo. The speaker mask, timed caption lines and illustrated cut-paper scenes use Studio artwork. |
| Before / After | 240 frames | Changes the tag at frame 120. The capture contains no gaze correction model. |
| It's On | 370 frames | Staggered announcement, event details and closing card. |
| Offer Belt | 450 frames | Scrolling filmstrip with six samples of the selected footage, discount code and call to action. |
| You're Invited | 392 frames | Invitation and closing card. |

Studio keeps the original video as the camera source. The promo effects omit source logos and product shots. For local checks open `five.png` for reference, preview and short MP4 samples or `drag.html` for the two edited word comparisons in `.local/depth-review`.

The remaining items are 48 Moonshot and 25 Whitestair video effects, 37 video backgrounds, 59 still backgrounds, 234 fixed motion clips and 85 still graphics. The lettering inside a fixed clip is part of its pixels. Very dark details may be lost when separating it from the original dark stage. Eye and head effects estimate head position from the silhouette. Revealed backgrounds are approximations.

To rebuild the media index, run `node infra/import-library.cjs "<capture folder>"` from the repository root. The directory must contain the three site folders. The importer reads local data and remuxes video without audio into `.local/studio-library`. The local server requires sign-in for those files. The worker serves only selected media to its loopback renderer. The copies are excluded from the public web build.

The review files are in `.local/depth-review`. Open `effects.html` for the original and live Studio version, `comparisons.html` for depth frames or `index.html` for live playback beside export. Keep `studio-library` next to `depth-review` so the review retains its media links. The comparisons use the supplied footage and locally measured timings. They do not certify identical rendering by the reference services.

## Depth coverage

The local free worker combines the MODNet alpha with [OpenCV Zoo PP-HumanSeg](https://github.com/opencv/opencv_zoo/tree/25f423d0e04c31a17254620e58febd7386da523b/models/human_segmentation_pphumanseg). Both models receive the same decoded RGB frame. Only the models are downloaded. Inference runs locally. The worker checks the downloaded weights against their pinned digests. If PP-HumanSeg is unavailable it uses MODNet alone. VEED masks use their original alpha.

The extra model helps reject furniture, curtains and small background fragments. The worker retains a continuous sleeve where the original alpha supports the connection between the arm and hand or the frame edge. Fine outlines, motion blur and objects touching the speaker can still cause edge errors. The new free cache key uses v3. If an older project has no current mask, use **Create mask · Free**. The previous mask asset is preserved.

The current review is in `.local/depth-review/depth.html`. **Motion** pairs 40 templates with captures in the local library and three with Captions.ai excerpts in `.local/study`. For the 24 without a corresponding reference, it pairs the Studio default with the saved edit. **Gestures** shows the real editor before and after dragging and resizing a word at frame 295. The coordinates in `gestures.csv` are CSS pixels at the test viewport. The original and edited footage use the same presentation clock. Reference clips retain their own speech and loop separately.

The separate `matched-motion.mp4` comparison uses sample wording with estimated onsets for three styles on the portrait source. It is silent. `mask-motion.mp4` shows the camera image, previous matte and refined matte across the 548 frames. The earlier 288p export gallery below predates the refinement.

The Depth filter contains 67 styles across Moonshot (42), Whitestair (5), Studio (15), Captions (3) and Reel (2). This includes the Spatial, Real Estate and Behind the Person layouts that use a person mask. Pastel Fisheye uses an inflating serif headline. Overhead keeps its foreground words on a separate line. Animated letters contribute their own bounds to the space needed by a word. Auto-fit also suppresses the repeated Open House headline in the spoken line. An explicit layer edit is preserved.

The catalog regression tests check the selected masks, missing saved layer information, distinct word IDs across planes and repeated seeks. The local portrait review renders all 548 frames per style with the same timed transcript, uses a shared source frame across tiles, and compares the resulting 288 × 512 MP4s with the live player. These are review copies. The resolution selected for a normal export is unchanged.

## What was measured

| Source | New entries | Evidence and limits |
| --- | ---: | --- |
| [Moonshot library](https://makemoonshot.co/caption-templates) and [homepage](https://makemoonshot.co/) | 411 | 38 additional promo title treatments from the local archive. Six motion studies from the 127 detail pages, 121 further detail-page interpretations, 128 thumbnail studies and 118 interpretations of shelf labels. Earlier observations are in [the research log](research.md). |
| [Whitestair](https://whitestair.com/templates) | 73 | Each caption card in the [public manifest](https://whitestair.com/caption-previews/manifest.json) has a matching label, including No Caption. Two unclear samples are interpretations. The tutorial provides only a small raster preview. |
| [Captions](https://captions.ai/styles) | 81 | 67 treatments from named local caption previews, 11 caption studies from the gallery's videos plus three active-word treatments from the [word effects guide](https://captions.ai/help/guides/engagement/highlight-keywords). The full editing workflows and automated scene changes are outside these caption presets. |
| [Reel](https://www.instagram.com/reel/Dg_szZISH4C/) | 3 | Gold Reveal, Buyer and Hook Strips use the earlier frame review. The Reel was unavailable for a fresh comparison. |

The 63 existing entries remain available under Studio. **631** counts selectable entries including the intentional blank preset. Motion and styling primitives are shared across designs. There are 62 selectable font families, 25 animated entrances plus None, 5 loops plus None and 4 exits plus None. Individual letter reveals preserve grapheme clusters. Joining scripts fall back to word animation.

The catalog uses local Fontsource packages. References with unspecified or unavailable fonts use visual substitutes. The CSS treatments for chrome, fur, satin and extrusion approximate the appearance of rendered materials. Cook uses outlined type. The 46 timeline graphics cover common text, callout and data displays. They do not reproduce every item in the competing graphics and backgrounds libraries, photo assets, private styles, audio effects, or paid editing tools. Per-entry evidence and settings are listed in [the inventory](reference-inventory.csv).

## Motion comparisons

The comparison uses short excerpts from public demos sampled at 30 frames per second. The right column uses a local portrait video, its stored MODNet mask and short phrases timed against the demos. The separate speech pass uses the recorded audio, saved transcription and no per-word overrides. Both use the shared Remotion scene. The source footage, camera movement and background differ between columns. The frame numbers below describe the samples, not fixed offsets for new projects.

| Reference | Observed cue and local treatment |
| --- | --- |
| [Golden Hour](https://makemoonshot.co/caption-templates/ca-golden-hour) | Gloock lead near frame 36. Upright gold headline cuts in at 43 and clears at 66. |
| [Spatial Red](https://makemoonshot.co/caption-templates/spatial-red) | Inter lead over two condensed Anton rows entering near frames 4 and 14. Both rows reserve space throughout. |
| [Eclipse](https://makemoonshot.co/caption-templates/ca-split) | White Anton headline above Montserrat speech near frame 17. Yellow changes to the headline near frame 45. |
| [Karaoke](https://makemoonshot.co/caption-templates/karaoke-bar) | Black Han Sans, with a yellow fill that progresses through the active word. |
| [Agent Story](https://makemoonshot.co/caption-templates/agent-story) | Poppins lead, green headline, middle caption and a thin outline for the amount. |
| [Blue Muse](https://makemoonshot.co/caption-templates/ml-aura) | Three tiers with blue and white capitals, followed by a larger italic serif. The public video filename includes “aura”. The separate [Aura preset](https://makemoonshot.co/caption-templates/aura) has a different design. |
| [Captions.ai](https://captions.ai/styles) Open House and Sequence | From 1 s in each demo, the blue italic title fades at the phrase start, while the orange title waits for its featured word. The spoken text has its own clock. |
| Tour, Strategist and Cozy | Two staggered rows resolving from blur, a small shadowed progressive caption and a narrow serif with a script final line, respectively. |
| Vox-Style, Aura and Bulletin | A mono banner with word boxes, a red accent kept inline on a black strip and right-aligned white strips fitted independently. |
| Tiles, Commentator and Chronicle | A handwritten build, a red strip followed by a large final word, and a small left-aligned serif fade. |

The gallery does not identify every font or publish word timestamps. The observed positions, word onsets, easing and weights are estimates. Decorative assets and shot transitions in the demos are outside the caption comparison. Reapply a preset to use its current default layout on a project saved before this change.

## Checks

Run pnpm check, pnpm test and pnpm build. Set TEST_REFERENCES to 1 and run pnpm exec tsx tests/editor.ts with Chrome available. That browser test uses an isolated database, checks every card for a text node except No Caption, selects presets from the four sources and saves an editable chart. The local real-footage verification also uses a copy of the project and its already-computed mask. The sample montage joins ten worker exports at their original frame boundaries and uses the source audio. It is a selection of examples and does not imply every card has been individually exported or visually matched.

## Depth comparisons on local footage

The 43 clip-backed styles have independent type, width, placement and entrance settings in `packages/templates/depthProfiles.ts`. The player and exporter share the layout and animation functions in `packages/composition`. In Depth, Behind person with Auto-fit defaults to Overlap. The compositor measures the crown in the cropped inverse-alpha sheets and uses a median over the cue to hold the title in place. The percentage controls how much of the bottom line extends below the crown. The actual hidden ink changes as the speaker moves. Vertical titles use the side of the body. Keep clear uses empty space across the cue instead. Turn off Auto-fit for authored placement.

During playback in browsers supporting video frame callbacks, two canvas buffers hold the selected camera image and the next candidate. Source presentation timestamps select the same absolute 30 fps timeline as mask extraction. Pausing or seeking clears the buffers. The export uses the original video at the composition timestamp. Dropped source callbacks, coarse masks and fine hair can still affect the preview.

The browser checks compare four paused frames per style and exercise playback. The video comparison tests short 720 × 1280 worker exports at 30 fps. It compares the downscaled luminance of each exported frame with the original camera frame and its two neighbors on either side, capping each pixel difference to reduce the influence of added letters. An aligned camera frame does not establish that a reference font or its motion is identical.

The local MODNet path compares semantic detections in both orientations, then uses the image colors from that same frame to refine uncertain hair and hand edges. Its cache key changes with the refinement version. The real-footage proof files stay in `.local/depth-review`. Open `depth7.html` for the 43 reference comparisons and two original transcript samples. `behind-person.mp4` compares the old and new placement in motion. `checks7` contains the sampled frames and measurements. `verified.html` retains the older clear-space comparisons.
