#!/usr/bin/env node
/**
 * Cross-platform dev runner: restarts the given entry point when one of the
 * watched source folders changes.
 *
 * `node --watch` watches every imported module, which on Windows pulls in the
 * whole `node_modules` tree. The watcher then fires on unrelated package
 * writes (Remotion's compositor, ffmpeg-static, zod) and the process restarts
 * in the middle of a job — abandoning a transcription or an export and leaving
 * it locked until the stale-lock window expires. Watching only the source
 * folders keeps restarts predictable.
 *
 * Usage: node scripts/dev-watch.js <entry> <watch-dir> [...]
 *   node scripts/dev-watch.js src/index.js src ../shared/src
 */
import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { resolve } from "node:path";

const [entry, ...dirs] = process.argv.slice(2);

if (!entry || dirs.length === 0) {
  console.error("Usage: node scripts/dev-watch.js <entry> <watch-dir> [...]");
  process.exit(1);
}

const IGNORED = /(^|[\\/])(\.|node_modules|dist|dist-ssr|coverage|uploads|\.data)([\\/]|$)/;

let child = null;
let stopping = false;
let pending = null;

/** Debounce: editors write several files in a row. */
function scheduleRestart() {
  if (pending) clearTimeout(pending);
  pending = setTimeout(() => {
    pending = null;
    restart();
  }, 200);
}

function start() {
  child = spawn(process.execPath, [entry], { stdio: "inherit", env: process.env });
  child.on("exit", (code, signal) => {
    if (stopping) return;
    // Mirror `node --watch`: a crashed process waits for the next change
    // instead of taking the whole dev stack down.
    console.log(`[watch] ${entry} exited (${signal || code}) — waiting for changes`);
    child = null;
  });
}

function restart() {
  if (stopping) return;
  const running = child;
  child = null;
  if (!running) {
    start();
    return;
  }
  console.log(`[watch] change detected — restarting ${entry}`);
  running.once("exit", () => {
    if (!stopping) start();
  });
  running.kill("SIGTERM");
  // A wedged child must not block the restart forever.
  const killer = setTimeout(() => {
    try {
      running.kill("SIGKILL");
    } catch {
      // Already gone.
    }
  }, 8000);
  killer.unref?.();
}

for (const dir of dirs) {
  const target = resolve(dir);
  try {
    watch(target, { recursive: true }, (event, filename) => {
      if (!filename) return;
      if (IGNORED.test(filename)) return;
      scheduleRestart();
    });
  } catch (error) {
    console.error(`[watch] cannot watch ${target}: ${error.message}`);
  }
}

console.log(`[watch] ${entry} — watching ${dirs.join(", ")}`);
start();

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    stopping = true;
    if (child) child.kill("SIGTERM");
    process.exit(0);
  });
}
