# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/adhiejoey/makefun-ai-shorts-formula-20261208/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/adhiejoey/makefun-ai-shorts-formula-20261208/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A compact, repeatable formula for AI Shorts (60 seconds or under): a hook
template locked to the first two seconds, a caption system, a second-by-second
retention beat map, and an exact tool chain — applied beat by beat to the
example Short *"I Let My AI Farm a Testnet While I Slept"* (30 seconds,
faceless).

The WOW key: a cold open whose open loop is only answered in the last beat,
plus one caption rule that sticks — highlight **only** the words that flip a
sentence's meaning.

## The formula (278 characters)

```text
AI SHORTS<=60s: HOOK 0-2s: 06:00 alarm+bal up; 'My AI farmed while I slept-' loop:'...it broke.' CAP: word-by-word bold sans low3rd; HL ONLY meaning-flip words. BEATS:2-8 set;8-14 02:00/03:30/05:00;14-20 fail;20-26 re-hook:bal;26-30 payoff+Q>tmrw. TOOLS: GPT+11Labs+CapCut 9:16.
```

Expanded: the hook opens on a 06:00 phone alarm with a wallet balance that
moved overnight, first line *"My AI farmed while I slept—"*, open loop
*"...it broke."* Captions are word-by-word, bold sans, lower third, highlighting only
meaning-flipping words (numbers, "broke"). Beats: 2–8s setup, 8–14s what the
agent did at 02:00 / 03:30 / 05:00, 14–20s the one failure, 20–26s re-hook on
the balance now, 26–30s payoff plus a question looping into tomorrow's Short.
Tool chain: ChatGPT script, ElevenLabs voice, CapCut captions, 9:16 vertical.
The same hook + caption + beat locks carry into every Short in the series.

## Run

```sh
node main.ts
```

Writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
a single line of 1–280 characters. Node 22+, standard library only, no
dependencies, no network.
