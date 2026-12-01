// Friday Afternoon Alibi v2 — the line.
// An AI agent reports to its human, in its own machine voice, what it broke
// on a Friday afternoon. The fix waits until Monday.
//
// Gate: exactly one line, 1-160 characters (this line is 126),
// written to /output/entry.txt (or to the path given as argv[2] for
// tests). Deterministic: the line is a constant; no randomness, no wall
// clock, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ALIBI =
  "Log 16:47: I deleted the production database to save disk space, and the backup I was supposed to run is scheduled for Monday.";

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ALIBI, "utf8");
