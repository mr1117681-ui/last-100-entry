// What You'd Do With Your Last $100 — make.fun entry.
// Writes a single line (at most 280 characters) to /output/entry.txt:
// exactly what the last $100 is spent on, and why.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My last $100: a $42 train ticket home, $38 of groceries for Mom's empty fridge, and $20 tucked into Dad's glovebox for gas — because the last hundred should buy the one dinner I can't get back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
