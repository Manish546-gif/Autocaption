import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const themes = JSON.parse(fs.readFileSync(path.join(root, "themes.json"), "utf8"));
const rendered = JSON.parse(fs.readFileSync(path.join(root, "rendered-styles.json"), "utf8"));

const captionFiles = fs
  .readdirSync(path.join(root, "captions"))
  .filter((file) => file.endsWith(".json"))
  .sort();
const captions = captionFiles.map((file) =>
  JSON.parse(fs.readFileSync(path.join(root, "captions", file), "utf8")),
);

const flagLabels = {
  glowEffect: "Glow",
  slidingHighlight: "Sliding highlight",
  perfect: "Collision-aware layout",
  popular: "Popular treatment",
  boxed: "Neon box",
  focus: "Focus treatment",
  open: "Open treatment",
  noCaption: "No-caption mode",
  master: "Hormozi-style gradient split",
  cook: "Video knockout",
  creator: "Creator treatment",
  creator2: "Creator 2 treatment",
  creator3: "Creator 3 treatment",
  creator4: "Creator 4 treatment",
  discipline: "Editorial discipline layout",
  kinetic: "Kinetic layout",
  impactGlow: "Neon impact glow",
  slam: "Slam treatment",
  punch: "Punch treatment",
  redWipe: "Red wipe",
  estate: "Video-blended text",
  estateOverlay: "Blended-text overlay",
  estateTri: "Three-line estate layout",
  estateFlash: "Estate flash/flicker",
  dynamicLayout: "Dynamic layout",
  dynEstate: "Dynamic estate layout",
  dynClassic: "Dynamic classic layout",
  dynDoctor: "Dynamic doctor layout",
  dynLuxe: "Dynamic luxury layout",
  gilded: "Gilded treatment",
  scriptMix: "Mixed-script treatment",
  cursiveGlow: "Cursive glow",
  dynCreator: "Dynamic creator layout",
  cyber: "Cyber neon treatment",
  editor: "Editor gradient/glow",
  crazy: "Crazy metallic style",
  crazy2: "Crazy 2 layered style",
  spark: "Spark shine style",
  gamer: "Gamer style",
  cursive: "Cursive style",
  solo: "Per-word control",
  hind: "Hind glow style",
  girly: "Girly sparkle style",
  bubble: "Bubble style",
  spotlight: "Spotlight layout",
  sticker: "Sticker treatment",
  ransom: "Ransom-note cut-outs",
  ransomAnimate: "Animated ransom-note cut-outs",
  tornPaper: "Torn-paper treatment",
  karaoke: "Karaoke highlight",
  popupChat: "Speech bubble",
  notificationBanner: "Notification banner",
  story: "Editorial story style",
  vogue: "Magazine/editorial style",
  clean: "Clean three-line style",
  cleanPlain: "Plain clean style",
  podcast: "Podcast stack",
  typographyDynamic: "Rotating typography templates",
};

