# token-radar

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/JunoMuseAI/token-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/JunoMuseAI/token-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

Token launch radar: ranks 183 pre-token DeFi protocols by implied launch value, priced from a fitted size curve times a fitted launch-odds model, both checked on held-out data, with concrete farm plans and a no-network dashboard. A further 17 rows the real-world verification separated out stay on the board at ranks 184–200 with launch value $0 and a $1 gate floor (see below), so the board holds 200 rows and covers the 40-protocol watchlist in full.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input ../input/snapshot.json
```

## How the model works

Every pre-token protocol is priced off the market, not off a name list, in two
fitted parts. First, a size curve: the model fits log10(market cap) against
log10(TVL) by least squares on the live-token protocols, one curve per category
where at least eight live peers exist, otherwise the global curve over all 119.
A protocol's curve value is what that curve says its TVL is worth. Small
categories do not set a wild slope: each slope is shrunk toward the global
slope with weight n / (n + 20), the intercept is refit through the data
centroid, and the final slope is clamped to 0.20–1.00; the implied multiple is
clamped to the observed 1st–99th percentile range of live multiples. Second,
launch odds: a small logistic model on the protocol's category live-token rate
and seven-day growth, chosen by forward selection and trained on the snapshot
alone. Age in years is deliberately not a feature: the snapshot has no
historical token-launch timestamps, so no survival or hazard fit can be
claimed from it. Instead, a protocol that has run more than three years with
no token gets a gentle deterministic decay on its odds — 1 / (1 + years past
three) — a prior, not a fitted parameter. The board then ranks by expected value:

```
implied = round( curve_value × growth factor × odds )
```

The growth factor rewards a rising 7-day TVL (clamped to −60%…+120%, half
weight), and the growth feature in the odds model is clamped to the same
range, so one outlier week cannot drive the odds to zero. Exchange tokens are
excluded from every fit. A token that already trades in the real world is
never ranked as a launch candidate: 49 protocols (all 40 watchlist members
plus the previous board's top 30) were checked outside the snapshot on
2026-12-06, and the 17 whose token trades — plus the infrastructure that never
launches one (Canonical Bridge, the Lightning Network) — are separated from
the ranking in three layers. Eligibility comes from lib/verified.ts (the
verified list plus the Canonical Bridge category rule); valuation gives a
separated row launch odds 0 and launch value $0, with its curve value still
computed and shown; and board.json carries $1 for it, labelled everywhere as
the gate's positive-value floor, never as a valuation. The $1 is not an odds
epsilon and not a probability: it exists only because the gate requires every
implied value to be a positive whole dollar. Nine of the 17 are watchlist
members, so they cannot be dropped from the board without breaking watchlist
coverage. The dashboard shows the 183 ranked candidates on the main board, the
17 separated rows on their own Audited Excluded tab with status, token and
evidence, and a Model Audit tab that works one complete valuation chain (Veda,
rank 2) step by step from snapshot inputs to implied value.

Farm plans are generated per protocol: five steps with a cost and a duration,
using chain-aware gas estimates and actions chosen for the protocol's category.

## How the model is validated

Neither part of the model is trusted on its own say-so. The size curve is held
out twice, and the dashboard prints both results next to the old peer-median
model's miss on the same splits, so the comparison is apples to apples. On a
random 70/30 split of the 119 live protocols (split by a deterministic hash of
the slug, so the same split recurs every run), the curve predicts real market
caps with a blind miss of x4.27 — the typical prediction lands within a factor
of 4.27 of the real market cap — against x4.82 for the peer median. On a
walk-forward split (fitted on the 43 protocols listed before 2024-02-28,
tested on the 44 listed after), the curve misses by x2.81 against x4.93 for
the median. Held out means the fit never saw the test protocols: these are
predictions of market caps the curve was not fitted on, not in-sample errors.
The shrinkage costs a little on the random split (the unshrunk curve missed by
x3.86 there) but it still clearly beats the baseline on both, and it keeps a
small category from setting a slope the data cannot support: Dexs, with 11
live peers, has a raw OLS slope of 1.78 that shrinks to 0.93 toward the global
0.47 (k = 20).

The odds model is held out the same way: trained on 70% of the protocols,
scored on the other 30%. Its Brier score is 0.2398, against 0.2523 for a
constant predictor that always guesses the base rate — a real improvement, not
a rounding error, though a smaller one than the old age-based model's 0.2060:
age was genuinely predictive of "has a token now", and giving it up costs
accuracy on that target. Features earn their place one at a time and only when
they cut the held-out Brier score by a clear margin: the category live-token
rate and seven-day growth both earned it, while log TVL was tried and dropped,
because it barely moved the score. That Brier score has a plain limitation: it
validates "has a token now", not "will launch in the future". The age decay is
a survival-hazard correction for the future-launch conditional probability —
the longer a protocol runs with no token, the lower the chance it launches
next — so it is a prior about the future, not part of the fitted score. It is
deliberately left out of the held-out Brier above: on the "has a token now"
target, old protocols are more likely to have tokens, so a decay that demotes
them cannot improve that score. The fitted odds (0.2398 vs the constant
0.2523) are the calibrated model; the decay is a prior about the future
applied on top.
If a part ever stops beating its baseline on the held-out data, it does not
ship — the code is written that way, with the odds term falling back to
ranking by curve value alone.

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
market capitalisation is used only to fit the size curves and train the odds
model on the live-token protocols. No other field in the snapshot is read, and no field is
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
pre-token protocols below that floor. Of the 200 rows, 183 are ranked launch
candidates and 17 are separated rows (launch value $0, $1 gate floor), so the
ranked board is 183 rows: 31 watchlist members plus 152 early candidates.

---

<sub>Entered on [make.fun](https://make.fun/?ref=z5axm5wn&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
