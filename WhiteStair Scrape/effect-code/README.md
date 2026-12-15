# WhiteStair effect code extraction

This directory contains de-minified implementation source behind all 73 public WhiteStair caption templates, the public catalog preview renderer, the production editor renderer, and the generic word-transition animations.

## Coverage

- **73 public template effect files** in `themes/` (one per template)
- **62 production renderer branches** in `branches/`
- **71 public-preview renderer branches** in `preview-branches/`
- **22 generic transitions** in `effect-map.json`
- **23,465 bytes** of public-preview transition CSS
- **10,729 bytes** of production transition CSS
- Exact original deployed bundles, stylesheets, URLs, sizes, and SHA-256 hashes in `../source/` and `source-manifest.json`
- Cross-bundle template/effect marker audit in `bundle-audit.json`

Every file in `themes/` contains:

1. The exact resolved template configuration as `templateConfig`.
2. The matching production renderer branch (or the complete generic transition renderer).
3. Any alternate matching production branch.
4. The matching public catalog preview branch (or its default renderer).

## Start here

1. `readable/app-caption-renderer.js` — complete production renderer (`Dy`).
2. `readable/main-preview-dispatcher.js` — complete public catalog preview dispatcher (`te`).
3. `readable/app-generic-transition-renderer.js` — production generic transition renderer (`py`).
4. `readable/main-shared-effects-module-9050.js` — transition registry, timings, helpers, and public-preview transition CSS source.
5. `readable/main-template-preview-module-6030.js` — complete public preview module.
6. `readable/main-template-definitions-module-5034.js` — complete template definitions.
7. `branches/` — one readable file per production renderer branch.
8. `preview-branches/` — one readable file per public-preview renderer branch.
9. `themes/` — one source file per public template.
10. `effect-map.json` / `EFFECT_INDEX.csv` — machine-readable mapping.
11. `bundle-audit.json` — Webpack module counts, template-ID hits, and effect-marker hits for every downloaded JavaScript bundle.

## Styles

- `styles/caption-transitions-preview.css` — exact public-preview transition CSS payload recovered from Webpack module 9050.
- `styles/caption-transitions-production.css` — exact production transition CSS payload recovered from the app chunk.
- `styles/deployed-main-stylesheet.css` — exact deployed main stylesheet, including effect-specific keyframes.
- `styles/deployed-app-stylesheet.css` — exact deployed editor stylesheet.

## Generic transitions

| ID | Name | CSS class | Delay base | Duration |
|---|---|---|---:|---:|
| `default` | Default | `` | 0 | — |
| `none` | None | `` | 0 | — |
| `pop-in` | Pop In | `anim-pop` | 0.1 | 0.4 |
| `spring` | Hormozi Spring | `anim-spring` | 0.15 | 0.4 |
| `slam` | Slam | `anim-slam` | 0.1 | 0.25 |
| `appear-zoom` | Appear + Zoom | `anim-appear-zoom` | 0.12 | 0.3 |
| `slide-up` | Slide Up Fade | `anim-slide-up` | 0.1 | 0.4 |
| `slide-down-fade` | Slide Down Fade | `anim-slide-down-fade` | 0.1 | 0.4 |
| `slide-left` | Slide From Left | `anim-slide-left` | 0.1 | 0.4 |
| `slide-right` | Slide From Right | `anim-slide-right` | 0.1 | 0.4 |
| `bounce-drop` | Bounce Drop | `anim-bounce-drop` | 0.12 | 0.6 |
| `rotate-3d` | Rotate 3D | `anim-rotate-3d` | 0.1 | 0.5 |
| `blur-reveal` | Blur Reveal | `anim-blur` | 0.1 | 0.5 |
| `flicker` | Flicker | `anim-flicker` | 0.15 | 0.7 |
| `typewriter` | Typewriter | `anim-typewriter` | 0.03 | 0.05 |
| `char-snap` | Character Snap | `anim-char-snap` | 0.04 | 0.3 |
| `drawn-path` | Draw Path | `` | 0 | — |
| `curve-arc` | Simple Arc | `` | 0 | — |
| `curve-wave` | Smooth Wave | `` | 0 | — |
| `notif-slide-down` | Slide Down | `anim-notif-slide-down` | 0 | 0.7 |
| `notif-pop` | Pop | `anim-notif-pop` | 0 | 0.45 |
| `notif-slide-left` | Slide From Left | `anim-notif-slide-left` | 0 | 0.5 |

## Implementation notes

- These files are reference extracts from a minified production deployment. The site publishes no source map, so local variable names and React JSX transform calls remain minified.
- The fragments are not standalone modules; they depend on variables from the deployed editor/catalog closure. The complete enclosing modules are included in `readable/`.
- The public `/app` route redirects unauthenticated users to `/login`. The production renderer was recovered from the deployed app chunk; no authenticated request was required for this extraction.
- The public catalog combines normal and one-word modes into the 73 visible templates represented here.
- This extraction did **not** modify the AutoCaption application code.
- For this repository, effects must be ported to the existing Remotion composition and depend on the Remotion frame. Do not copy browser CSS timers or unseeded randomness into exported video effects.
- Review the source site's license and terms before redistributing extracted implementation code.

## Rebuild

From the `WhiteStair Scrape` folder:

```powershell
node .\extract-effect-code.mjs
```

The extractor uses the locally installed `@babel/parser`, `@babel/traverse`, and `@babel/generator` packages. It cleans and regenerates only `effect-code/`.
