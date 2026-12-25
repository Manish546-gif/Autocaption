# Phase 7 · Timeline and public template review

## Using the timeline

Open a transcribed project. The bottom-left panel opens on Timeline. Use Transcript for word text, millisecond values, line breaks and emphasis. The gallery and timeline stay alongside the preview on desktop. Drag the horizontal and vertical dividers to resize. The smaller layout stacks the panels.

- Click the ruler or drag the playhead. The wheel zooms around the pointer. Shift-wheel scrolls horizontally. The slider, plus, minus and fit controls work without a wheel. Double-click a short block to zoom in.
- Click a word on the preview or timeline, Shift-click a range, or use Ctrl/Cmd-click to add or remove words. The multi-select button also works on touch screens. Drag the body to move or the edges to trim. Enable snapping to use scene cuts, neighboring edges and the playhead. Yellow ruler diamonds mark detected cuts.
- Right-click a clip to change its template, reset, split, merge, duplicate, delete, copy or paste. Split divides the selected text at the playhead proportion, using grapheme boundaries. Review the transcript after splitting. Merge combines neighboring words. Paste uses the first available gap at or after the playhead. Keep at least one word. The speech track remains ordered and non-overlapping. A single clip can move into an open interval across other words.
- Drag between Front and Behind to set word stacking. No person mask is computed. Use the sparkle button for entry, loop and exit. Drag a colored effect bar horizontally to change its duration or period.
- Select a word, seek within it and use the diamond tool for position, scale, rotation, opacity and color. Save multiple keyframes. The easing on a key controls the segment that follows. The cubic Bézier option uses a fixed ease-out curve. Click a diamond on a block to edit it.
- T adds a timed headline and the smile adds an emoji. Drag their independent blocks or trim their edges. Click an overlay to edit its content, position, color or size. Drag it in the player to reposition it. These visual layers appear in MP4. SRT and VTT contain spoken captions.
- Space toggles playback. J, K and L reverse, pause and play. Arrows step a frame. S splits and Delete removes. Ctrl/Cmd+C and V copy and paste blocks. Ctrl/Cmd+Z and Shift+Z undo and redo. Text fields retain native editing keys.

## Public gallery checks

Reviewed the public sites linked in the brief. Counts describe public pages when checked. They are not the number of styles included in this project.

| Public page | Observation | Design decision |
| --- | --- | --- |
| [WhiteStair](https://whitestair.com/templates) | The rendered gallery listed 73 captions, 234 motion graphics, 94 backgrounds and 25 effects. Caption examples included single-word, boxed, handwritten and kinetic styles. The motion tab included lower thirds and chapter headings. | Separate spoken words from timed overlays. Use the recording as the layout reference, with independent word blocks and waveform below the editing controls. |
| [Moonshot](https://makemoonshot.co/caption-templates) | The page reported 364 templates across 15 families. Its examples distinguish active-word tracking, emphasis, property captions and spatial treatments. | Filter original presets by category and keep whole-video and selection scopes independent. |
| [Captions](https://captions.ai/styles) | The public gallery highlighted 11 editing styles including real-estate, editorial and commentary treatments. These are broader editing looks. | Keep the actual project preview visible while trying a treatment. |

Only public pages and the supplied recording were used. No reference-site login, paid library, vendor assets or private APIs were needed.

## Implementation and verification

Zustand and Immer hold a project document, playhead, selection, zoom and undo history per editor. Shared timing commands preserve source word provenance. The server checks source references, project ownership, ordered intervals, duration and revision. The source transcript stays immutable. Keyframes are normalized to word duration. The caption renderer and MP4 composition sample the same curves.

The inspection worker creates a private FFmpeg thumbnail strip and mono waveform on demand. Detected cuts are approximate. The API checks ownership before streaming either image. The video and audio rows are synchronized source references. This phase edits captions and overlays on one source and does not cut or rearrange the source footage. A custom time ruler with pointer capture and visible-window rendering keeps track coordinates aligned to the existing Remotion clock. Only visible words and a small overscan are mounted in the timeline. Transcript controls mount separately.

Run pnpm test, pnpm check and pnpm build. For real-footage browser coverage set TEST_TIMELINE=1, EDITOR_VIDEO to the local clip and EDITOR_TRANSCRIPT to its normalized JSON. Run pnpm exec tsx tests/editor.ts. Set TEST_EXPORT=1 for a full render. Browser checks used the 12-second tutorial excerpt and a 7.4-second portrait crop of the W3C accessibility footage with saved speech data. Test artifacts stay in the ignored .local folder.
