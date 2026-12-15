import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const apiTarget = process.env.VITE_PROXY_TARGET || "http://127.0.0.1:3001";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: Number(process.env.PORT || 5173),
    proxy: {
      "/api": {
        target: apiTarget,
        changeOrigin: false,
        ws: false,
      },
    },
  },
  preview: {
    port: 4173,
    proxy: {
      "/api": {
        target: apiTarget,
        changeOrigin: false,
      },
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    chunkSizeWarningLimit: 1600,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.js"],
    css: false,
    // Several component tests mount the Remotion Player, which renders video
    // frames in jsdom. The 5 s default is too tight for them and makes the
    // suite flaky under parallel load.
    testTimeout: 20000,
    hookTimeout: 20000,
  },
});
