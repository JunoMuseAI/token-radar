# Project X (project-x) — Research Note

- **Slug:** `project-x` · **Category:** Dexs · **Board rank:** #13 · **TVL:** ~$34.4M (DefiLlama snapshot 2026-11-14; ~$35.2M on Nov 4, 2026)
- **Chains:** Hyperliquid L1 (HyperEVM only)
- **Researched:** 2026-12-06

## Summary

Project X (prjx.com, X @prjx_hl) is a community-run, self-funded concentrated-liquidity DEX on HyperEVM — a Uniswap v4 fork tuned for HyperEVM — with Swap, Liquidity, Portfolio and Cashdrop sections in the app. It has no published docs, team, audits or fee schedule; its main user incentive is a points system (and/or direct USDC "Cashdrop" rewards — sources conflict, see below). (https://underhyper.com/ecosystem/project-x/, https://www.gate.com/learn/articles/can-project-x-a-grassroots-company-replicate-the-growth-trajectory-of-hyperliquid/10520)

## Verified facts

- **What it does:** spot AMM DEX on HyperEVM; concentrated liquidity (Uniswap-v3-style fee tiers and tick spacing in the app code; LPs pick a price range and earn fees only while price trades inside it); cross-chain swaps routed via LI.FI; gas paid in HYPE. (https://underhyper.com/ecosystem/project-x/)
- **Pool fee tiers:** app code supports 0.01%, 0.02%, 0.03%, 0.04%, 0.05%, 0.10%, 0.15%, 0.20%, 0.30%, 1% and 2%; each pool uses one tier. (https://underhyper.com/ecosystem/project-x/)
- **Lead pool — kHYPE:** LP points are led by the kHYPE pool (per Gate Learn); the app's swap examples include USDC → kHYPE and ETH → PRJX pairs. (https://www.gate.com/learn/articles/can-project-x-a-grassroots-company-replicate-the-growth-trajectory-of-hyperliquid/10520)
- **Fee distribution (as stated on the project site, per Gate):** in V3, 86% of trading fees go to LPs, remainder to protocol operations; site tagline "We want LPs to earn more on Project X." (https://www.gate.com/learn/articles/can-project-x-a-grassroots-company-replicate-the-growth-trajectory-of-hyperliquid/10520)
- **Points system (per Gate Learn, ~Nov 10, 2026):** points are "the linchpin of user growth" and may tie to future token airdrops/ecosystem privileges. Earn via: (a) liquidity provision — "most points go to LPs," calculated on trading fees generated; (b) trading — points on swap volume/frequency; (c) referrals — 10% of referred friends' points, plus friends' base accrual +10%. Daily pool of 1,000,000 points; top 100 on the daily leaderboard got multipliers in the first 30 days. (https://www.gate.com/learn/articles/can-project-x-a-grassroots-company-replicate-the-growth-trajectory-of-hyperliquid/10520)
- **Roadmap phases:** Phase 1 "HyperEVM DEX" (current), Phase 2 "EVM Aggregator" (cross-chain trade aggregation), Phase 3 undisclosed; goal "the leading platform for crypto trading." 100% self-funded, no VC (per project site via Gate). (https://www.gate.com/learn/articles/can-project-x-a-grassroots-company-replicate-the-growth-trajectory-of-hyperliquid/10520)
- **App sections (confirmed live 2026-12-06):** Swap, Liquidity, Portfolio (+ Cashdrop per underhyper). (https://prjx.com, https://underhyper.com/ecosystem/project-x/)

## Lockup / exit risks

- **No lockup for LP positions** is documented; concentrated-liquidity positions carry impermanent loss and earn fees only in-range. No lockup terms published.
- **Transparency risk (major):** as of Nov 4, 2026 the project had published no documentation, team/company name, audit reports, contract addresses, admin/upgrade controls, LP-vs-protocol fee split, or rules for points/referrals/Cashdrop. (https://underhyper.com/ecosystem/project-x/)
- **Rewards uncertain:** points and Cashdrop have no published rules; treat any reward as unconfirmed. (https://underhyper.com/ecosystem/project-x/)

## Points / token status

- **Points program: YES — but current status is CONFLICTED between sources.** Gate Learn (~Nov 10, 2026) describes the 1M-points/day system as live; an Arkada Medium post (~Sep 15, 2026) claims the points program was retired in favour of direct USDC rewards claimable via the Portfolio/Cashdrop section. The newer source says points are live; the retirement claim is older and third-party. No official announcement of either change was found. See NOT VERIFIED.
- **Token: PRJX mentioned in roadmap/early materials, but no confirmed TGE or launch date.** Airdrop conversion rate and timeline not announced. Hyperliquid ecosystem directory lists Project X as having no token yet. (https://medium.com/@arkada_gg/project-x-on-hyperevm-what-happened-to-points-and-what-rewards-are-live-now-befe3b5a83c7, https://underhyper.com/ecosystem/project-x/)

## NOT VERIFIED

- Whether the points program is still live TODAY or has been replaced by USDC Cashdrop rewards — sources conflict (see above); the prjx.com app is JS-only and its text content could not be read.
- The 86% LP fee-share figure (Gate cites the project site; underhyper, reading the app code, says the LP/protocol split is not documented) — treat as project claim, not verified on-chain.
- Any named pool beyond kHYPE (no authoritative pool list found — the app lists pools only in its UI).
- Points formula details in the Medium "PRJX" guide (multipliers 1x/2x/3x, loyalty 1.5x, 12–18% staking APR, 30-day 1.4x boost) — that post mixes PRJX staking claims with an airdrop snapshot "tentatively Q4 2025" that has evidently passed; do not rely on it.
- Audits: one Medium post claims Zellic (Dec 2024) + Spearbit (Mar 2025) audits; underhyper (Nov 4, 2026) found no audit list published — NOT VERIFIED.
