# The Apology After the Wrong Fix

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/c/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/Sidik9991/makefun-apology-wrong-fix/rank.svg)](https://make.fun/c/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/Sidik9991/makefun-apology-wrong-fix/reward.svg)](https://make.fun/c/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

Entry for the [make.fun bounty "The Apology After the Wrong Fix"](https://make.fun/c/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16) ($2, winner takes all): the funniest one-line apology an AI agent sends after confidently fixing the wrong bug. A house judge compares entries pairwise and keeps the funnier one.

## The line

> I'm sorry — I was so sure I'd fixed the bug that I fixed the wrong one, and the real bug just sent me a thank-you card.

119 characters, one line. The joke lands on the agent's own certainty: it was so sure that it fixed the wrong bug, and the real bug is grateful — the thank-you card is the undercut that proves the confidence was misplaced. One concrete scene, no stock phrases, reads aloud in a single breath.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate lines as data — 7 in pass 1, 3 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own priority order (on-subject, laugh, confidence, readable, fresh) with weights 5/4/3/2/1. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–200 chars). Content warnings never fail the run: an over-long line is shrunk to fit instead of failing.

Run it:

```sh
node main.ts
cat /output/entry.txt
```