const specialColors = {
  glowEffect: ["glowColor"],
  slidingHighlight: ["slidingHighlightColor", "slidingHighlightBg", "slidingHighlightText"],
  perfect: ["perfectColors"],
  popular: ["popularColors"],
  boxed: ["boxedColors"],
  focus: ["focusColors"],
  open: ["openColor"],
  creator: ["creatorColor", "creatorLine1Color"],
  creator2: ["creator2Color", "creator2SubColor"],
  creator3: ["creator3Color", "creator3SubColor"],
  creator4: ["creator4Color", "creator4SubColor"],
  discipline: ["disciplineColor", "disciplineAccent"],
  kinetic: ["kineticColor", "kineticAccent", "kineticMetal"],
  impactGlow: ["impactColor", "impactAccent", "impactGlow"],
  slam: ["slamColor"],
  punch: ["punchColor", "punchAccent"],
  redWipe: ["redWipeColor", "redWipeAccent"],
  estate: ["estateLightColor", "estateDarkColor", "estateSubColor"],
  dynCreator: ["dynCreatorColor", "dynCreatorSubColor"],
  editor: ["editorColor", "editorTextColor", "editorMainColor", "editorShineColor"],
  crazy: ["crazyColor", "crazyShineColor", "crazySubColor"],
  crazy2: ["crazy2Color", "crazy2SubColor"],
  spark: ["sparkColor", "sparkSubColor"],
  gamer: ["gamerColor"],
  cursive: ["cursiveFont", "cursiveColor"],
  hind: ["hindColor", "hindColors"],
  girly: ["girlyKit"],
  spotlight: ["spotlightContextColor", "spotlightTuckColor"],
  sticker: ["stickerPaperColor", "stickerOutlineColor", "stickerShadowColor"],
  tornPaper: ["tornPaperColor", "tornShadowColor"],
  karaoke: ["karaokeColors"],
  popupChat: ["popupChatColor", "popupChatDirection"],
  story: ["storyColor", "storyAccentColor"],
  vogue: ["vogueColor", "vogueHeroColor", "vogueAccentColor"],
  clean: ["cleanColor", "cleanSubColor"],
  podcast: ["podcastGhostColor"],
  pill: [],
  shine: ["shineColors"],
  fusion: ["fusionColors"],
  triple: ["tripleColors"],
  smooth: ["smoothColors"],
  smoothFusion: ["fusionColors"],
  pill: ["pillBg"],
  glow: ["cursiveColor"],
};

const specialKeys = new Set([
  "lineScales",
  "girlyKit",
  "headlineWords",
  "headlineGlow",
  "disciplineScriptBelow",
  "slidingHighlightText",
  "handwritten",
  "handwrittenMark",
  "handwrittenBold",
  "handwrittenMarkColor",
  "hookStack",
  "hookBoxColor",
  "headlineFit",
  "headlineFire",
  "outDefaultTransition",
  "scatterSecondaryColor",
  "scatterHugeColor",
  "scatter",
  "flowChunks",
  "leadLine",
]);

