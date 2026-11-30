// One Word for Monday — entry word: "Mondaze"
//
// Mondaze replaces Monday on the calendar: it keeps the familiar
// "Mon-" opening of the day's name and adds the dazed, slow-to-wake
// feeling of the first morning of the week, while still reading like
// a proper day name you would expect to see printed on a calendar.
//
// This program writes exactly one word to /output/entry.txt:
// a UTF-8 word of 1-20 characters, no spaces inside it.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Mondaze";

// Entry gate: one UTF-8 word, 1-20 characters, no whitespace inside.
if (WORD.length < 1 || WORD.length > 20 || /\s/.test(WORD)) {
  throw new Error(`Invalid entry word: ${JSON.stringify(WORD)}`);
}

// Grader output directory. MAKEFUN_OUTPUT_DIR exists only so the entry
// can be tested locally without touching the grader's /output mount;
// when unset, the entry always writes to /output.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });

// Clear previous contents one by one; never remove OUT_DIR itself.
for (const entry of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, entry), { recursive: true, force: true });
}

writeFileSync(join(OUT_DIR, "entry.txt"), WORD, "utf8");
