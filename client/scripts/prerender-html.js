/**
 * Helpers for the static prerender step.
 *
 * The Vite build writes `dist/index.html` with the hashed bundle and stylesheet
 * tags. The prerender step must not replace that document with a hand-written
 * shell — a shell that points at `/src/main.jsx` is a 404 in production, and a
 * shell without the stylesheet link is an unstyled page. Instead the rendered
 * markup is injected into the built document, so the hashed asset URLs survive.
 */

export const ROOT_MARKER = '<div id="root"></div>';

/** Matches the hashed module script Vite injects into the built document. */
export const BUNDLE_PATTERN = /<script[^>]+src="\/assets\/[^"]+\.js"/;

/**
 * Replace the empty `#root` of a built HTML document with the server-rendered
 * markup. Everything else — the hashed script, the stylesheet link, the meta
 * tags — is left exactly as Vite produced it.
 */
export function injectRenderedHtml(template, html) {
  if (!template.includes(ROOT_MARKER)) {
    throw new Error("Built index.html has no empty #root element to inject into");
  }
  return template.replace(ROOT_MARKER, `<div id="root">${html}</div>`);
}

/**
 * Guard against shipping a page that can never boot: the built document must
 * reference a hashed bundle, and the server-rendered markup must be real
 * content rather than a loading spinner.
 */
export function assertPrerenderable(template, html, route) {
  if (!BUNDLE_PATTERN.test(template)) {
    throw new Error(`Built index.html has no hashed bundle — ${route} would load nothing in production`);
  }
  const text = html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  if (text.length < 40) {
    throw new Error(`Server render for ${route} produced no content (${text.length} characters of text)`);
  }
}
