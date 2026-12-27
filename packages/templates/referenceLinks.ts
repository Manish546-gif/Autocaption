import { references } from "./references";
import { templates } from "./index";
import type { ReferenceItem } from "../composition/library";
// Public gallery identifiers in the local Moonshot capture may differ from
// display names, even where a literal title would match a different style.
const alternate: Record<string, string> = {
  "ca-blue": "Calligraph",
  "ca-editorial": "Sticker",
  "ca-mix": "Soundwave",
  "ca-neon": "Signal",
  "ca-red": "Gatekeep",
  "ca-split": "Eclipse",
  "ca-yellow": "Retro Cut",
  depth: "Deep Focus",
  "ca-golden-hour": "Golden Hour",
  "ca-cutout": "Cutout",
  "ca-ghostline": "Ghostline",
  "ca-tall-bevel": "Tall Bevel",
  "ca-monument": "Monument",
  "pastel-lens": "Pastel Fisheye",
  "dyn-glide": "Glide",
  "dyn-linen": "Linen",
  "dyn-quill": "Quill",
  "dyn-storyline": "Storyline",
  "dyn-stretch": "Inception",
  "dyn-wiggle": "Wiggle",
  "ca-fireline": "Fireline",
  "ml-aura": "Blue Muse",
  "ml-blockbuster": "Headliner",
  "ml-halo": "Moonbeam",
  "ml-illusion": "Supernova",
  "ml-masala": "Gold Centre",
  "ml-redline": "Red Shift",
  "ml-scribble": "Margin Note",
  "ml-swiss": "Diagonal",
  "ml-wiggle": "Wiggle Word",
  "play-butter": "Butter",
  "play-moxie": "Pop Off",
  "play-cursive": "Cursive",
  "play-curve": "Ribbon",
  "magenta-estate": "Gradient Estate",
  "reach-counter": "Number Story",
  "karaoke-bar": "Karaoke",
  delhi: "Serif Glint",
  "hormozi-green": "Hormozi",
  "liquid-glass": "Frost Pill",
  tabahi: "Dhamaka",
  "spatial-wall": "Wall Projection",
};
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const byName = new Map(
  templates.map((t) => [references.get(t.id)?.source + ":" + key(t.name), t]),
);
export function matchReference(item: ReferenceItem) {
  if (item.kind !== "caption") return;
  const alias =
    item.source === "Moonshot"
      ? alternate[item.label.toLowerCase().replaceAll(" ", "-")]
      : undefined;
  const name =
    alias ??
    (item.source === "Captions" && item.label === "Chronicle"
      ? "Chronicle Classic"
      : item.label);
  return (
    byName.get(item.source + ":" + key(name)) ??
    (item.source === "Moonshot"
      ? byName.get(
          "Moonshot:" +
            key(
              name
                .replace(/^(Ca|Ml|Dy|Dyn|Play|Bh|Pl|Tr|Re|Po) /, "")
                .replace(/ Mix$/, ""),
            ),
        )
      : undefined)
  );
}
