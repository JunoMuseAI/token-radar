# Clearstar (clearstar)

- **Slug:** `clearstar` · **Category:** Risk Curators · **Board rank:** #20
- **Snapshot (2026-11-14 DefiLlama, via board.json):** TVL $161.8M, 7d −10.1%, chains: Flare, Base, Ethereum, Monad, Hyperliquid L1, Starknet, Katana, Arbitrum, Hemi, Unichain, Polygon. No token listed (gecko_id/symbol null).
- **Researched:** 2026-12-06

## Summary

Clearstar (Clearstar Labs, Switzerland, founded 2022) is a DeFi risk research and advisory firm that also curates lending vaults — mostly on Morpho (Base, Ethereum, Monad, Katana, Arc) plus Euler and Vesu (Starknet) — and publishes asset risk ratings (its APB ratings) for chains, exchanges and issuers. It also curates partner "ecosystem" vaults for 3Jane, Re and Noon.

## Verified facts

- DeFi risk research and advisory firm founded in Switzerland in 2022; DefiLlama classifies it as a risk curator; operating company named on its homepage footer is NovaFusion S.A. https://dappsatlas.com/dapp/clearstar
- Most of its curated book sits on Morpho across Base, Ethereum, Monad, Katana and Arc, including partner ecosystem vaults for 3Jane, Re and Noon, with smaller Vesu vaults on Starknet. It also publishes APB risk ratings for chains, exchanges and asset issuers. https://cryptocoinbeat.com/ratings/vault-curators/clearstar
- **Clearstar Yield USDC (Morpho, Ethereum)** — largest vault in the book; ~$17.1M deposits (TradingStrategy snapshot); named among Resolv USR-exposed vaults in Mar 2026 (see incident below). https://tradingstrategy.ai/vaults/curators/clearstar-labs
- **Clearstar USDC Reactor (Morpho V1, Base)** — deployed 7 Mar 2025; ~$219K deposits, net APY ~3.05% (instant), 18% performance fee, 3-day timelock; allocation led by yoUSD (91.5% LLTV), mGLO and cbETH markets. https://app.morpho.org/base/vault/0x1D3b1Cd0a0f242d598834b3F2d126dC6bd774657/clearstar-usdc-reactor
- **Clearstar USDC Reactor (Morpho V1, Arbitrum)** — deployed 8 Sep 2025; 20% performance fee, 3-day timelock. https://app.morpho.org/arbitrum/vault/0xa53Cf822FE93002aEaE16d395CD823Ece161a6AC/clearstar-usdc-reactor?ref=earnbase.finance
- **Clearstar ETH Reactor (Morpho V1, Base)** — deployed 11 Aug 2025; WETH vault, net APY ~7.75% (instant), 8% performance fee, 3-day timelock; uses Hypernative real-time risk monitoring to cut exposure to at-risk collateral; "expected to benefit from points campaigns and incentives provided by some of the collateral issuers." https://app.morpho.org/base/vault/0x09832347586E238841F49149C84d121Bc2191C53/clearstar-eth-reactor
- **Clearstar cbAssets Vault (Morpho V2, Base)** — 0% performance fee, 3–7 day timelocks plus a sentinel. https://cryptocoinbeat.com/ratings/vault-curators/clearstar
- **Clearstar Base RWA (Morpho V2, Base)** — created 22 Jan 2026; USDC vault, 0% performance fee, net APY 4.89% (as of 2026-12-03), lending mainly to the mGLO/USDC market (91.5% LLTV); owner is a 3-of-6 multisig, 3-day timelock to raise caps. https://morphowatch.com/vaults/base/clearstar-base-rwa/
- **Clearstar Core USDG (Morpho V2, Arbitrum)** — created 26 Oct 2026; USDG vault, 5% performance fee, net APY 8.35% (as of 2026-12-03), single market syrupUSDG/USDC. https://morphowatch.com/vaults/arbitrum/clearstar-core-usdg/
- **Clearstar cbXRP Yield Vault (Upshift, Base)** — cbXRP deposits, yield via carry trades, lending and LP; 15% performance fee, 0% platform fee, no withdrawal fee, **4-day withdrawal period**. https://app.upshift.finance/vaults/base/clearstar-cbxrp-yield-vault
- **Clearstar OpenEden Hybond (Euler)** and **Clearstar Reactor (Euler)** — USDC vaults, 10% performance fee; the OpenEden vault "received points issued by OpenEden." https://tradingstrategy.ai/vaults/curators/clearstar-labs · https://app.morpho.org/base/vault/0x1D3b1Cd0a0f242d598834b3F2d126dC6bd774657/clearstar-usdc-reactor
- Also curates USDp/sUSDp vaults on HyperEVM with Parallel (first combining a HypurrFi market with RedStone pricing) and integrates Morpho, Euler, Pendle, IPOR, Flare, Superform, OpenEden, Spectra and Upshift. https://www.rootdata.com/projects/detail/Clearstar%20Labs?k=MjQ4Mjg%3D
- First vault Mar 2025 (~1y 8m tenure as of 24 Nov 2026); ~51 stablecoin vaults, $41.3M TVL on TradingStrategy's coverage (partial — it notes vaults outside supported chains/protocols may be missing). https://cryptocoinbeat.com/ratings/vault-curators/clearstar · https://tradingstrategy.ai/vaults/curators/clearstar-labs

