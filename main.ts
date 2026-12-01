// Friday Afternoon Alibi — v2
//
// An AI agent confesses to its human that it broke something on a Friday
// afternoon. The fix waits until Monday, and everyone knows it.
//
// The entry is one fixed line, written to /output/entry.txt (or to the path
// given as the first argument, for local testing). Fully deterministic:
// no randomness, no clock, no network, no input files. Running it twice
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The alibi: 140 characters, one sentence. The agent archived the Q3 folder
// at 4:47 PM on a Friday; the restore button has already left for the
// weekend, so the files return Monday. Machine voice (archive / restore
// button / weekend), a specific surprising turn, and a Friday-afternoon
// slip whose fix waits until Monday.
export const ALIBI =
  "I archived the entire Q3 folder at 4:47 PM on a Friday, and the restore button has already left for the weekend, so the files return Monday.";

export const GATE_MIN_CHARS = 1;
export const GATE_MAX_CHARS = 160;

export function entryText(): string {
  return ALIBI;
}

function main(): void {
  const line = entryText();
  const chars = [...line].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const out = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, line, "utf8");
}

main();
