# Caption motion review

## Reproduce the comparison

On Windows with Chrome installed, set WHITESTAIR_VIDEO to the supplied 556 × 360 tutorial MP4 and run `node tests/compare-reference.cjs` from the project root. The script writes `.local/compare.mp4`. The reference and temporary frames stay outside the production build.

The left column shows a 136 × 242 crop of the tutorial's player. The right column renders the editor's shared CaptionLayer on an unobstructed still of the same presenter. This isolates the typography and timing from motion in the source footage. Masking is disabled for this comparison. The original video contains interface controls, pauses and a pointer. The reference gives no access to original font files or keyframe curves.

| Tutorial start | Style | Estimated word starts in frames at 30 fps |
| --- | --- | --- |
| 01:39.900 | Click Stack | 5, 8, 16 |
| 02:18.000 | Click Stack | 4, 16, 26 |
| 10:15.700 | Estate Split | 0, 7, 14, 17, 23, 32 |

The comparison uses hand-timed words. In the editor, word timestamps come from the project. The two Click Stack examples use different intervals. Each word fades independently, with Montserrat in three lines. Estate Split uses Plus Jakarta Sans for supporting text and Montserrat for the large words. The lower supporting word has extra separation to keep it legible.

## Test actual depth

Use `pnpm build`, set EDITOR_VIDEO and EDITOR_TRANSCRIPT to a local video and its word-timestamp JSON, set TEST_STUDIO_FX and TEST_EXPORT to 1 and run `pnpm exec tsx tests/editor.ts`. This exercises upload, a local MODNet job, auto placement, saving two video effects and downloading the server export. The test supplies a transcript to isolate rendering. It does not send the video to a transcription service.

The output is `.local/studio-fx.mp4`. New masks include a headroom sample every six frames. Older masks retain their saved placement. When a close-up leaves too little space for automatic occlusion the display title moves forward. Explicit layer choices take precedence. The headroom estimate tracks the upper silhouette and can follow a raised hand or another person.

For the other gallery checks, run a separate session with TEST_LETTERING set to 1 and the same footage and transcript. The browser test saves individual previews and checks that the animated fill stays clipped to glyphs after a seek.

Video FX stores independent time ranges in milliseconds. Apply effects to a selection or the whole video. Applying the same effect to the same range replaces its strength. Removing one effect leaves the others intact. Person flash needs an active mask. The local comparison does not validate all combinations of effects.