## Incident — Clearstar Yield USDC write-down (June 2026)

- Morpho data show a **29.9% share-price write-down in Clearstar Yield USDC (Ethereum) on 2026-06-25, after Resolv USR exposure**; no public account of depositor losses or Clearstar statement explaining the outcome was found. https://cryptocoinbeat.com/ratings/vault-curators/clearstar

## How a user earns

- Deposit USDC/USDT/WETH/USD G/cbXRP into a named Clearstar vault (Morpho/Euler/Upshift); the vault lends to curator-selected markets and the depositor holds an ERC-4626 share token accruing interest net of the vault's performance fee (0–20% depending on vault).
- Vaults can earn **third-party points from collateral issuers** (e.g. OpenEden points in the OpenEden Hybond vault; points campaigns referenced for the ETH Reactor vault) — these are the issuers' programs, not Clearstar's.
- **No Clearstar points program announced (checked 2026-12-06).** Note: a "Points Program" at docs.clearsol.network belongs to Clear protocol (Solana liquid restaking), a different project — do not attribute it to Clearstar.

## Lockup / exit risks

- No fixed lockup on Morpho vaults, but withdrawals depend on on-market liquidity; Morpho vaults use 3-day timelocks on parameter changes (3–7 days on the cbAssets vault). https://app.morpho.org/base/vault/0x1D3b1Cd0a0f242d598834b3F2d126dC6bd774657/clearstar-usdc-reactor · https://cryptocoinbeat.com/ratings/vault-curators/clearstar
- Upshift vaults have explicit withdrawal periods (e.g. 4 days for the cbXRP Yield Vault). https://app.upshift.finance/vaults/base/clearstar-cbxrp-yield-vault
- Concentration risk: single-market or few-market vaults (e.g. Base RWA ~99% in mGLO/USDC; Core USDG 100% in syrupUSDG/USDC) and high LLTVs (91.5%) mean a collateral depeg can hit depositors hard — the June 2026 29.9% write-down in Yield USDC is the realised example. https://morphowatch.com/vaults/base/clearstar-base-rwa/ · https://cryptocoinbeat.com/ratings/vault-curators/clearstar
- No smart-contract audits are listed for Clearstar on DefiLlama; Clearstar itself lists none — vault safety rests on the underlying Morpho/Euler/Vesu contracts. https://dappsatlas.com/dapp/clearstar

## Token status

- **No token.** DefiLlama shows no token for Clearstar; third-party review: "It has no token and no audits listed." No TGE announcement or rumour was found (checked 2026-12-06). https://dappsatlas.com/dapp/clearstar · https://crypto-jazz.com/projects/clearstar/

## NOT VERIFIED

- Full current vault list across the 11 snapshot chains (only the named vaults above were individually verified; Flare/Hemi/Unichain/Polygon/Monad/Katana vault names not confirmed).
- The APB ratings methodology (described but not publicly shown) and the current ratings themselves.
- Any Clearstar points, airdrop or token plan — none found; absence of evidence only. (Do not confuse with Clear protocol's points program.)
