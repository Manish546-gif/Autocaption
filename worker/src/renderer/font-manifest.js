/**
 * Font manifest shared by the bundler copy script and the renderer. All fonts
 * are OFL (see LICENSES.md) and bundled locally so renders never need network.
 */
export const CAPTION_FONT_BUNDLES = Object.freeze([
  { family: "Inter Tight", pkg: "inter-tight", subset: "latin", weights: [300, 400, 500, 600, 700, 800], styles: ["normal", "italic"] },
  { family: "Playfair Display", pkg: "playfair-display", subset: "latin", weights: [400, 500, 600, 700], styles: ["normal", "italic"] },
  { family: "Space Grotesk", pkg: "space-grotesk", subset: "latin", weights: [400, 500, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Devanagari", pkg: "noto-sans-devanagari", subset: "devanagari", weights: [400, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Tamil", pkg: "noto-sans-tamil", subset: "tamil", weights: [400, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Telugu", pkg: "noto-sans-telugu", subset: "telugu", weights: [400, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Bengali", pkg: "noto-sans-bengali", subset: "bengali", weights: [400, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Gujarati", pkg: "noto-sans-gujarati", subset: "gujarati", weights: [400, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Kannada", pkg: "noto-sans-kannada", subset: "kannada", weights: [400, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Malayalam", pkg: "noto-sans-malayalam", subset: "malayalam", weights: [400, 600, 700], styles: ["normal"] },
  { family: "Noto Sans Gurmukhi", pkg: "noto-sans-gurmukhi", subset: "gurmukhi", weights: [400, 600, 700], styles: ["normal"] },
]);

export function fontSlug(family) {
  return family.toLowerCase().replaceAll(" ", "-");
}

export function fontFiles() {
  const files = [];
  for (const bundle of CAPTION_FONT_BUNDLES) {
    for (const style of bundle.styles) {
      for (const weight of bundle.weights) {
        if (style === "italic" && weight > 700 && bundle.family === "Inter Tight") continue;
        const source = `${bundle.pkg}-${bundle.subset}-${weight}-${style}.woff2`;
        files.push({
          family: bundle.family,
          pkg: bundle.pkg,
          subset: bundle.subset,
          weight,
          style,
          source,
          target: `${fontSlug(bundle.family)}-${bundle.subset}-${weight}-${style}.woff2`,
        });
      }
    }
  }
  return files;
}
