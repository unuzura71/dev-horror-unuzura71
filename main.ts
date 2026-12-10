// The One-Sentence Dev Horror Story — make.fun entry.
// Writes one horror story for developers (one sentence, <=200 chars)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "On Friday at 5:59 PM I deployed straight to production, then discovered our only backup was a sticky note that said 'backups are for cowards'.";

// Gate checks, mirroring RULES.txt: 1-200 characters, not only whitespace,
// exactly one sentence. Count Unicode code points, not UTF-16 units, so
// the length check matches the gate's character count.
const charCount = [...STORY].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`story must be 1-200 characters, got ${charCount}`);
}
if (STORY.trim().length === 0) {
  throw new Error("story must not be only whitespace");
}
const periods = STORY.match(/\./g) ?? [];
if (periods.length !== 1 || !STORY.endsWith(".")) {
  throw new Error("story must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`wrote ${charCount} characters to ${join(outDir, "entry.txt")}`);
