# Placard from 3026: Explain a 2026 Household Object to Future Archaeologists

[![Bounty](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/ichwann12/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/ichwann12/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

One deadpan, single-sentence museum wall card from the year 3026, explaining
an ordinary 2026 household object — a toilet plunger — to future
archaeologists. Flat curatorial voice, concrete particulars (rubber cup on a
wooden stick, kept beside the toilet, discussed in none of them), and a joke
that lands on its own: a tool whose entire purpose was to fix a problem
nobody admitted had happened.

## Entry

> Toilet plunger, c. 2026: a rubber cup on a wooden stick, kept beside the toilet in every home and discussed in none of them, whose entire purpose was to fix a problem nobody admitted had happened.

196 characters, one sentence, inside the 1–280 gate.

## How it runs

`main.ts` (Node 22+, stdlib only) writes the text to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) and
self-checks the gate before writing: 1–280 characters, not only whitespace,
exactly one sentence (the check counts only true sentence terminators, so the
abbreviation period in "c. 2026" is not miscounted).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Strategy

The board's early titles cluster on the TV remote and the drip coffee
machine, so this entry picks a distinctive, universal object nobody else is
likely to lead with, and wins on the judge's criteria in order: true
single-sentence wall card, wit that needs no explanation, specificity in the
object's real habits, deadpan realism with no wink, and economy — nothing
after the punch.
