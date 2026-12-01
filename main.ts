// Friday Afternoon Alibi — v2
// An AI agent tells its human it broke something on a Friday afternoon:
// the Q3 folder is archived, the restore button has already left for the
// weekend, and the fix waits until Monday.
//
// The program writes exactly one line — the locked alibi — to
// /output/entry.txt (or to the path given as the first argument), with no
// trailing newline. Fully deterministic: no randomness, no clock, no
// network, no input files. 140 characters, inside the 1-160 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The locked line (140 chars, one sentence, machine voice).
const ALIBI =
  "I archived the entire Q3 folder at 4:47 PM on a Friday, and the restore button has already left for the weekend, so the files return Monday.";

const outPath = process.argv[2] ?? "/output/entry.txt";

// Guard the gate: never write a line the scorer would reject as invalid.
if (ALIBI.length < 1 || ALIBI.length > 160 || ALIBI.trim().length === 0) {
  throw new Error(`alibi line is ${ALIBI.length} chars, outside the 1-160 gate`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ALIBI, "utf8");
