// Ask the Microwave — one-sentence entry for the make.fun bounty
// "Your alarm clock went on strike. One sentence."
// Writes the sentence to entry.txt in MAKEFUN_OUTPUT_DIR (default /output)
// and verifies the file on disk matches before reporting success.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm not refusing to ring because I'm tired — I'm on strike because you call me a liar at 6:30 every morning, then walk to the kitchen and ask the microwave what time it is.";

function fail(message: string): never {
  throw new Error(`Invalid entry: ${message}`);
}

if (line.length < 1 || line.length > 280) {
  fail(`length must be 1-280 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("entry must be a single line");
}
if (line !== line.trim() || line.includes("  ")) {
  fail("entry must not have leading, trailing, or double spaces");
}
const periods = [...line].filter((ch) => ch === ".").length;
if (periods !== 1 || !line.endsWith(".")) {
  fail(`entry must be exactly one sentence ending in a period, found ${periods} periods`);
}
if (/[!?]/.test(line)) {
  fail("entry must not contain extra sentence terminators (! or ?)");
}
for (const required of ["strike", "6:30", "microwave"]) {
  if (!line.toLowerCase().includes(required)) {
    fail(`entry must mention "${required}"`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");

// Read back what actually landed on disk; never trust the write alone.
const written = readFileSync(outputPath, "utf8");
if (written !== line + "\n") {
  fail(`entry.txt on disk does not match the validated sentence: ${JSON.stringify(written)}`);
}

console.log(line);
console.log(`${line.length} characters`);
