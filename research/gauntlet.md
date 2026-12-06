# Gauntlet — Research Note

- **Slug:** `gauntlet` | **Category:** Risk Curators (DefiLlama) | **Researched:** 2026-12-06
- **TVL:** ~$1,578M (DefiLlama snapshot basis, 2026-11-14) | **Chains (board.json):** Base, Binance, Ethereum, Arbitrum, Stable, Morph, Solana, Hyperliquid L1, Polygon, Optimism, Unichain, Katana, Arc, Tempo

## What it does

Gauntlet is a New York quantitative risk firm (founded 2018 by Tarun Chitra) that models DeFi lending risk with agent-based simulations and now curates vaults that allocate depositors' money across lending markets — mostly on Morpho, plus Kamino (Solana) and Aera. It previously sold risk-parameter work to Aave, Compound and MakerDAO. (https://blog.web3wagmi.com/gauntlet-guide)

## Verified facts

- Business pivot: left Aave in Feb 2024 and within a week announced Morpho Blue vault curation; first Morpho vaults launched 2024. Compound Year 5 partnership ran 28 Sep 2025–28 Sep 2026, covering up to 50 Comet deployments. (https://eco.com/support/en/articles/14745602-gauntlet-vaults-risk-managed-yield)
- Vault tiers on Morpho, by risk: **Prime** (blue-chip collateral only — wstETH, cbBTC, wBTC, sDAI), **Core/Balanced** (blue-chip plus select yield-bearing assets such as PT tokens, sUSDe), **Frontier** (newer markets such as syrupUSDC, sdeUSD, PT-sdeUSD). (https://eco.com/support/en/articles/14745602-gauntlet-vaults-risk-managed-yield)
- Largest named Morpho vaults: Gauntlet USDC Prime V1 (~$391M, Base), Gauntlet USDC Prime (~$110M, Base; ~$74M, Ethereum), Gauntlet USDG Premium (~$52M, Arbitrum), Osero x Gauntlet USDC Prime (~$25M, Base), Gauntlet USDC Frontier (~$20M, Ethereum), Gauntlet WETH Prime (~$11M, Ethereum), Gauntlet USDC RWA (~$4.8M, Ethereum), Gauntlet USDT Prime/Core/Frontier, Gauntlet USDC Earn, StableEarn (Stable chain). (https://app.morpho.org/curator/gauntlet)
- On Kamino (Solana): four vaults — Gauntlet USDC Prime, Gauntlet SOL Balanced (both launched 11 Nov 2025), Gauntlet USDC Frontier (early 2026; allocates across Kamino PRIME, Maple and Main markets), and CASH Earn. USDC Prime was onboarded to Kamino Season 5, earning 300,000 vested KMNO per week for depositors. (https://solanacompass.com/projects/gauntlet)
- Other products: Gauntlet USD Alpha (gtUSDa) on Aera — a USDC vault allocating across several Morpho vaults; restaking vaults on Symbiotic; a levered RWA strategy (e.g. ACRED Apollo credit fund on Polygon via Morpho). (https://blog.web3wagmi.com/gauntlet-guide; https://deficare.io/data/protocol/gauntlet-xyz)
- How a user earns: deposit USDC/USDT/WETH etc. into a named vault; the curator lends it into capped Morpho/Kamino markets and the depositor earns borrower interest, net of the vault fee. Morpho-listed Gauntlet vaults showed ~0% performance and management fees on 28 Oct 2026; some Ethereum vaults carried 5–10% performance fees in Sep 2026 — check the specific vault page. (https://eco.com/support/en/articles/14745618-best-stablecoin-vaults-in-2026)
- Gauntlet USDC Prime on Base lends ~93.7% of its ~$397M against a single asset, cbBTC, under a ~$750M cap — concentration is by design within the Prime framework. (http://coinpaprika.com/education/defi-vaults-risk-curators)

## Points / token status

- **No points program announced (checked 2026-12-06).** Gauntlet runs no points of its own; the only points attached to its vaults are the underlying platform's (e.g. vested KMNO from Kamino Season 5 for the Kamino USDC Prime vault).
- **Token status: no token.** Gauntlet is a private company with venture investors; since July 2026 SBI Holdings is a large strategic shareholder. No token, TGE or airdrop has been announced. (https://blog.web3wagmi.com/gauntlet-guide)

## Lockup / exit risks

- No fixed lockup on Morpho vaults, but withdrawals wait when utilization is high — until borrowers repay or new liquidity arrives. Morpho Vaults V1 timelocks run 3–14 days (most use 3 days) for cap raises; fee changes are immediate. (http://coinpaprika.com/education/defi-vaults-risk-curators)
- Gauntlet's own risk disclosure: "You may lose some or all of the assets you supply. In a severe move, collateral prices can fall faster than liquidators clear the positions behind them, and the shortfall lands in the vault as bad debt. Smart contracts can carry faults. Oracles can fail or be manipulated." (https://app.morpho.org/arbitrum/vault/0x610D151aE40662AE148cdBaaE1Ea5904b6AFAE78/gauntlet-usdc-prime)
- Drift strategies wound down: Gauntlet no longer runs strategies on Drift Protocol; they were wound down in Feb 2026 (per Chaos Labs). Its VaultBook now lists Morpho, Kamino and Aera only. Do not farm Gauntlet via Drift. (https://solanacompass.com/projects/gauntlet)
- Frontier vaults carry thinner liquidity and newer-collateral risk; on 16 Sep 2026 the Ethereum USDC Frontier vault showed 0.00% net APY. (https://eco.com/support/en/articles/14745602-gauntlet-vaults-risk-managed-yield)

## NOT VERIFIED

- Any APY quoted as stable: vault APYs move with borrower demand (e.g. Gauntlet USDC Prime ~3.6% Base / ~4.6–4.8% 30-day at various check dates in late 2026); do not treat one reading as the farm return.
- Whether Kamino Season 5 KMNO incentives for the Gauntlet USDC Prime vault are still running in Dec 2026 — the 300,000 vested KMNO/week figure is from the Nov 2025 launch period.
- Any future Gauntlet token or points program — no primary source addresses it.
