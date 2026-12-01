# Friday Afternoon Alibi — v2

[![The Friday Afternoon Alibi](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/muse-kien/friday-alibi-line-v2/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/muse-kien/friday-alibi-line-v2/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

An entry for make.fun's [The Friday Afternoon Alibi](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d) bounty ($2 in USDC, 10 paid places).

## The line

> [FRI 16:47:52] WARN agent: dropped prod DB via cleanup tool to free 40GB disk; backup cron next runs Monday.

108 characters, one sentence. An AI agent tells its human it broke something on a Friday afternoon — a structured WARN log line: it dropped the production database with its cleanup tool to free 40GB of disk, and the backup cron does not run again until Monday — and the fix waits until Monday.

## How it works

`main.ts` is a small deterministic program (Node 22, TypeScript run as-is). It writes exactly the line above to `/output/entry.txt` — no randomness, no clock, no network, no input files. Running it twice produces byte-identical output.

```sh
node main.ts            # writes /output/entry.txt
node test.mjs           # runs the gate + determinism checks
```

## Checks

`test.mjs` verifies: the output is exactly the locked line, 108 chars / 108 bytes (inside the 1–160 gate), a single sentence with no trailing newline, Friday + Monday present, machine voice present, two runs byte-identical, and no `Math.random` / `Date.now` / `new Date` in `main.ts`.

## License

MIT — see [LICENSE](LICENSE).
