import { whisper } from "../../../packages/speech/local";
import { languages, type Language } from "../../../packages/speech";
import { pathToFileURL } from "node:url";
import { writeFile } from "node:fs/promises";

// Release the model's native memory before the next scan or render.
async function run() {
  const [, , input, language, output] = process.argv;
  if (!languages.includes(language as Language)) throw Error("Invalid language");
  const result = await whisper.transcribe(pathToFileURL(input), language as Language);
  await writeFile(output, JSON.stringify(result), { flag: "wx" });
}
run().catch((e) => {
  console.error("Speech process failed", e.name, e.code);
  process.exitCode = 1;
});
