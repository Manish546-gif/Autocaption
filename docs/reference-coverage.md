# Caption reference coverage

## How to use the editor

Choose **Templates** and a source, then search by style, effect, or font. The labels identify the visual references. Each preset is an independent approximation using local fonts, editable colors, word timestamps and frame-driven motion. Selecting an ordinary whole-video style switches off an inherited person mask while preserving the underlying per-word edits. Selection mode updates the selected words only.

With **Behind person** and **Auto-fit depth text** on, Studio finds empty space across the frames of the phrase. It moves or shrinks the rear text to fit while preserving the actual silhouette mask. The height and anchor controls express a preference within that clear area. Disable auto-fit for deliberate occlusion at the saved position. The front line in a split template excludes the featured word during auto-fit. Earlier manually placed overlays and their keyframes remain editable.

With a mask, **Background** offers 24 procedural backdrops. **Video FX** has 25 treatments. The chart icon on the timeline adds a motion graphic. Choose a typeface, graphic and accent color there. Commas separate values for charts or items in a list. Bar and line graphics are scaled to the largest positive number supplied. The audio wave is decorative. The countdown follows the overlay duration.

## Depth coverage

The Depth filter contains 67 styles across Moonshot (42), Whitestair (5), Studio (15), Captions (3) and Reel (2). This includes the Spatial, Real Estate and Behind the Person layouts that use a person mask. Pastel Fisheye uses an inflating serif headline. Overhead keeps its foreground words on a separate line. Animated letters contribute their own bounds to the space needed by a word. Auto-fit also suppresses the repeated Open House headline in the spoken line. An explicit layer edit is preserved.

The catalog regression tests check the selected masks, missing saved layer information, distinct word IDs across planes and repeated seeks. The local portrait review renders all 548 frames per style with the same timed transcript, uses a shared source frame across tiles, and compares the resulting 288 × 512 MP4s with the live player. These are review copies. The resolution selected for a normal export is unchanged.

## What was measured

| Source | New entries | Evidence and limits |
| --- | ---: | --- |
| [Moonshot library](https://makemoonshot.co/caption-templates) and [homepage](https://makemoonshot.co/) | 373 | Six motion studies from the 127 detail pages, 121 further detail-page interpretations, 128 thumbnail studies and 118 interpretations of shelf labels. Earlier observations are in [the research log](research.md). |
| [Whitestair](https://whitestair.com/templates) | 73 | Each caption card in the [public manifest](https://whitestair.com/caption-previews/manifest.json) has a matching label, including No Caption. Two unclear samples are interpretations. The tutorial provides only a small raster preview. |
| [Captions](https://captions.ai/styles) | 14 | 11 caption studies from the gallery's videos plus three active-word treatments from the [word effects guide](https://captions.ai/help/guides/engagement/highlight-keywords). The full editing workflows and automated scene changes are outside these caption presets. |
| [Reel](https://www.instagram.com/reel/Dg_szZISH4C/) | 3 | Gold Reveal, Buyer and Hook Strips use the earlier frame review. The Reel was unavailable for a fresh comparison. |

The 63 existing entries remain available under Studio. **526** counts selectable entries including the intentional blank preset. Motion and styling primitives are shared across designs. There are 62 selectable font families, 25 animated entrances plus None, 5 loops plus None and 4 exits plus None. Individual letter reveals preserve grapheme clusters. Joining scripts fall back to word animation.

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
