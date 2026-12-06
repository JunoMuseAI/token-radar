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

## Limitations & what the radar does not do

This radar reads one frozen picture of the protocol universe and nothing else.
The snapshot was taken on 2026-11-14, so everything it says is about that day:
a protocol that launched its token the week after, raised a round, or saw its
TVL collapse in the meantime is still scored exactly as it stood on the 14th.
Nothing in this repository fetches a live price, a live TVL, or a live listing,
and re-running the program against the same file gives the same board forever.

An implied launch value is a model's opinion, not a price target and not a
promise of what a token would trade at. It is built by comparing a protocol
with the tokens its category already has, and that comparison can be wrong in
both directions: a category whose live tokens are themselves overvalued will
flatter every newcomer in it, while a genuinely novel protocol with no close
peers gets priced off a global fallback that knows nothing about what makes it
different. A high rank means "large and growing, in a category the market
currently pays well for" — it does not mean the token, if it ever exists, will
open anywhere near the number shown.

The farm plans are written against what each protocol looked like at snapshot
time: its chain, its category, and the kind of activity that category usually
rewards. They assume the protocol's own documentation and interfaces still say
the same things they said then. If a protocol has since changed its points
program, shut its testnet, added a deposit cap, or been exploited, the plan
will not know. Treat every step as a starting sketch to check against the
protocol's current docs before spending anything, and never spend more than
the gas and deposit figures quoted — the plan's costs are estimates, not quotes.

Finally, nothing here is investment advice. The radar cannot tell you whether
a token will launch, whether a launch will be fairly distributed, or whether
farming a protocol is worth your time and money. It ranks possibilities from
one old dataset; the decision to act on any of them is yours alone.

## Data sources

Every number on the board comes from a single file: the sealed DefiLlama
snapshot of 758 protocols, captured on 2026-11-14 and shipped with the bounty
kit. The program reads four fields from it for each protocol: the total value
locked in US dollars, the seven-day change in that total, the date the protocol
was first listed, and — for protocols whose token already trades — the market
capitalisation. The first three fields score the pre-token protocols; the
market capitalisation is used only to price the live-token peers that set each
category's multiple. No other field in the snapshot is read, and no field is
ever edited or re-weighted by hand.

Nothing else feeds the program. It makes no network request at all, so it
cannot see exchange prices, funding rates, social sentiment, or any index that
updates during the day. In particular, the Gate exchange API and the
alternative.me fear-and-greed feed — both of which the wider project uses for
its market dashboard — play no part in this repository: no price in the board
comes from Gate, and no mood score from alternative.me influences a rank.
If a number on the board looks stale, that is by construction: the board is a
photograph of 2026-11-14, and the only way to freshen it is to score a newer
snapshot, which the sealed input does not provide.

The snapshot also carries the watchlist itself: the forty protocols the bounty
asks the board to cover, defined as pre-token protocols holding at least fifty
million dollars of TVL and not a wrapped, staked, or bridged product of
something that already trades. The board must contain every one of them; the
other 160 rows are the early radar's own additions, chosen by TVL from the
pre-token protocols below that floor.

---

<sub>Entered on [make.fun](https://make.fun/?ref=z5axm5wn&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
