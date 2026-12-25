# Phase 8 · Behind person

Open a transcribed clip and select **Depth**. **Create mask** is the only paid action here. [Phase 10](phase-10.md) makes MODNet free and defaults to one coin per new VEED mask. The same account can reuse it on byte-identical footage across edits, crops, exports and projects. A worker starts the charge, releases it on terminal failure and checks the balance before decoding.

- Select **Templates → Overhead** for a red and white two-line caption. It places the focus word behind the person unless you already set its layer. If the mask is still processing, switch **Behind person** on when ready.
- In **Depth**, choose Main word, Whole line, Selection or Phrase. Apply the change to this clip or the whole sequence. Whole line uses the selected line number and skips phrases without that line. **Send behind** turns depth on. **Bring forward** keeps the word above the speaker. The switch lets you compare without clearing layer choices.
- **Add depth title** copies a short word into a separate, editable overlay for the current phrase. Move the title in its track and adjust size, color or Y position. If the person hides an entire caption, move it toward the top of the frame or use a wider title.
- The Behind lane, individual word controls and text or emoji overlay controls use the same saved layer property. Saving a project never requests paid work. Subtitle files contain text and timing only.

The local worker downloads the verified model on first use. For offline deployment prepopulate MASK_MODEL_DIR/modnet.onnx using the pinned file in the [decisions](decisions.md). Only the model is downloaded. Runtime and private storage grow with footage length. The matte is designed for prominent people. It may include multiple people, miss small subjects or flicker near fine hair, motion blur and cuts. It does not identify the active speaker.

## Verification

Run `pnpm check`, `pnpm test` and `pnpm build`. For the isolated Chrome integration test set TEST_DEPTH=1, TEST_EXPORT=1, EDITOR_VIDEO to a real portrait MP4 and EDITOR_TRANSCRIPT to the matching normalized JSON with a words array. Use a short first word for the title test. Run `pnpm exec tsx tests/editor.ts`. Local artifacts are written to .local. The reference screen recording informs interactions. The test uses separate portrait footage, isolated users and a temporary replica set.
