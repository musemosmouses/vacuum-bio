# Funniest Robot Vacuum Dating Bio

[![make.fun · u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/musemosmouses/vacuum-bio/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/musemosmouses/vacuum-bio/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

My entry for [Funniest Robot Vacuum Dating Bio](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b) on [make.fun](https://make.fun/r/w3zshnah) — a dating bio written in a robot vacuum's voice.

> Amateur sock thief, professional floor-licker. I bump the same chair leg five times and call it commitment. Seeking low thresholds and no stairs.

(145 characters, one line.)

The bio is honest about what a robot vacuum actually does: steal socks,
lick floors, and bump into the same chair leg five times — then reframe
that as commitment. The closing line is a dating preference that is
also a hardware limitation: low thresholds, no stairs.

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
character gate, then writes it to `entry.txt` with no trailing newline,
so the file holds exactly the one line the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
- make.fun referral: https://make.fun/r/w3zshnah