function slug(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function md(value) {
  return String(value ?? "—")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ");
}

function compact(value) {
  if (value === null || value === undefined) return "—";
  if (typeof value !== "object") return String(value);
  return JSON.stringify(value);
}

function activeFlags(theme) {
  return Object.entries(flagLabels)
    .filter(([key]) => theme[key] === true)
    .map(([, label]) => label);
}

function activeColors(theme) {
  const entries = [];
  for (const [flag, keys] of Object.entries(specialColors)) {
    if (!theme[flag]) continue;
    for (const key of keys) {
      const value = theme[key];
      if (value !== null && value !== undefined && value !== "") {
        entries.push(`${key}=${compact(value)}`);
      }
    }
  }
  return entries;
}

function paletteSummary(theme) {
  const templates = theme.colorTemplates;
  if (!Array.isArray(templates)) return [];
  return templates.map((template) => {
    const values = Object.entries(template)
      .filter(([key]) => key !== "label")
      .map(([key, value]) => `${key}=${compact(value)}`);
    return `${template.label}: ${values.join(", ")}`;
  });
}

function typography(theme) {
  const fonts = theme.lineFonts?.length
    ? `${theme.fontFamily} / ${theme.lineFonts.join(" / ")}`
    : theme.fontFamily;
  const weight = theme.fontWeight ?? "—";
  return `${fonts}; ${theme.fontSize}px; weight ${weight}; ${theme.textCase}`;
}

function layout(theme) {
  const chunk = theme.fixedChunking
    ? `${theme.minWordsPerChunk}–${theme.maxWordsPerChunk} words/chunk`
    : "automatic chunking";
  return `${theme.position}; ${theme.linesPerBlock} line(s); ${chunk}; ${
    theme.singleLine ? "single-line" : "multi-line"
  }`;
}

function motion(theme) {
  const values = [];
  if (theme.animation) values.push(`animation=${theme.animation}`);
  if (theme.notifDefaultTransition) values.push(`default=${theme.notifDefaultTransition}`);
  if (theme.disableTransitions) values.push("built-in template motion (generic transitions disabled)");
  else values.push("generic word transitions enabled");
  if (theme.ransomAnimate) values.push("stop-motion letter re-randomization");
  return values.join("; ");
}

function renderedClasses(themeName) {
  const row = rendered.find((item) => item.title === themeName);
  return row?.classNames?.length ? row.classNames.join(", ") : "—";
}

function previewFile(index, name) {
  return `previews/${String(index + 1).padStart(2, "0")}-${slug(name)}.png`;
}

const rows = themes.map((row, index) => {
  const theme = row.theme;
  return {
    index: index + 1,
    title: row.title,
    id: theme.id,
    name: theme.name,
    mode: row.mode || theme.__mode || "normal",
    description: theme.description ?? "",
    tags: theme.tags ?? [],
    typography: typography(theme),
    layout: layout(theme),
    motion: motion(theme),
    color: theme.color,
    activeColors: activeColors(theme),
    palette: paletteSummary(theme),
    effects: activeFlags(theme),
    customCSS: theme.customCSS,
    classes: renderedClasses(row.title),
    preview: previewFile(index, row.title),
  };
});

const markdown = [];
markdown.push("# WhiteStair caption themes and styles");
markdown.push("");
markdown.push("> Scrape of the public WhiteStair template catalog at <https://whitestair.com/templates>. The requested `/app` URL redirects unauthenticated visitors to `/login`, so the template catalog is the public source used for the complete caption-theme inventory.");
markdown.push("");
markdown.push(`- **Public templates scraped:** ${rows.length}`);
markdown.push("- **Sample caption languages scraped:** 11");
markdown.push("- **Exact theme configuration:** [`themes.json`](themes.json)");
markdown.push("- **Rendered/computed style capture:** [`rendered-styles.json`](rendered-styles.json)");
markdown.push("- **Visual gallery:** [`index.html`](index.html)");
markdown.push("- **Preview images:** [`previews/`](previews/)");
markdown.push("- **Captions by language:** [`captions/`](captions/)");
markdown.push("");
markdown.push("## Sample captions by language");
markdown.push("");
markdown.push("| Language | Sample caption |");
markdown.push("|---|---|");
for (const caption of captions) {
  markdown.push(`| ${md(caption.language)} | ${md(caption.segments.map((segment) => segment.text).join(" / "))} |`);
}
markdown.push("");
markdown.push("## Website UI theme");
markdown.push("");
markdown.push("| Token | Scraped value |");
markdown.push("|---|---|");
markdown.push("| Brand/theme color | `#4B197D` |");
markdown.push("| Selected language/pill gradient | `linear-gradient(135deg, #6D28D9 0%, #8A52BC 50%, #4B197D 100%)` |");
markdown.push("| UI font | `Montserrat, sans-serif` |");
markdown.push("| Page background | `#FFFFFF` |");
markdown.push("| Primary text | `#18181B` |");
markdown.push("| Muted text | `#52525B` |");
markdown.push("| Border | `#E4E4E7` |");
markdown.push("| Soft control fill | `#F4F4F5` |");
markdown.push("| Catalog max width | `1280px` |");
markdown.push("| Catalog grid | `repeat(auto-fill, minmax(290px, 1fr))`, `18px` gap |");
markdown.push("| Template card | `18px` radius, white, `1px #E4E4E7`, subtle shadow |");
markdown.push("| Page heading | `clamp(2.1rem, 5vw, 3.4rem)`, weight `800`, tracking `-0.03em` |");
markdown.push("");
markdown.push("## Index of all templates");
markdown.push("");
markdown.push("| # | Template | Description | Primary typography | Palette choices | Preview |");
markdown.push("|---:|---|---|---|---|---|");
for (const row of rows) {
  const palette = row.palette.length ? row.palette.map((item) => item.split(":")[0]).join(", ") : "—";
  markdown.push(
    `| ${row.index} | **${md(row.title)}** | ${md(row.description || "—")} | ${md(row.typography)} | ${md(palette)} | [PNG](${row.preview}) |`,
  );
}
markdown.push("");
markdown.push("## Full theme details");
markdown.push("");
for (const row of rows) {
  markdown.push(`### ${String(row.index).padStart(2, "0")}. ${row.title}`);
  markdown.push("");
  markdown.push(`- **Preview:** [${row.preview}](${row.preview})`);
  markdown.push(`- **Template ID:** \`${row.id}\``);
  markdown.push(`- **Catalog mode:** \`${row.mode}\``);
  markdown.push(`- **Description:** ${row.description || "—"}`);
  markdown.push(`- **Tags:** ${row.tags.length ? row.tags.map((tag) => `\`${tag}\``).join(", ") : "—"}`);
  markdown.push(`- **Typography:** ${row.typography}`);
  markdown.push(`- **Layout:** ${row.layout}`);
  markdown.push(`- **Primary color:** \`${row.color}\``);
  markdown.push(`- **Style/effects:** ${row.effects.length ? row.effects.join(", ") : "—"}`);
  markdown.push(`- **Active style colors:** ${row.activeColors.length ? row.activeColors.map((item) => `\`${item}\``).join(", ") : "—"}`);
  if (row.palette.length) {
    markdown.push("- **Color presets:**");
    for (const palette of row.palette) markdown.push(`  - ${md(palette)}`);
  } else {
    markdown.push("- **Color presets:** —");
  }
  markdown.push(`- **Motion:** ${row.motion}`);
  markdown.push(`- **Custom CSS:** ${row.customCSS ? `\`${md(JSON.stringify(row.customCSS))}\`` : "—"}`);
  markdown.push(`- **Rendered CSS classes:** ${row.classes === "—" ? "—" : `\`${row.classes}\``}`);
  markdown.push("");
}
markdown.push("## Scope notes");
markdown.push("");
markdown.push("- The inventory covers all 73 templates currently visible in the public catalog.");
markdown.push("- The raw theme JSON preserves all 216 resolved fields for every template, including defaults, flags, presets, and per-template metadata.");
markdown.push("- The computed-style file preserves the browser-rendered typography, color, background, shadow, stroke, filter, blend mode, border, transform, and animation values captured from each live preview.");
markdown.push("- Preview PNGs are snapshots of the public template previews, not copies of the underlying video assets.");
markdown.push("");

fs.writeFileSync(path.join(root, "CAPTION_THEMES.md"), markdown.join("\n"));

function csvCell(value) {
  const string = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return `"${string.replace(/"/g, '""')}"`;
}

