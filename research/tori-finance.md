# Tori Finance (tori-finance) — Research Note

- **Slug:** `tori-finance` · **Category:** Basis Trading · **Board rank:** #15 · **TVL:** ~$77.4M (DefiLlama snapshot 2026-11-14; $77.3M on Nov 22, 2026)
- **Chains:** Ethereum only (per DefiLlama; trUSD/strUSD also bridged to Monad, Pharos, Arbitrum, Solana via Chainlink CCIP and trUSD on Canton, per Tori docs FAQ)
- **Researched:** 2026-12-06

## Summary

Tori Finance is a synthetic-dollar protocol: users swap USDC/USDT for trUSD (backed by delta-neutral trading positions, not bank cash) and stake it for strUSD, an ERC-4626 receipt token whose exchange rate rises as the off-chain market-neutral book earns. The book is mostly global money-market carry (borrow low-rate USD, deposit in higher-rate currencies, hedge FX back to USD) plus futures basis/cash-and-carry and calendar spreads, executed through regulated institutional desks. Seed round led by Delphi Ventures; RockawayX is vault curator and anchor LP; reserves attested in real time by Accountable (TEE + ZK proofs). (https://decrypt.co/374400/tori-brings-institutional-trades-on-chain-fills-50m-before-launch, https://docs.tori.finance/faq/general)

## Verified facts

- **Products:** trUSD (synthetic dollar, minted 1:1 from USDC/USDT; designed to track $1) and strUSD (staked trUSD; ERC-4626 vault share, liquid/transferable ERC-20, composable on Morpho, Pendle, Curve). (https://docs.tori.finance/quickstart, https://decrypt.co/374400/tori-brings-institutional-trades-on-chain-fills-50m-before-launch)
- **Vault — Tori Ecosystem Vault (on Upshift, curated by RockawayX):** TVL ~$9.3M (Trading Strategy, Dec 2, 2026), 3M net return 5.6%, lifetime 5.1%, 3M volatility 0.6%, Sharpe 9.7; denomination trUSD; share token etrUSD; 10 bps mint fee on USDC/USDT deposits; 7-day lockup. (https://tradingstrategy.ai/vaults/tori-ecosystem-vault)
- **How a user earns:** (1) swap USDC/USDT/AUSD for trUSD in the Tori app (no verification needed for swaps; no minimum swap per docs); (2) stake trUSD for strUSD — rewards accrue automatically via rising strUSD/trUSD exchange rate, no claiming; (3) use trUSD/strUSD in DeFi integrations (Pendle PT/YT markets, Morpho and Curvance looping per Nov 9 announcement) to earn Cores multipliers. (https://docs.tori.finance/quickstart, https://docs.tori.finance/resources/cores#yt-lock)
- **Fees (official docs FAQ):** staking free; mint/redeem 0.1% (10 bps, verified participants only); performance fee 10% of rewards; management fee 0.2%/yr; protocol keeps a share of gross carry as revenue before rewards are distributed; published rates are net. (https://docs.tori.finance/faq/general, https://tradingstrategy.ai/vaults/tori-ecosystem-vault)
- **Points — "Cores" (official docs):** points for contributing to protocol growth. Earn by holding trUSD, staking strUSD, and using integrated DeFi protocols; referral pays 10% of the referred friend's Cores on top. Season 1 began June 23, 2026 with the pre-deposit phase (30 Cores per $ per day, 2x boost — the largest boost planned); that phase is complete and the vault converted to the Ecosystem Vault. **Cores are explicitly "not a promise of any token or payment"** and their future use "has not been decided." (https://docs.tori.finance/resources/cores#yt-lock, https://docs.tori.finance/faq/general)
- **YT Lock:** app Earn-page tab locks Pendle YT-strUSD / YT-trUSD for a higher Cores multiplier; **once locked, YT cannot be withdrawn** (irreversible). (https://docs.tori.finance/resources/cores#yt-lock, https://airdropbuzz.com/airdrop/tori-finance-airdrop)
- **Launch facts:** $50M pre-deposit cap filled in seven days (July 2026); strUSD advertised at 12% APY at launch; seed round led by Delphi Ventures (amount/valuation undisclosed). (https://decrypt.co/374400/tori-brings-institutional-trades-on-chain-fills-50m-before-launch, https://research.moni.ai/articles/tori-finance)
- **Oversight:** Accountable publishes continuous reserve attestations at tori.accountable.capital; RockawayX independently monitors off-chain positions and capital flows; contracts audited by Sherlock and Nethermind; Hypernative threat monitoring; upgrades under 24-hour timelocks; no party can mint unbacked tokens even holding all multisig keys (per project). (https://pro.edgex.exchange/en-US/news/article/tori-finance-50m-ethereum-yield-launch, https://docs.tori.finance/quickstart)

## Lockup / exit risks

- **strUSD unstaking: 7-day cooldown** before trUSD is claimable; then swap trUSD back to USDC/USDT at market rates. (https://docs.tori.finance/quickstart)
- **YT Lock is irreversible** — locked Pendle YT cannot be withdrawn. (https://docs.tori.finance/resources/cores#yt-lock)
- **Ecosystem Vault (Upshift):** 7-day lockup; soft lock-up terms replaced an earlier 30-day hard lock after the pre-deposit phase ended. (https://tradingstrategy.ai/vaults/tori-ecosystem-vault, https://airdropbuzz.com/airdrop/tori-finance-airdrop)
- **Off-chain / counterparty risk:** backing is trading positions held with external custodians; direct holdings can lose value through trading losses, custodian/counterparty failure, or trUSD trading below $1. Neither token is insured. (https://tradingstrategy.ai/vaults/tori-ecosystem-vault, https://docs.tori.finance/faq/general)
- **Yield reality check:** the advertised 12% APY is a launch figure; Trading Strategy shows 5.1% lifetime / 5.6% 3M net. A MONI Research review (Aug 2026) found the live book was ~63% money markets, ~20% delta-neutral futures, ~17% cash, with calendar spreads/options not yet allocated, and the realized strUSD APY on Accountable's feed reading 0.00 at that time. (https://research.moni.ai/articles/tori-finance)

## Points / token status

- **Points: YES — "Cores", Season 1 live** (see above). No snapshot, allocation, TGE or claim date announced; Cores are not a promise of a token or payment. (https://docs.tori.finance/resources/cores#yt-lock)
- **No token / TGE announced (checked 2026-12-06).** No separate Tori governance token announced; trUSD/strUSD are product tokens, not governance tokens.

## NOT VERIFIED

- Current Cores emission rate for Season 1 post-pre-deposit (docs say rates are set per season; only the pre-deposit 30 Cores/$/day is stated — current multipliers live in the app's DeFi page).
- Current strUSD APY (app shows a live rate; 5.1–5.6% figures are Dec 2, 2026 snapshots).
- Current book composition (63/20/17 split is from Aug 2026; the mix may have changed).
- Minting eligibility: minting trUSD is for KYC-verified users while swapping needs no verification (per docs via third-party guides) — the exact verification flow was not verified on the app itself.
