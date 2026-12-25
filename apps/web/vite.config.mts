import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
export default defineConfig({
  plugins: [
    tailwind(),
    {
      name: "font-license-notices",
      generateBundle() {
        const packages = [
          "@fontsource/anton",
          "@fontsource/poppins",
          ...[
            "inter",
            "montserrat",
            "caveat",
            "manrope",
            "space-grotesk",
            "noto-sans-devanagari",
          ].map((name) => "@fontsource-variable/" + name),
        ];
        this.emitFile({
          type: "asset",
          fileName: "font-licenses.txt",
          source: packages
            .map(
              (name) =>
                name +
                "\n" +
                readFileSync(resolve("node_modules", name, "LICENSE"), "utf8"),
            )
            .join("\n\n"),
        });
      },
    },
  ],
  esbuild: { jsx: "automatic" },
});
