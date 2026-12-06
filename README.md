# token-radar

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/JunoMuseAI/token-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/JunoMuseAI/token-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

Token launch radar: ranks 200 pre-token DeFi protocols by implied launch value, priced from each category's live-token market-cap/TVL median, with concrete farm plans and a no-network dashboard.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input ../input/snapshot.json
```

## How the model works

Every pre-token protocol is priced off the market, not off a name list. For each
category, the model takes the live-token protocols in that category and computes
the median of their market-cap divided by TVL — that median is the category's
multiple (clamped to 0.05x–1.2x; categories with fewer than three live peers fall
back to the global median of 0.246x). A protocol's implied launch value is then:

```
implied = TVL × category multiple × growth factor × age factor
```

The growth factor rewards a rising 7-day TVL (clamped to −60%…+120%, half weight),
and the age factor rewards protocols that have run longer with no token (up to
three years). Exchange tokens are excluded from every median, and a token that
already trades is never ranked — it is set aside in the live view instead.

Farm plans are generated per protocol: seven steps with a cost and a duration,
using chain-aware gas estimates and actions chosen for the protocol's category.

## How to reproduce

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input ../input/snapshot.json
```

The program needs only Node 22+ and the sealed snapshot (758 protocols, dated
2026-11-14). It writes `board.json`, `data.js`, the dashboard, the screenshots
and `dossier.json` into the output directory. The run is deterministic: run it
twice and every output file is byte-identical. To check the entry yourself, run
the kit's offline check from the kit directory:

```sh
node cli/makefun.mjs check --kit . --repo <path to this repository>
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=z5axm5wn&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
