import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT_MARKER, assertPrerenderable, injectRenderedHtml } from "./prerender-html.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "../dist");

const ROUTES = ["/", "/login", "/signup"];

async function prerender() {
  try {
    const entryServer = (await import("../dist-ssr/entry-server.js")).default;

    // The built document is the template. It carries the hashed bundle and
    // stylesheet tags that Vite produced; the prerender only fills in #root.
    const template = await fs.readFile(path.join(distDir, "index.html"), "utf8");
    if (!template.includes(ROOT_MARKER)) {
      throw new Error("Built index.html has no empty #root element — cannot prerender");
    }

    for (const route of ROUTES) {
      const html = entryServer(route);
      assertPrerenderable(template, html, route);
      const document = injectRenderedHtml(template, html);
      const filePath =
        route === "/"
          ? path.join(distDir, "index.html")
          : path.join(distDir, route.slice(1), "index.html");
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, document);
      console.log(`Prerendered: ${route}`);
    }
  } catch (error) {
    console.error("Prerender failed:", error);
    process.exit(1);
  }
}

prerender();
