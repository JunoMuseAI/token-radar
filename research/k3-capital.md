# K3 Capital (k3-capital)

- **Slug:** `k3-capital` · **Category:** Risk Curators · **Board rank:** #18
- **Snapshot (2026-11-14 DefiLlama, via board.json):** TVL $207.7M, 7d −8.9%, chains: Monad, Ethereum, Optimism, Hyperliquid L1, Plasma, Arbitrum, Binance, Unichain, Avalanche. No token listed (gecko_id/symbol null).
- **Researched:** 2026-12-06

## Summary

K3 Capital is an institutional DeFi asset and risk manager founded in 2021 that curates lending vaults on Morpho Blue and Euler Finance (setting collateral, caps and oracles, never holding user funds directly) and builds its own products through K3 Labs, notably sBOLD and rsUSDe. It also runs three private funds (Absolute USD Return, Enhanced ETH, BTC Yield).

## Verified facts

- Founded 2021; manages curated lending vaults on Euler Finance, Morpho Blue and related protocols; described as one of the top four DeFi curators globally alongside Gauntlet, Steakhouse and MEV Capital. https://hindenrank.com/blog/how-does-k3-capital-work
- **K3 Capital ETH Maxi (MetaMorpho vault, Unichain)** — lends WETH against wstETH and weETH; ticker K3WETH; 3-day timelock; 10% performance fee; uses Redstone Fundamental oracles pricing LSTs at redemption exchange rates; LLTV 96.5% (wstETH) / 94.5% (weETH). https://forum.morpho.org/t/k3-capital-eth-maxi-on-unichain/1803
- **K3 Capital Core Market (MetaMorpho vault, Unichain)** — lends USDC against WBTC, WETH, wstETH, weETH and UNI; ticker K3USDC; 3-day timelock; 10% performance fee; e.g. wBTC market: 20M USDC supply limit, 86% LLTV. https://forum.morpho.org/t/k3-capital-core-market-on-unichain/1804
- **K3 USDC Vault V2 (Morpho, HyperEVM)** — ~$1.2M (Nov 2026 snapshot), 5% performance fee. https://underhyper.com/ecosystem/morpho-on-hyperliquid/
- **K3 USDT Meta Vault** — routes ~85% of deposits into fixed-rate Term Finance auctions. https://hindenrank.com/blog/how-does-k3-capital-work
- **sBOLD (K3 Labs)** — ERC-4626 yield-bearing wrapper for Liquity v2 BOLD deposited into Stability Pools; captured ~46% of all BOLD in Stability Pools within one month of launch; integrates as collateral on Euler, Pendle and Spectra. https://hindenrank.com/blog/how-does-k3-capital-work
- **rsUSDe (K3 Labs)** — composable wrapper over Ethena's sUSDe, usable as collateral in lending markets while retaining yield. https://hindenrank.com/blog/how-does-k3-capital-work
- K3 also curates Euler v2 lending markets (incl. Avalanche, BNB Chain, Bitcoin-focused clusters) and runs a Gearbox credit-layer instance for delta-neutral strategies (sDAI, sUSDe, Pendle PTs). https://dappsatlas.com/dapp/k3-capital
- Self-reported (homepage, per third-party review): over $570M AUM, 13.4% year-to-date realised in-kind return excluding expected airdrops. https://dappsatlas.com/dapp/k3-capital

## Incident — sBOLD exploit (Nov 2026)

- On 18 Nov 2026 the sBOLD vault on Ethereum was drained of ~$3.43M in a flash-loan attack exploiting a pricing-logic bug that ignored collateral below a set amount; attackers flash-loaned wstETH, self-liquidated a Liquity v2 trove into the stability pools, and cashed out via swaps. K3 paused the vault ~40 minutes after the first transactions, after the funds were gone. https://www.web3isgoinggreat.com/single/k3-capitals-yield-bearing-sbold-vault-drained-in-flash-loan-attack · https://cryptodiffer.com/feed/project-updates/k3-capital-sbold-vault-on-ethereum-drained-of-3-43m-in-ongoing-exploit
- Earlier incident: in Nov 2024 K3 lost ~$2M when Elixir secretly changed its deUSD strategy from basis trading to lending to the now-insolvent Stream Finance; K3 had onboarded deUSD/sdeUSD as collateral in Euler Avalanche markets. https://hindenrank.com/blog/how-does-k3-capital-work

## How a user earns

- Deposit stablecoins or ETH into a named K3 vault (Morpho/Euler); the vault lends to curator-selected markets and the depositor holds an ERC-4626 share token accruing interest net of the curator fee (typically 10%, 5% on HyperEVM USDC V2).
- Depositors in K3 vaults may also earn third-party incentives from collateral issuers (e.g. Pendle PT collateral markets) — vault-specific, not a K3 program.
- **No K3 points program announced (checked 2026-12-06).**

## Lockup / exit risks

- No fixed lockup on Morpho/Euler vaults, but withdrawals depend on on-market liquidity (funds lent out free up only as borrowers repay); Morpho vault timelocks run 3 days for parameter changes, and fee changes can be immediate in Morpho V1 vaults generally. https://forum.morpho.org/t/k3-capital-eth-maxi-on-unichain/1803 · http://coinpaprika.com/education/defi-vaults-risk-curators
- Very high LLTVs (94.5–96.5%) in the ETH Maxi vault concentrate risk in Lido/Ether.fi infrastructure and slashing, per K3's own risk disclosure. https://forum.morpho.org/t/k3-capital-eth-maxi-on-unichain/1803
- Curator-judgement risk is the primary risk: if K3 makes a bad collateral call, depositors bear the losses (deUSD/Stream Finance, Nov 2024; sBOLD pricing bug, Nov 2026). https://hindenrank.com/blog/how-does-k3-capital-work

## Token status

- **No token.** "K3 has no governance token, meaning all upside accrues to the firm itself rather than depositors." No TGE announcement or rumour was found (checked 2026-12-06). https://hindenrank.com/blog/how-does-k3-capital-work

## NOT VERIFIED

- Full current vault list across the 9 snapshot chains (only the named vaults above were individually verified; Monad/Plasma/Optimism/Arbitrum/Binance vault names not confirmed).
- Current status of sBOLD after the Nov 2026 exploit (paused? recovery plan? post-mortem?) — a post-mortem/recovery plan was referenced in coverage but its contents were not verified here.
- Whether K3 vault depositors earn any points from Morpho or Euler themselves (no K3-run program found).
