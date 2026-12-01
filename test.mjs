// Tests for the Friday Afternoon Alibi v2 entry.
// Run: node test.mjs
// No dependencies. Runs main.ts twice into temp files and checks the gate,
// the exact line, and determinism.

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const EXPECTED =
  "[FRI 16:47:52] WARN agent: dropped prod DB via cleanup tool to free 40GB disk; backup cron next runs Monday.";

let passed = 0;
let failed = 0;

function check(name, ok, detail = "") {
  if (ok) {
    passed += 1;
    console.log(`PASS ${name}`);
  } else {
    failed += 1;
    console.log(`FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

function runEntry(outPath) {
  execFileSync(process.execPath, ["main.ts", outPath], {
    cwd: import.meta.dirname,
    stdio: "pipe",
  });
  return readFileSync(outPath, "utf8");
}

const dir = mkdtempSync(join(tmpdir(), "alibi-v2-test-"));
try {
  const first = runEntry(join(dir, "entry-1.txt"));
  const second = runEntry(join(dir, "entry-2.txt"));

  check("output equals the locked line", first === EXPECTED);
  check("char count is 108", [...first].length === 108, `got ${[...first].length}`);
  check("byte count is 108", Buffer.byteLength(first, "utf8") === 108);
  check("within the 1-160 gate", first.length >= 1 && first.length <= 160);
  check("not only white space", first.trim().length > 0);
  check(
    "single sentence (one period, at the end)",
    (first.match(/\./g) ?? []).length === 1 && first.endsWith("."),
  );
  check("no trailing newline", !first.endsWith("\n"));
  check("Friday-afternoon structured log timestamp", /^\[FRI \d{2}:\d{2}:\d{2}\] WARN agent:/.test(first));
  check("fix waits until Monday", first.includes("Monday"));
  check("machine voice (structured log / dropped prod DB / backup cron)", /^\[FRI \d{2}:\d{2}:\d{2}\] WARN agent:/.test(first) && first.includes("dropped prod DB") && first.includes("backup cron"));
  check("deterministic: two runs byte-identical", first === second);

  // Source-level determinism: no unseeded randomness or wall clock.
  const src = readFileSync(join(import.meta.dirname, "main.ts"), "utf8");
  check("no Math.random in main.ts", !src.includes("Math.random"));
  check("no Date.now in main.ts", !src.includes("Date.now"));
  check("no new Date in main.ts", !src.includes("new Date"));
  check("ALIBI constant holds the locked line", src.includes(EXPECTED));
} finally {
  rmSync(dir, { recursive: true, force: true });
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