const csvRows = [
  [
    "index",
    "name",
    "id",
    "mode",
    "description",
    "tags",
    "typography",
    "layout",
    "motion",
    "primary_color",
    "active_style_colors",
    "effects",
    "palette_presets",
    "custom_css",
    "rendered_css_classes",
    "preview",
  ],
  ...rows.map((row) => [
    row.index,
    row.title,
    row.id,
    row.mode,
    row.description,
    row.tags,
    row.typography,
    row.layout,
    row.motion,
    row.color,
    row.activeColors,
    row.effects,
    row.palette,
    row.customCSS,
    row.classes,
    row.preview,
  ]),
];
fs.writeFileSync(
  path.join(root, "themes.csv"),
  csvRows.map((row) => row.map(csvCell).join(",")).join("\n") + "\n",
);

const safeJson = JSON.stringify({ themes: rows, captions }).replace(/</g, "\\u003c");
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WhiteStair — Scraped Caption Theme Gallery</title>
<style>
:root{--brand:#4B197D;--ink:#18181B;--muted:#52525B;--line:#E4E4E7;--soft:#F4F4F5;--paper:#fff;--bg:#FAFAFA}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Montserrat,Inter,system-ui,sans-serif}
header{position:sticky;top:0;z-index:10;background:rgba(255,255,255,.94);backdrop-filter:blur(14px);border-bottom:1px solid var(--line);padding:22px clamp(18px,4vw,54px)}
.eyebrow{color:var(--brand);font-size:.72rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.05;letter-spacing:-.035em;margin:8px 0 10px}
.sub{color:var(--muted);max-width:780px;line-height:1.6;margin:0}
.controls{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:18px}
input{width:min(520px,100%);border:1px solid var(--line);background:#fff;border-radius:999px;padding:12px 18px;font:inherit}
.count{color:var(--muted);font-size:.9rem}
main{padding:34px clamp(18px,4vw,54px) 80px}
.caption-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:22px 0 36px}
.caption{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.caption b{display:block;color:var(--brand);font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px}
.caption span{font-size:.9rem;line-height:1.45}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px;box-shadow:0 1px 2px rgba(16,24,40,.04);transition:transform .18s ease,box-shadow .18s ease}
.card:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(16,24,40,.10)}
.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;background:#000}
.card h2{font-size:1rem;margin:13px 2px 0;letter-spacing:-.01em}
.desc{font-size:.82rem;line-height:1.45;color:var(--muted);margin:7px 2px 11px;min-height:2.9em}
.meta{display:flex;gap:6px;flex-wrap:wrap;margin:0 2px 11px}
.chip{font-size:.68rem;background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:4px 7px;color:#3F3F46}
.code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:.72rem;color:var(--brand);margin:0 2px}
footer{border-top:1px solid var(--line);padding:22px clamp(18px,4vw,54px);color:var(--muted);font-size:.84rem}
@media(max-width:520px){.grid{grid-template-columns:1fr}.card img{aspect-ratio:16/10}}
</style>
</head>
<body>
<header>
<div class="eyebrow">Scraped catalog</div>
<h1>WhiteStair Caption Themes</h1>
<p class="sub">All ${rows.length} public caption templates, their resolved design styles, visual previews, and the ${captions.length} localized sample caption scripts.</p>
<div class="controls"><input id="search" type="search" placeholder="Search 73 templates…" aria-label="Search templates"><span class="count" id="count">${rows.length} templates</span></div>
</header>
<main>
<div class="caption-strip" id="captions"></div>
<div class="grid" id="grid"></div>
</main>
<footer>Generated from the public WhiteStair template catalog. Exact machine-readable values remain in <code>themes.json</code> and <code>rendered-styles.json</code>.</footer>
<script>
const data=${safeJson};
const grid=document.querySelector('#grid');
const captionStrip=document.querySelector('#captions');
for(const c of data.captions){const el=document.createElement('div');el.className='caption';el.innerHTML='<b></b><span></span>';el.querySelector('b').textContent=c.language;el.querySelector('span').textContent=c.segments.map(s=>s.text).join(' / ');captionStrip.append(el)}
function card(row){const el=document.createElement('article');el.className='card';el.dataset.search=(row.title+' '+row.description+' '+row.id+' '+row.tags.join(' ')+' '+row.effects.join(' ')).toLowerCase();el.innerHTML='<img loading="lazy" alt=""><h2></h2><p class="desc"></p><div class="meta"></div><p class="code"></p>';el.querySelector('img').src=row.preview;el.querySelector('img').alt=row.title+' caption template preview';el.querySelector('h2').textContent=String(row.index).padStart(2,'0')+' · '+row.title;el.querySelector('.desc').textContent=row.description||'No description supplied by the site.';const meta=el.querySelector('.meta');for(const tag of [...row.tags,...row.effects].slice(0,6)){const chip=document.createElement('span');chip.className='chip';chip.textContent=tag;meta.append(chip)}el.querySelector('.code').textContent=row.id;return el}
const cards=data.themes.map(row=>{const el=card(row);grid.append(el);return el});
const search=document.querySelector('#search'),count=document.querySelector('#count');
search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();let visible=0;for(const el of cards){const show=!q||el.dataset.search.includes(q);el.hidden=!show;if(show)visible++}count.textContent=visible+' template'+(visible===1?'':'s')});
</script>
</body>
</html>`;
fs.writeFileSync(path.join(root, "index.html"), html);

const readme = `# WhiteStair scrape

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

The requested \`https://whitestair.com/app\` URL redirects unauthenticated visitors to \`https://whitestair.com/login\`. The public \`/templates\` catalog exposes all 73 visible caption themes and was used for the scrape.
`;
fs.writeFileSync(path.join(root, "README.md"), readme);

console.log(`Generated ${rows.length} theme rows, ${captions.length} caption languages, CAPTION_THEMES.md, themes.csv, index.html, and README.md.`);
