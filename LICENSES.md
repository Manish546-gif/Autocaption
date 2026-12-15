# LICENSES

Last reviewed: 2026-12-14.

## Runtime dependencies

| Package / asset | Use | Licence |
| --- | --- | --- |
| Remotion (`remotion`, `@remotion/player`, `@remotion/bundler`, `@remotion/renderer`, `@remotion/captions`, `@remotion/media-utils`, etc.) | Video composition, preview and render | Remotion Licence. Free for individuals and companies up to the threshold in the Remotion licence; larger companies need a paid company licence. Review https://www.remotion.dev/license before commercial launch. `acknowledgeRemotionLicense` is set on every Player. |
| React, React DOM, React Router, TanStack Query, Zustand, React Hook Form, Zod, Lucide, Recharts, Uppy, tus-js-client | Client application | MIT / Apache-2.0 / ISC as declared by each package. Lucide is ISC. |
| Express, Mongoose, MongoDB driver, BullMQ, ioredis, bcryptjs, jsonwebtoken, pdfkit | Server and worker | MIT / Apache-2.0 as declared by each package. |
| `sharp`, `ffmpeg-static`, `ffprobe-static` | Media probing, thumbnails, encoding | `sharp` Apache-2.0; the static ffmpeg/ffprobe builds are LGPL/GPL-family builds. They are invoked as separate binaries, not linked. |
| IBM Plex Mono / Inter Tight / Space Grotesk / Noto Sans families | UI and caption fonts, bundled through `@fontsource` | SIL Open Font License 1.1 (OFL). |
| `split-type` | Character splitting helper | MIT. |
| `opentype.js` | Font metric inspection | MIT. |
| `remotion-captions-kit` | Imported animated caption presets | MIT. |
| `remotion-captions-themes` | Imported Remotion caption themes | MIT. |
| `gsap` | Optional animation helper; not used for caption frame timing | GSAP standard "no charge" licence. Caption animation itself is frame-driven Remotion code. |
| Playwright, Vitest, React Testing Library, ESLint | Development and testing only | Apache-2.0 / MIT. |

No paid stock footage, music, SFX, stickers or Lottie files are bundled.

## Caption effect references

All 35 layered recipes in `shared/src/effects/presets.js` are original
compositions written for SUBSCRIPT. The two MIT packages below are imported
directly for their named caption styles; their source is not copied into this
repository. The remaining projects were reviewed as visual and API references
only, with no source or assets copied or vendored.

| Source | Licence (checked 2026-12-14) | Status |
| --- | --- | --- |
| [Remocn captions](https://remocn.dev/docs/captions/components) | MIT, 31 free styles (site states MIT) | Reference only. shadcn-style component source was not copied. |
| [Fats403/remotion-captions-kit](https://github.com/Fats403/remotion-captions-kit) | MIT (repo licence file and README) | Imported as `remotion-captions-kit`; 11 named presets use the shared preview/export composition. |
| [neutral-Stage/remotion-captioneer](https://github.com/neutral-Stage/remotion-captioneer) | MIT © Shuvo Roy | Reference only. The npm package was not installed or imported. |
| [vshukla7/remotion-captions-themes](https://github.com/vshukla7/remotion-captions-themes) | MIT (included package LICENSE) | Imported as `remotion-captions-themes`; 11 named themes use the shared preview/export composition. Its published React 18 peer range is narrower than this app's React 19; runtime/build compatibility is validated here. |
| [ahgsql/remotion-subtitles](https://github.com/ahgsql/remotion-subtitles) | MIT, README documents 17 components | Reference only. The npm package was not installed or imported. |
| [Remotion Animated Captions](https://www.remotion.dev/store/animated-captions) | Free as part of Remotion Elements; Remotion licence still applies to Remotion itself | Reference only. No store component was copied. |
| [reactvideoeditor/remotion-templates](https://github.com/reactvideoeditor/remotion-templates) | MIT per README; 81 templates | Reference only. No template file was copied. |

## Integration boundary

The imported packages are versioned dependencies rather than copied source.
Adapters in the shared Remotion composition translate the app's millisecond
word timings into each package's documented input shape. The rest of the
reference projects remain unimported; no claim of source-specific adapters or
asset parity is made for them.

## Assets that are intentionally absent

- Sound effects: no licence-verified audio was found that could ship. The
  category is disabled (see `BLOCKERS.md`).
- Person segmentation for text-behind-speaker: no commercially licensed model
  is bundled. The preset is marked unavailable rather than faked.
