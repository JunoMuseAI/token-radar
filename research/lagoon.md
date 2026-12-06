# Lagoon (lagoon) — Research Note

- **Slug:** `lagoon` · **Category:** Onchain Capital Allocator · **Board rank:** #14 · **TVL:** ~$151.3M (DefiLlama snapshot 2026-11-14; ~$143–149M in early Dec 2026 listings)
- **Chains:** 23 per DefiLlama (Ethereum, Arbitrum, Base, Binance, Avalanche, Plasma, Hyperliquid L1, TAC, Hemi, Linea, Rayls, Monad, Robinhood Chain, Optimism, Katana, Sonic, Mantle, Arc, Berachain, Flare, Polygon, Unichain, World Chain)
- **Researched:** 2026-12-06

## Summary

Lagoon Finance (lagoon.finance) is vault infrastructure, not a single strategy: it provides ERC-7540 asynchronous vaults (built on Safe + Zodiac modules) that let independent curators launch and run on-chain yield funds across 18+ EVM chains. Users deposit into a specific curator's vault and earn that vault's strategy yield; Lagoon itself takes 10% of curator fees. Over 800 vaults deployed since inception (per Lagoon blog). (https://lagoon.finance/blog/vault-governance-roles, https://lagoon.finance/blog/deploy-permissionless-vault, https://lagoon.finance/blog/building-yield-strategy)

## Verified facts

- **What it does:** permissionless Vault Factory — anyone can deploy a production-ready vault on 18+ EVM chains in one session, no gatekeepers, no minimum TVL; each vault gets a shareable app link (`app.lagoon.finance/vault/[CHAIN_ID]/[VAULT_ADDRESS]`). (https://lagoon.finance/blog/deploy-permissionless-vault)
- **Governance roles (ERC-7540, enforced on-chain):** Vault Administrator (config/fees/allowlist, cannot move funds), Valuation Provider (submits NAV, cannot settle), Curator (only role that executes trades/settles requests — typically a Safe multisig or MPC wallet), Whitelist Manager, Delay Proxy Admin (time-locked upgrades). Curator and valuation provider must be separate entities; contracts enforce the separation. (https://lagoon.finance/blog/vault-governance-roles)
- **Named vaults / curators on the platform:**
  - **Syntropia USDC** (Ethereum, share token synUSD+, ~$11.8M TVL, lifetime gross ~8.2%): diversified DeFi strategies — DEX LP, money-market lending, yield-bearing/fixed-income, arbitrage, points/airdrop farming; curator Syntropia. (https://tradingstrategy.ai/trading-view/vaults/syntropia-usdc)
  - **Noon tacUSN** (Ethereum, share token tacUSN): Noon pre-deposit vault — sUSN yield + Noon governance points + Tulipa delta-neutral strategies + TAC rewards. (https://tradingstrategy.ai/vaults/noon-tacusn)
  - **Liquity V2 BOLD ecosystem vault:** passive cross-chain BOLD liquidity across 8+ chains (feUSD/BOLD/USDC, BOLD/USDAF/fxUSD/USDC, BOLD/NECT/HONEY pairs); 1-day redemption processing. (https://airdrops.io/liquity/)
  - **Attrius Capital vaults** (e.g. atrUSD-LAGOON, atrETH-LAGOON): daily liquidity, NAV-strike settlement. (https://www.attrius.capital/docs)
  - Other curators listed: 9Summits, DAMM Capital, Gami, Hub Capital, SmarDex, Tulipa Capital, 722 Capital, Odyssey Digital AM. (https://github.com/tradingstrategy-ai/web3-ethereum-defi/blob/HEAD/eth_defi/data/curators.md, https://magicsquare.io/store/projects/lagoon-finance)
- **Fees (typical ranges, per Lagoon blog):** management fee 0.5–2% p.a.; performance fee 10–20% above a high-water mark; Lagoon protocol fee is 10% of curator fees (zero-fee vaults pay nothing). (https://lagoon.finance/blog/building-yield-strategy)
- **How a user earns:** connect wallet at lagoon.finance, pick a public vault, deposit the underlying asset (e.g. USDC), receive ERC-20 vault share tokens; yield accrues via rising share price / NAV; strategies range from stablecoin lending (typical 3–8% APY per Lagoon) to basis/arbitrage and points farming. (https://lagoon.finance/blog/building-yield-strategy, https://getblock.io/marketplace/projects/lagoon/)
- **Settlement mechanics:** async ERC-7540 — deposits/redemptions queue and settle at the next NAV strike at curator-chosen cadence; deposit and withdrawal requests settle at the newly calculated NAV. (https://lagoon.finance/blog/building-yield-strategy, https://www.attrius.capital/docs)

## Lockup / exit risks

- **No protocol-level lockup, but exits are NOT instant:** redemptions are queued and settle only when the curator strikes NAV at the vault's cadence (e.g. BOLD vault: 1-day processing; Attrius: next NAV strike). Users bear the delay and the NAV at settlement time. (https://lagoon.finance/blog/building-yield-strategy, https://airdrops.io/liquity/)
- **Curator risk is the whole risk:** strategy risk sits with each vault's curator; Lagoon provides infrastructure only. Some vaults are whitelisted/permissioned (Whitelist Manager role). (https://lagoon.finance/blog/vault-governance-roles)
- **Some vaults can be abandoned:** e.g. the Noon tacUSN vault is flagged on Trading Strategy as down >95% from peak and "missing in the protocol's primary website." (https://tradingstrategy.ai/vaults/noon-tacusn)
- **Config risk:** some vault parameters are immutable once deployed; others changeable only after a time-lock. (https://lagoon.finance/blog/deploy-permissionless-vault)

## Points / token status

- **No points program announced (checked 2026-12-06).** No Lagoon-native points season found; individual vaults may farm third-party points (e.g. Noon points, Syntropia points farming) — those belong to the underlying strategies, not Lagoon.
- **No verified protocol token.** DefiLlama lists no market cap / token for Lagoon. (Board data: `mcap_usd: null`.)

## NOT VERIFIED

- "LAGOON"/"LGN" tokens appearing in search results (a Solana pump token on Solscan; a Bitget page claiming LAGOON/WETH on Uniswap V3 Base with ~$3,314 mcap; a liquidity.land article claiming a 2023 TGE and LGN governance token for a "lending/borrowing" Lagoon) — these descriptions do NOT match lagoon.finance vault infrastructure and are NOT verified as the protocol's token; treat as unrelated or spoof tickers.
- A ranked list of the largest Lagoon vaults by TVL (no authoritative leaderboard was retrieved; Syntropia USDC at ~$11.8M is one data point, not necessarily the largest).
- Whether any individual Lagoon vault currently runs a points campaign tied to a Lagoon token — none found.
