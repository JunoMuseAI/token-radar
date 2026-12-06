# RockawayX (rockawayx) — Research Note

- **Slug:** `rockawayx` · **Category:** Risk Curators · **Board rank:** #12 · **TVL:** ~$292.5M (DefiLlama snapshot 2026-11-14)
- **Chains:** Ethereum, Solana, Pharos, Monad, Sei, Base, Binance, Citrea, Etherlink, Plume Mainnet (DefiLlama)
- **Researched:** 2026-12-06

## Summary

RockawayX is a digital-asset investment firm (founded 2018, ~$2B AUM across venture, liquid/market-neutral, infrastructure and curation) that runs an institutional vault-curation business: it actively manages diversified lending vaults on Morpho (Ethereum), Kamino (Solana) and other protocols, underwriting markets and rebalancing allocations on behalf of depositors. (https://www.rockawayx.com/insights/rockawayx-launches-three-curated-vaults-on-morpho, https://www.rockawayx.com/insights/rockawayx-curating-capital-flows)

## Verified facts

- **What it does:** full-stack vault curation — vault design, deployment, allocation logic, risk underwriting, monitoring and operations; non-custodial by design; partners keep the front-end/fees/customer relationship. Vault business launched in 2026 and passed $100M TVL on May 12, 2026. (https://www.rockawayx.com/insights/rockawayx-vault-curation-an-overview-of-products-capabilities, https://www.rockawayx.com/insights/rockawayx-curating-capital-flows)
- **Morpho vaults on Ethereum (flagship, three vaults):**
  - **USDC Prime (rxUSDCp)** — Conservative. USDC; collateral concentrated in BTC/ETH markets (cbBTC, WBTC, wstETH); 0% performance fee. (https://www.rockawayx.com/insights/rockawayx-launches-three-curated-vaults-on-morpho, https://www.rockawayx.com/insights/rockawayx-vault-curation-an-overview-of-products-capabilities)
  - **USDC Yield (rxUSDCy)** — Moderate. USDC; broader collateral incl. RWA-backed markets (FalconX USDC, syrupUSDC) and yield-bearing stables (siUSD, stcUSD, wsrUSD); LLTVs ~77–91.5%; 5% performance fee. (same sources)
  - **wETH Vault** — Conservative, ETH-denominated yield; LST/LRT-correlated collateral, LLTVs up to ~94.5%; small BTC allocation possible. (https://www.rockawayx.com/insights/rockawayx-launches-three-curated-vaults-on-morpho)
  - Access at https://app.morpho.org/vaults?curators=rockawayx (linked from RockawayX's own announcement).
- **Kamino vault on Solana — RockawayX RWA USDC:** the firm's first and largest vault; RWA-focused; ~$31.1M (74.2% of deposits) allocated to Kamino's Prime Market, 79.5% borrowed, yielding ~5.1% (per Serotonin research republished by RockawayX). (https://www.rockawayx.com/insights/rockawayx-curating-capital-flows)
- **Other venues:** tokenized credit facility on Pareto (~$20.7M TVL; on-chain capital lends to RockawayX, backed by Market Neutral Fund assets); two tokenized market-neutral strategies on Midas (~$9.7M); vaults also on Upshift, Feather, Ember Protocol and Lista DAO. (https://www.rockawayx.com/insights/rockawayx-curating-capital-flows)
- **Risk framework:** four-layer model (strategy, asset, protocol, chain risk), each scored AA–D with the weakest layer setting the rating; AA markets capped at 15% of a vault; D-rated excluded; concentration limits: single protocol 25%, single oracle 40%, correlated assets 40%, single chain 60%. (https://www.rockawayx.com/insights/rockawayx-curating-capital-flows)
- **Track record claimed:** >$1B liquidity deployed across 50+ DeFi protocols; market-neutral strategy running 5+ years with zero down months and no counterparty defaults; zero-default record across CeFi/DeFi lending since 2022. (https://www.rockawayx.com/insights/rockawayx-launches-three-curated-vaults-on-morpho)
- **How a user earns:** deposit USDC or wETH into a named Morpho vault (or USDC into the Kamino RWA vault) and hold the liquid vault receipt token (rxUSDCp / rxUSDCy); yield accrues from diversified lending across vetted borrower markets; no need to pick individual markets. (https://www.rockawayx.com/insights/rockawayx-launches-three-curated-vaults-on-morpho)

## Lockup / exit risks

- **Morpho vaults: withdrawals can be initiated at any time** by redeeming the vault token, but redemptions are processed based on available liquidity across underlying markets — exits can be delayed/partial if markets are illiquid. (https://www.rockawayx.com/insights/rockawayx-launches-three-curated-vaults-on-morpho)
- **Governance timelocks:** parameter/strategy changes subject to a 3-day timelock (USDC Yield, wETH) and 7-day timelock (USDC Prime); an independent guardian multisig can veto pending actions. (same source)
- **Credit risk:** USDC Yield takes RWA/institutional-credit exposure (FalconX, Maple) and higher-LLTV markets; yield depends on borrower repayment and curator underwriting, not a guaranteed rate.

## Points / token status

- **No points program announced (checked 2026-12-06).** No RockawayX points, season or airdrop campaign found on the firm's own site or blog. (Note: "RocX" points/AE results in web search refer to a different project — a Web3 identity testnet on Base Sepolia — not RockawayX.)
- **No token.** RockawayX is a private investment firm; DefiLlama lists no market cap / token. No TGE hints found.

## NOT VERIFIED

- Current APYs for rxUSDCp / rxUSDCy / wETH vaults (not stated in the announcement; check the Morpho app live).
- Minimum deposit or eligibility (institutional vs retail) for the Morpho vaults — the announcement says vaults "will become accessible to a broader range of users through additional integrations," implying current access may be limited.
- Exact current TVL split across Morpho vs Kamino vs Pareto/Midas.
- Any future RockawayX token or points — nothing found; do not assume one exists.
