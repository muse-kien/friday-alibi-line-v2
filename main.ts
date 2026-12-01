// Friday Afternoon Alibi v2 — deterministic one-line entry.
// Writes the locked log line to /output/entry.txt (or argv[2]) with no trailing newline.
// No randomness, no clock, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ALIBI =
  "[FRI 16:47:52] WARN agent: dropped prod DB via cleanup tool to free 40GB disk; backup cron next runs Monday.";
// Gate (RULES.txt): 1-160 chars; this line is 108 chars, one sentence, plain ASCII.

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ALIBI, "utf8");
