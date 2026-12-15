# Caption effects catalogue and verification

Last verified: 2026-12-14 (render run finished 2026-12-14T16:24:50Z).

## What is implemented

The project has 35 local JSON recipes rendered by the shared Remotion
`CaptionComposition`. A recipe can contain layout, text, animation, backdrop,
seeded-extra, and optional source-video layers. Random particle placement uses
Remotion `random(seed)` and animation is frame-driven. Preview and worker export
use the same composition.

These are original local compositions. The named repositories below are
references only: their code, assets, templates, and animations have **not** been
imported or adapted. Do not describe this catalogue as containing those
projects' effects. See `LICENSES.md` for the licence review.

## How the test frames were produced

`worker/scripts/render-test-effects.js` renders every available preset with the
**real** `CaptionComposition` through the Remotion renderer (not a mock), once
per language, and writes:

- `server/.data/render-tests/preset-frames/<preset-id>.<language>.png`
- `server/.data/render-tests/preset-frames/preset-results.json` (the manifest)

The manifest is the source of truth for the table below. Each row was produced
by a successful render; `ok: false` entries would appear as `FAIL`.

- **English** sample: `Hello world moves forward`
- **Hinglish** sample: `Yeh story abhi baaki hai`
- **Hindi** sample: `नमस्ते दुनिया आगे बढ़ती है`

A passing frame proves that the preset composes, renders and rasterises with
that language's graphemes. It does **not** prove MP4 export for that preset,
does not measure perceptual quality, and does not prove behaviour over real
source footage (only the presets that contain a source-video layer depend on
the footage).

Re-run the checks with:

```powershell
cd worker
npm run render:test-effects -- --presets --language-mp4 --overlay-preset
```

## Preset results (34 available presets, 102 frames, all PASS)

