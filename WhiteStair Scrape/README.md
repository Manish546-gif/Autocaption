# WhiteStair scrape

Scraped on 2026-12-15 from the public WhiteStair caption-template catalog.

## Contents

- [CAPTION_THEMES.md](CAPTION_THEMES.md) — readable inventory of all 73 caption templates and styles.
- [index.html](index.html) — searchable local visual gallery.
- [gallery-full.png](gallery-full.png) — full-page image of the local gallery.
- [themes.json](themes.json) — exact resolved theme configuration for all 73 templates.
- [themes.csv](themes.csv) — spreadsheet-friendly summary.
- [rendered-styles.json](rendered-styles.json) — computed styles captured from the live previews.
- [effect-code/](effect-code/) — de-minified production and public-preview implementation source for all 73 templates, with one mapped effect file per template.
- [captions/](captions/) — localized sample captions and word timings for 11 languages.
- [previews/](previews/) — one PNG preview per template.
- [templates-page.png](templates-page.png) — full-page catalog screenshot.
- [app-login.png](app-login.png) — the unauthenticated state of the requested /app URL.
- [build-report.mjs](build-report.mjs) — deterministic report/gallery builder for the collected data.
- [extract-effect-code.mjs](extract-effect-code.mjs) — deterministic extractor for the readable effect source, branch mapping, CSS, and verification report.

## Access note

The requested `https://whitestair.com/app` URL redirects unauthenticated visitors to `https://whitestair.com/login`. The public `/templates` catalog exposes all 73 visible caption themes and was used for the scrape.
