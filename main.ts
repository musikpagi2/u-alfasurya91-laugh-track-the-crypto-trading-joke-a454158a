// Laugh Track: The Crypto Trading Joke Contest
// Builds a single one-line joke about crypto trading life and writes it
// to /output/entry.txt. The joke is assembled from parts so the setup,
// the escalation and the punchline each stay editable on their own line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS: string[] = [
  "I bought the dip, then the dip's dip,",
  "then the dip's basement — turns out the dip owns an apartment block,",
  "and I'm paying its rent in unrealized losses.",
];

const ENTRY: string = PARTS.join(" ");

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