| Preset | Category | Recipe source & licence | Overlay | English | Hinglish | Hindi |
|---|---|---|---|---|---|---|
| Slam | Impact | Original composition; motion-caption patterns referenced from remotion-captioneer (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Earthquake | Impact | Original composition; motion-caption patterns referenced from remotion-captioneer (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Shockwave | Impact | Original composition; motion-caption patterns referenced from remotion-captioneer (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Stamp | Impact | Original composition; motion-caption patterns referenced from remotion-captioneer (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Hammer Drop | Impact | Original composition; motion-caption patterns referenced from remotion-captioneer (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Neon Flicker | Energy | Original composition; animated-caption patterns referenced from remotion-captions-kit (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Electric Arc | Energy | Original composition; animated-caption patterns referenced from remotion-captions-kit (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Fire Trail | Energy | Original composition; animated-caption patterns referenced from remotion-captions-kit (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Speed Lines | Energy | Original composition; animated-caption patterns referenced from remotion-captions-kit (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Comic Burst | Energy | Original composition; animated-caption patterns referenced from remotion-captions-kit (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| RGB Split | Glitch | Original composition; kinetic-caption patterns referenced from remotion-captions-themes (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| VHS | Glitch | Original composition; kinetic-caption patterns referenced from remotion-captions-themes (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Pixel Sort | Glitch | Original composition; kinetic-caption patterns referenced from remotion-captions-themes (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Matrix Decode | Glitch | Original composition; kinetic-caption patterns referenced from remotion-captions-themes (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Scanline | Glitch | Original composition; kinetic-caption patterns referenced from remotion-captions-themes (MIT). No upstream code imported. | MP4-only | PASS | PASS | PASS |
| Flip Cube | 3D | Original frame-driven CSS 3D composition; Remotion APIs only. Not WebGL/Three. | Overlay-safe | PASS | PASS | PASS |
| Extruded Pop | 3D | Original frame-driven CSS 3D composition; Remotion APIs only. Not WebGL/Three. | Overlay-safe | PASS | PASS | PASS |
| Tunnel Fly-in | 3D | Original frame-driven CSS 3D composition; Remotion APIs only. Not WebGL/Three. | MP4-only | PASS | PASS | PASS |
| Orbit | 3D | Original frame-driven CSS 3D composition; Remotion APIs only. Not WebGL/Three. | Overlay-safe | PASS | PASS | PASS |
| Depth Stack | 3D | Original frame-driven CSS 3D composition; Remotion APIs only. Not WebGL/Three. | Overlay-safe | PASS | PASS | PASS |
| Liquid Fill | Liquid & texture | Original frame-driven composition; Remotion APIs only. | Overlay-safe | PASS | PASS | PASS |
| Paint Brush | Liquid & texture | Original frame-driven composition; Remotion APIs only. | Overlay-safe | PASS | PASS | PASS |
| Gold Foil | Liquid & texture | Original frame-driven composition; Remotion APIs only. | Overlay-safe | PASS | PASS | PASS |
| Chrome | Liquid & texture | Original frame-driven composition; Remotion APIs only. | Overlay-safe | PASS | PASS | PASS |
| Smoke Dissolve | Liquid & texture | Original frame-driven composition; Remotion APIs only. | MP4-only | PASS | PASS | PASS |
| Giant Keyword | Kinetic | Original composition; Remocn caption patterns (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Word Tower | Kinetic | Original composition; Remocn caption patterns (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Ransom Note | Kinetic | Original composition; Remocn caption patterns (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Magnet Letters | Kinetic | Original composition; Remocn caption patterns (MIT). No upstream code imported. | Overlay-safe | PASS | PASS | PASS |
| Minimal Line | Clean | Original composition; no source code copied. | Overlay-safe | PASS | PASS | PASS |
| Soft Fade | Clean | Original composition; no source code copied. | Overlay-safe | PASS | PASS | PASS |
| Hairline Box | Clean | Original composition; no source code copied. | Overlay-safe | PASS | PASS | PASS |
| Ghost Type | Clean | Original composition; no source code copied. | Overlay-safe | PASS | PASS | PASS |
| Quiet Underline | Clean | Original composition; no source code copied. | Overlay-safe | PASS | PASS | PASS |
| Behind Speaker Giant | Kinetic | **Not implemented.** Would require a person-segmentation mask/model that is not bundled. | n/a | SKIPPED — the editor shows the unavailable reason | SKIPPED | SKIPPED |

34 of 35 presets are available and rendered. `behind-speaker-giant` is the only
unavailable recipe and it is never offered as a working effect.

### MP4 and overlay checks

The worker's real Remotion MP4 pipeline rendered and ffprobe-validated three
synthetic 720p draft files using the **Slam** recipe:

| Sample | Result |
|---|---|
| English (`Hello world moves forward`) | PASS — 2112 ms |
| Hinglish (`Yeh story abhi baaki hai`) | PASS — 2112 ms |
| Hindi (`नमस्ते दुनिया आगे बढ़ती है`) | PASS — 2112 ms |

Files are in `server/.data/render-tests/slam-<language>.mp4`. These samples have
no source-video track; they verify caption rendering and the MP4 container
pipeline, not punch zoom/shake/colour reactions over footage.

The layered Paint Brush recipe also exported successfully as ProRes 4444 with
`yuva444p10le` pixel format and a 2100 ms duration. Output:
`server/.data/render-tests/paint-brush-overlay.mov`. Other overlay-safe presets
have not each been rendered in this format.

The export API rejects transparent-overlay requests if the project style or any
caption/word style override includes a source-video layer. The export screen
disables that format and explains why for the same project and scoped
overrides. Server regression tests cover project-level Slam and word-level
Fire Trail recipes; this is format-safety coverage, not an all-presets render
parity claim.

### Rendering limitations and unavailable assets

- Recipes labelled 3D use CSS perspective, transforms and text shadows. They
  are not true 3D geometry, shader, or Skia effects (`@remotion/three`,
  `@remotion/skia` and `three` are not installed).
- Extra layers are generated glyphs, shapes and seeded particles; a licensed
  sticker library and word-timed sound assets are not bundled.
- Text-behind-speaker is disabled because no segmentation model or mask is
  configured.
- Custom font upload supports WOFF2, WOFF, TTF and OTF (up to 2 MB); fonts are
  saved with the project style and used in browser preview and worker render.
- No extra Remotion, WebGL, Skia, Lottie, font, or source-code packages were
  added for these recipes. Existing project dependencies remain in use.

## Requested source integrations

Each source is **skipped** as an import/adapter. None has a working imported
template preview, settings adapter, or source-specific multilingual MP4 test.
The local original presets above are not substitutes for these deliverables.
Licence notes are not a substitute for rechecking the exact upstream revision
before importing code/assets.

| Requested source | Status | Licence / reason |
|---|---|---|
| [Remocn caption components](https://remocn.dev/docs/captions/components) | SKIPPED | The page describes 31 free MIT caption styles; no components copied, adapter added or template preview wired. |
| [remotion-captions-kit](https://github.com/Fats403/remotion-captions-kit) | SKIPPED | Repository identifies an MIT licence; no revision pinned, code imported or adapter added. |
| [remotion-captioneer](https://github.com/neutral-Stage/remotion-captioneer) | SKIPPED | Repository identifies an MIT licence; no revision pinned, code imported or adapter added. |
| [remotion-captions-themes](https://github.com/vshukla7/remotion-captions-themes) | SKIPPED | Repository identifies an MIT licence; no revision pinned, code/assets imported or adapter added. |
| [remotion-subtitles](https://github.com/ahgsql/remotion-subtitles) | SKIPPED | Repository identifies an MIT licence and documents 17 components; no revision pinned, code imported or adapter added. |
| [Remotion Animated Captions](https://www.remotion.dev/store/animated-captions) | SKIPPED | Store page says the copy/pasteable item is free as part of Remotion Elements; no code imported and no reusable component adapter added. |
| [remotion-templates](https://github.com/reactvideoeditor/remotion-templates) | SKIPPED | Repository README lists 81 templates; no caption/text template imported and no selected-revision licence verified. |

## Overall status

All 34 available presets have passing three-language PNG frames from the real
renderer, Slam has verified multilingual MP4 output and Paint Brush has a
verified transparent ProRes overlay. The requested source-by-source
import/adaptation and full per-preset MP4/overlay parity remain **unfinished**.
See `EDITOR_PROGRESS.md` and `BLOCKERS.md`.
