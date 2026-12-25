# Phase 9 · Auto Mix and Style Packs

Run `pnpm dev`, open a project with a transcript and choose **Auto Mix** next to Depth. Choose **Auto Mix Styles** for Citrus Rush or click a pack to apply it immediately. Point at a card or focus it with the keyboard to preview its motion. The layout follows the compact left gallery and live player in the supplied Whitestair recording at 01:40–02:05. The names, typography, motion and palettes are original.

| Pack | Focus treatment |
| --- | --- |
| Citrus Rush | Lime condensed type, dimensional shadow and pop |
| Velvet Ink | Pink handwritten accent with a rising entrance |
| Night Swim | Aqua neon and blur |
| Cherry Cut | Red outline with a zoom entrance |
| Day Pass | Gold sticker and bounce |
| After Hours | Lavender gradient and flip |
| Field Notes | Green highlighter and side slide |
| Blue Hour | Periwinkle underline and scale |

**Subtle** limits automatic highlights to one per phrase and uses a short fade. **Balanced** accents up to two with the pack's entrance. **Wild** accents up to three and adds supporting word animations and a loop. Explicit emphasis is always respected. Select an item in the focus word strip to jump to its timestamp. Adjust individual words under Edit. Reapply Auto Mix Styles after transcript changes to update the recommendations. Each application creates one undo step. Choosing a normal full-sequence gallery template clears generated styles and retains manual overrides.

**Set up depth** opens the existing mask controls. Only the explicit mask request can charge for a new mask. Once ready, return to Auto Mix and choose **Behind person**. The mix moves the caption block toward the top and assigns one eligible focus word per phrase behind the subject. Manual layer choices take priority. The Depth comparison switch remains available. The best vertical position depends on the footage. Adjust it under Style.

## How it works

The shared keyword provider uses deterministic rules for prices, numbers, names, places, actions and descriptive words. Coverage is strongest in English with some Hindi and Indian currency terms. Names and places are heuristics and may be misclassified. When no keyword matches, a longer content word can become the focus. Automatic styles are stored in mixStyle. Project settings store the selected pack, intensity and behind-person option. Explicit styleOverride fields take priority when the two are merged. The renderer reads the saved styles for both preview and export. No LLM or hosted mask API is invoked by Auto Mix.

To extend the set, add a template with category Mix and a treatment in packages/templates/catalog.json, register its accent family and loop in packages/composition/mix.ts and supply sample text in apps/web/src/Mix.tsx. Update the pack count test. A different keyword ranking implementation can supply a KeywordProvider to mixDocument. Keep service credentials on the server.

## Verification

Run `pnpm check`, `pnpm test` and `pnpm build`. Set TEST_MIX=1, EDITOR_VIDEO and EDITOR_TRANSCRIPT to use tests/editor.ts with an MP4 and matching normalized JSON. Use the portrait fixture beginning with a focus word for the browser assertions. Set TEST_DEPTH=1 to compute a mask and TEST_EXPORT=1 for the MP4 test. Run `pnpm exec tsx tests/editor.ts`. The test uses isolated accounts and a temporary MongoDB replica set.

The normal-speed test uses a 7.4-second portrait crop from the real accessibility footage and its stored speech timestamps. A separate 60-second stress fixture loops that clip at 1.32× with 171 retimed words. The accelerated test checks editing and rendering. Local Whisper missed words on that repetitive audio, so its recognition accuracy is not established by the stress test. The screen recording serves as the editor interaction reference only.
