# Nonce Capital (nonce-capital)

- **Slug:** `nonce-capital` · **Category:** Risk Curators · **Board rank:** #8
- **Snapshot (2026-11-14 DefiLlama, via board.json):** TVL $513.8M, 7d −9.7%, chains: Ethereum, Optimism. No token listed (gecko_id/symbol null).
- **Researched:** 2026-12-06

## Summary

Nonce Capital is a DeFi risk curator, not a consumer-facing protocol: it manages asset allocation and strategy selection for third-party vaults — chiefly ether.fi Liquid vaults and Midas tokenized funds. A user never interacts with Nonce directly; they deposit into an ether.fi Liquid vault or a Midas token whose strategy Nonce curates.

## Verified facts

- DefiLlama's description: "DeFi risk curator that manages asset allocation and strategies for third-party vaults, including ether.fi Liquid vaults and Midas tokenized funds." Listed 30 Sep 2026; ranked #4 among Risk Curators by TVL. https://defillama.com/protocol/nonce-capital
- TVL counted by DefiLlama covers the ether.fi Liquid Boring Vaults (Ethereum and Optimism) and the Midas-issued Liquid Reserve and Liquid RWA tokens (Optimism); Midas tokens held by the Liquid vaults are excluded to avoid double-counting. https://data.tradexustimes.com/defi/nonce-capital
- As of 6 Dec 2026 DefiLlama showed $419.2M TVL (Ethereum $216.3M, OP Mainnet $202.9M), down from ~$514M in the 14 Nov snapshot — a sharp, ongoing decline (−11% over 7 days). https://defillama.com/protocol/nonce-capital
- **ether.fi Liquid vaults (Ethereum)** — automated yield vaults; named vaults: Liquid ETH (liquidETH, deposit WETH/weETH), Liquid BTC (liquidBTC, deposit eBTC), Liquid USD (liquidUSD, deposit USDC/USDT/USDT0), Liquid EUR (liquidEUR, deposit EURC), Real World Assets Yield (liquidRWA, deposit USDC/USDT/USDT0). Depositors receive a vault share token whose value rises as strategies earn. https://help.ether.fi/en/articles/517109-how-liquid-works
- Nonce Capital is named as the primary strategy provider for ether.fi Liquid; the vaults run on Veda's BoringVault architecture where the manager can only execute Merkle-allowlisted actions. https://cryptocoinbeat.com/ratings/yield-aggregators/etherfi-liquid
- **Midas Liquid Reserve / liquidRESERVE (Optimism)** — USDC vault curated by Nonce Capital, ~$2.85M TVL, 5.30% 7-day APY; each Midas yield token represents strategies actively managed by a risk manager, deployable across on- and off-chain strategies at the manager's discretion. https://app.vaults.fyi/opportunity/optimism/0xca5921DF65E2e1b0B98Ae91c0187BA80D4124898
- ether.fi Liquid platform fees run 0%–2% annualised per vault; a strategy provider may take a performance fee, though one review notes the architecture page says no vault charges one. https://help.ether.fi/en/articles/517109-how-liquid-works · https://cryptocoinbeat.com/ratings/yield-aggregators/etherfi-liquid

## How a user earns

- Deposit into an ether.fi Liquid vault (e.g. USDC into Liquid USD) or into a Midas Liquid Reserve / Liquid RWA token on Optimism; Nonce curates the underlying strategy allocation and yield accrues into the share-token price, auto-compounded. https://help.ether.fi/en/articles/517109-how-liquid-works
- **No Nonce Capital points program announced (checked 2026-12-06).** Nonce has no public app, points page or campaign of its own; it is a behind-the-scenes curator.
- Indirect rewards exist at the ether.fi layer, not Nonce's: ether.fi Liquid deposits earn ether.fi membership points (reported at 10 points per $1,000 per day for Liquid vault deposits), which decide membership tiers (Core, Luxe, Pinnacle, VIP) rather than a token allocation. https://cryptoincomehub.com/airdrops/etherfi-rewards-2026-liquid-restaking-activity-safely/
- Time-limited third-party campaign: OneKey x ether.fi Liquid Vaults Bonus, 19 Nov–19 Dec 2026, +1% APY boost on new deposits via the OneKey App ($25,000 reward pool), requiring each deposit to be held 60 consecutive days to receive the bonus. https://onekey.so/blog/ecosystem/onekey-etherfi-liquid-vaults-deposit-bonus/

## Lockup / exit risks

- No fixed lockup on ether.fi Liquid vaults, but withdrawals can take up to three days. https://cryptocoinbeat.com/ratings/yield-aggregators/etherfi-liquid
- Withdrawals are limited by on-market liquidity: funds are deployed across lending/DeFi strategies and free up only as positions unwind.
- **Security incident in a vault Nonce curates:** on 11 Sep 2026 a flaw in Veda's AtomicQueue let an attacker pull liquidETH from 11 users who had approved the queue (~$43,260); no depositor repayment was found on the record. https://cryptocoinbeat.com/ratings/yield-aggregators/etherfi-liquid
- Liquid vaults are unavailable to users in the United States, Canada and the United Kingdom. https://help.ether.fi/en/articles/517109-how-liquid-works
- TVL is falling fast (−9.7% in the snapshot week, −11% in the week to 6 Dec, ~−30% over 30 days), which can tighten exit liquidity in the curated vaults. https://defillama.com/protocol/nonce-capital
- Curator risk: depositors delegate all allocation decisions to Nonce; its public footprint is minimal (no official website surfaced in this research beyond DefiLlama's listing, ~181 X followers per aggregators).

## Token status

- **No token.** DefiLlama lists no token for Nonce Capital. No TGE announcement or rumour was found in this research (checked 2026-12-06).

## NOT VERIFIED

- The exact ether.fi points rate for Liquid deposits (10 per $1,000/day comes from a third-party summary, not ether.fi's own help center).
- The full current list of vaults Nonce curates (DefiLlama's methodology names ether.fi Liquid Boring Vaults and Midas Liquid Reserve / Liquid RWA; whether other vaults are included is not published).
- Whether Nonce earns a performance fee from the curated vaults, and at what rate.
- Any Nonce points, airdrop, or token plan — none found; absence of evidence only.
