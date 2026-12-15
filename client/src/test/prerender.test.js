import { describe, expect, it } from "vitest";
import {
  BUNDLE_PATTERN,
  ROOT_MARKER,
  assertPrerenderable,
  injectRenderedHtml,
} from "../../scripts/prerender-html.js";

const BUILT_DOCUMENT = `<!doctype html>
<html lang="en">
  <head>
    <title>SUBSCRIPT</title>
    <script type="module" crossorigin src="/assets/index-BnELN-2S.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-CgeHYilB.css">
  </head>
  <body>
    ${ROOT_MARKER}
  </body>
</html>`;

describe("prerender", () => {
  it("keeps the hashed bundle and stylesheet tags of the built document", () => {
    const output = injectRenderedHtml(BUILT_DOCUMENT, "<main>Hello</main>");

    expect(output).toContain('src="/assets/index-BnELN-2S.js"');
    expect(output).toContain('href="/assets/index-CgeHYilB.css"');
    expect(output).toContain('<div id="root"><main>Hello</main></div>');
  });

  it("never ships the development entry point", () => {
    const output = injectRenderedHtml(BUILT_DOCUMENT, "<main>Hello</main>");

    expect(output).not.toContain("/src/main.jsx");
  });

  it("refuses a document without an empty root element", () => {
    const broken = BUILT_DOCUMENT.replace(ROOT_MARKER, '<div id="root">stale</div>');

    expect(() => injectRenderedHtml(broken, "<main>Hello</main>")).toThrow(/empty #root/);
  });

  it("rejects a template without a hashed bundle", () => {
    const noBundle = BUILT_DOCUMENT.replace(/<script[^>]+src="\/assets\/[^"]+\.js"/, "");

    expect(BUNDLE_PATTERN.test(noBundle)).toBe(false);
    expect(() => assertPrerenderable(noBundle, "<main>Hello there</main>", "/")).toThrow(/hashed bundle/);
  });

  it("rejects a render that produced only a loading spinner", () => {
    const spinner = '<div style="min-height:100vh"><div class="spinner"></div></div>';

    expect(() => assertPrerenderable(BUILT_DOCUMENT, spinner, "/")).toThrow(/produced no content/);
  });

  it("accepts a real server render", () => {
    const render =
      "<h1>Create your studio.</h1><p>20 minutes included. No card required.</p>";

    expect(() => assertPrerenderable(BUILT_DOCUMENT, render, "/signup")).not.toThrow();
  });
});
