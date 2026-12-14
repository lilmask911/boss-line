// Boss line entry: one unsendable sentence for the judge.
// The program below stores that sentence in entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_LINE =
  "That 6pm Friday 'quick question' took three hours, so I'm billing it to your weekend, not mine.";

function assertEntryLength(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`boss line must be 1-160 chars, got ${text.length}`);
  }
}

assertEntryLength(BOSS_LINE);

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");
writeFileSync(targetFile, BOSS_LINE + "\n", "utf8");
console.log(`boss line written (${BOSS_LINE.length} chars)`);
// Echo the judged sentence so a manual run shows exactly what was entered.
console.log(BOSS_LINE);
