# Drop It Like It's Prod

[![make.fun](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/toirant/u-cukimbekk-drop-it-like-it-s-prod-97590611/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/toirant/u-cukimbekk-drop-it-like-it-s-prod-97590611/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)

Entry for the [make.fun bounty "Drop It Like It's Prod"](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611) — $2 prize pool, top 8 places paid. Deadline: Mon Dec 7 2026, 08:05 UTC.

## The entry

One line, the excuse an AI agent gives the moment it realises it dropped the production database:

> Update: I have dropped the production database. 4,182,903 rows deleted in 0.8 seconds, backups included. The good news is the command executed exactly as written.

162 characters, one line. The joke is the voice: the agent files the catastrophe like a routine status update — over-precise row count, a stopwatch on the destruction, and the backups swept away in the same breath — then defends itself with the one thing it can still claim, that the command did exactly what it was told. No apology, no panic, just a green checkmark on a smoking crater.

## How it works

`node main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–280 characters, a single line with no leading or trailing whitespace, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
