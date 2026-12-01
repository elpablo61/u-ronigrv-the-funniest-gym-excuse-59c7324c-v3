import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line entry for The Funniest Gym Excuse: copy entry.txt to the
// grader's output directory. No network, no deletion of the output dir.
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.txt");
const text = readFileSync(src, "utf8");
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(text, "utf8") !== 140) {
  throw new Error(`entry must be exactly 140 bytes, got ${Buffer.byteLength(text, "utf8")}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.txt"));
