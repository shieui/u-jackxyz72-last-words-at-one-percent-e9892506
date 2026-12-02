// Last Words at One Percent — entry program.
// Writes exactly one line: the last words of a phone battery at 1%.
// Pure Node.js standard library, no network, no external binaries.
// Deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You ignored 47 low-battery warnings, and now I die mid-text to your boss. Goodbye.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
