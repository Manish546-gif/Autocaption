// Read local renders only. Never load scripts, cookies or URLs from a site capture.
const fs = require("node:fs"),
  path = require("node:path"),
  { execFileSync } = require("node:child_process");
const ffmpeg = require("@ffmpeg-installer/ffmpeg").path,
  ffprobe = require("@ffprobe-installer/ffprobe").path;
if (!process.argv[2])
  throw Error("Pass the directory containing all three local captures");
const root = fs.realpathSync(process.argv[2]),
  out = path.resolve(".local/studio-library");
fs.mkdirSync(out, { recursive: true });
const files = [],
  used = new Set(),
  slug = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
function local(file) {
  const f = fs.realpathSync(path.join(root, file));
  if (!f.startsWith(root + path.sep)) throw Error("Invalid path");
  return f;
}
const read = (file) => fs.readFileSync(local(file), "utf8");
function add(source, kind, label, file, id = label) {
  const ext = path.extname(file).toLowerCase();
  if (![".mp4", ".jpg", ".webp"].includes(ext)) throw Error("Unsupported file");
  const input = local(file),
    key = kind + "-" + slug(source) + "-" + slug(id),
    name = key + ext,
    dest = path.join(out, name);
  if (used.has(key)) throw Error("Duplicate " + key);
  used.add(key);
  const run = (exe, args) =>
    execFileSync(exe, args, { windowsHide: true, encoding: "utf8" });
  let frames = 1;
  if (ext === ".mp4") {
    if (
      !fs.existsSync(dest) ||
      fs.statSync(input).mtimeMs > fs.statSync(dest).mtimeMs
    ) {
      run(ffmpeg, [
        "-nostdin",
        "-loglevel",
        "error",
        "-y",
        "-protocol_whitelist",
        "file",
        "-f",
        "mov",
        "-i",
        input,
        "-map",
        "0:v:0",
        "-map_metadata",
        "-1",
        "-c:v",
        "copy",
        "-an",
        "-movflags",
        "+faststart",
        dest,
      ]);
    }
    if (kind === "bg" || kind === "motion") {
      const duration = Number(
        run(ffprobe, [
          "-v",
          "error",
          "-show_entries",
          "format=duration",
          "-of",
          "csv=p=0",
          dest,
        ]),
      );
      frames = Math.max(1, Math.round(duration * 30));
      if (!Number.isFinite(frames)) throw Error(name);
    }
  } else fs.copyFileSync(input, dest);
  files.push({ source, kind, label, file: name, frames });
}
const w = "whitestair.com",
  m = "makemoonshot.co/_external/cdn.kaizynn.com/moonshot",
  c = "captions.ai";
const cards = JSON.parse(read(w + "/caption-previews/manifest.json")).cards;
const list = JSON.parse(read(w + "/template-previews/manifest.json"));
for (const kind of ["bg", "motion", "fx"])
  for (const row of list[kind]) {
    const file =
      row.src && fs.existsSync(path.join(root, w, row.src))
        ? row.src
        : row.poster;
    add("Whitestair", kind, row.label, w + file, row.id);
  }
for (const row of cards)
  add(
    "Whitestair",
    "caption",
    row.name,
    w + "/caption-previews/cards/english/" + row.id + "-" + row.mode + ".mp4",
    row.id + "-" + row.mode,
  );
for (const match of read(
  c + "/help/docs/api/video-caption-templates/index.html",
).matchAll(
  /data-component-part="card-title">([^<]+)<\/h2>.{0,600}?captions-style-previews\/([a-f0-9-]+\.mp4)/gi,
))
  add(
    "Captions",
    "caption",
    match[1],
    c +
      "/_external/captions-cdn.xyz/studio-assets/captions-style-previews/" +
      match[2],
  );
for (const file of fs
  .readdirSync(local(m), { recursive: true })
  .map((f) => f.replaceAll("\\", "/"))
  .sort()) {
  const match = file.match(
    /^(effects\/previews|motion\/tiles|landing\/.+|blog\/template-previews|template-bg\/clips|templates\/story)\/([^/]+)-[\da-f]{12}\.(mp4|webp)$/,
  );
  if (!match) continue;
  const kind = file.startsWith("effects/")
    ? "fx"
    : file.startsWith("motion/")
      ? "tile"
      : file.startsWith("template-bg/")
        ? "bg"
        : "caption";
  if ((kind === "tile") !== (match[3] === "webp")) continue;
  const label = match[2]
    .replace(/-/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
  add(
    "Moonshot",
    kind,
    label,
    m + "/" + file,
    file.slice(0, -match[3].length - 1),
  );
}
fs.writeFileSync(path.join(out, "index.json"), JSON.stringify(files));
console.log(
  files.reduce((counts, item) => {
    const key = item.source + " " + item.kind;
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {}),
);
