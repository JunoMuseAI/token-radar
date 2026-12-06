# Upshift (upshift)

- **Slug:** `upshift` · **Category:** Onchain Capital Allocator · **Board rank:** #6
- **Snapshot (2026-11-14 DefiLlama, via board.json):** TVL $499.1M, 7d +8.3%, chains: Ethereum, Stellar, Flare, Monad, Hyperliquid L1, Avalanche, Solana, Fluent, Base, Citrea, Sui, Plasma, Binance, Mezo, Ink. No token listed (gecko_id/symbol null).
- **Researched:** 2026-12-06

## Summary

Upshift is vault infrastructure for institutional onchain asset management, powered by August (formerly Fractal Protocol / August Digital). Named strategists and curators run yield vaults on its contracts; a user deposits USDC, WETH, FXRP or similar into a vault and holds an ERC-4626 share token whose value rises as the strategy earns.

## Verified facts

- Upshift calls itself "the operating system for institutional onchain asset management"; it supplies vault contracts, execution accounts and back office so partners (fintechs, asset managers, curators) can offer vaults under their own brand. https://www.coindaro.com/projects/upshift-yield-vaults/
- Vaults are non-custodial: the vault contract holds pooled assets and each depositor holds a token for their balance, redeemable at NAV under the vault's published withdrawal terms. https://www.upshift.finance/yield-options
- The app lists ~32–38 vaults across many chains; the largest is Sentora USD at ~$100–113M. Vaults cover stablecoins, BTC, ETH and XRP, each with its own TVL, APY, deposit token, chain and strategist. https://app.upshift.finance/r/cb98e0a08A82 · https://dappsatlas.com/dapp/upshift
- **Sentora USD (Ethereum)** — USDC, strategist Sentora, ~$100.6M TVL, 7.52% 30D APY. https://app.upshift.finance/r/cb98e0a08A82
- **Sentora USDC (Stellar)** — USDC, ~$47.8M TVL, 8.14% 30D APY. https://app.upshift.finance/r/cb98e0a08A82
- **Doma Sentora Frontier Vault (Ethereum)** — USDC, ~$40.5M TVL, 7.77% 7D APY; Doma members accrue Frontier Points daily while deposited. https://app.upshift.finance/r/cb98e0a08A82 · https://www.linkedin.com/company/upshiftfinance
- **Gami earnUSDC (Stellar)** — USDC, strategist Gami Labs, ~$31.7M TVL, fixed 10.00% 30D APY. https://app.upshift.finance/r/cb98e0a08A82
- **Flare XRP Yield Vault (Flare)** — FXRP, strategist Clearstar Labs, ~$26.2M TVL, ~1% 30D APY. https://app.upshift.finance/r/cb98e0a08A82
- **earnAUSD (Monad)** — AUSD, strategist Gamma Research, ~$24.0M TVL, 7.62% 30D APY. https://app.upshift.finance/r/cb98e0a08A82
- **NEMO USDC Prime (Ethereum)** — USDC, strategist NEMO, ~$17.3M TVL, ~10.9–13.9% APY. https://app.upshift.finance/r/cb98e0a08A82 · https://app.upshift.finance/points
- **NEMO ETH Prime (Ethereum)** — WETH, strategist NEMO, ~7.2% APY. https://app.upshift.finance/points
- **Sentora BTC / Sentora ETH (Ethereum)** — sentBTC / sentETH receipt tokens, ~2.2% / ~4.0% APY. https://docs.upshift.finance/contracts/addresses · https://app.upshift.finance/points
- **Sentora Protected USD / Sentora Protected RWA (Ethereum)** — psentUSD / sentPRIME receipt tokens, ~5.0% / ~7.3% APY. https://docs.upshift.finance/contracts/addresses · https://app.upshift.finance/points
- **Upshift USDC / Upshift Core USDC / Upshift Gamma USDC Vault (Ethereum)** — upUSDC / coreUSDC / upGAMMAusdc receipt tokens; Core USDC ~7.0% APY. https://docs.upshift.finance/contracts/addresses · https://app.upshift.finance/points
- **Upshift Wildcat USD (Ethereum)** — USDC, strategist Clearstar Labs, ~$0.8M TVL, ~9–15% APY. https://tradingstrategy.ai/vaults/protocols/upshift · https://app.upshift.finance/points
- **K3 Neutrl NUSD Vault (Ethereum)** — NUSD, strategist K3 Capital, upNUSD receipt token, ~0% APY at check. https://docs.upshift.finance/contracts/addresses · https://app.upshift.finance/points
- **Tori Ecosystem Vault (RockawayX)** — trUSD receipt token, ~7.8% APY. https://tradingstrategy.ai/vaults/protocols/upshift
- **Sentora JitoSOL Vault (Solana)** — sJitoSOL receipt token, ~6.0% APY. https://docs.upshift.finance/contracts/addresses · https://app.upshift.finance/points
- **Ethena USD+ (Avalanche)** — USDe, strategist Ethena, ~$13.1M TVL, ~11.9% APY. https://tradingstrategy.ai/vaults/protocols/upshift
- **Doma HYPE Internet Vault (HyperEVM)** — WHYPE, strategist August, ~$13.7M TVL, ~1.5% 30D APY. https://app.upshift.finance/r/cb98e0a08A82
- Upshift's terms of use (last updated 3 Sep 2026) tie the website to Fractal Network, Ltd., say services are offered from the British Virgin Islands, and bar anyone located or resident in the United States. https://www.coindaro.com/projects/upshift-yield-vaults/
- Eleven audit reports from six firms cover its contracts, per a Dec 2026 review; the same review notes code upgrades have no waiting period, the owner multisig can sweep a vault contract's balance to any address, and NAV is reported by an operator rather than computed on-chain. https://www.coindaro.com/projects/upshift-yield-vaults/

## How a user earns

- Deposit into a named Upshift vault (e.g. Sentora USD on Ethereum with USDC) and hold the ERC-4626 receipt token; yield accrues via rising share price, net of vault fees (fees vary per vault, e.g. NEMO USDC Yield 2.0% management / 20.0% performance). https://tradingstrategy.ai/vaults/protocols/upshift
- **Points program: YES — "Earn points in Upshift vaults"** on the official app points page. Multipliers per vault: Upshift Core USDC 12×, Upshift Gamma USDC Vault 10×, most vaults 5× (Sentora USD, NEMO USDC/ETH Prime, Doma Sentora Frontier, Gami earnUSDC, Flare XRP, earnAUSD, Sentora BTC/ETH, Protected USD/RWA, Upshift USDC, Wildcat USD, K3 Neutrl NUSD, Sentora JitoSOL), USPC Custody Vault 1×, Gamma Research USDC Vault (Solana) 1×. https://app.upshift.finance/points
- Doma Sentora Frontier Vault depositors additionally accrue Doma Frontier Points daily while deposited. https://www.linkedin.com/company/upshiftfinance

## Lockup / exit risks

- Withdrawal terms are per-vault, not uniform: third-party vault data shows windows ranging from Instant to 1d / 3d / 4d / 7d / 30d, with some vaults marked Private (not open to outside deposits). https://tradingstrategy.ai/vaults/protocols/upshift
- No timelock on contract upgrades; the owner multisig can sweep a vault's balance, and NAV is operator-reported rather than computed on-chain — depositor protection relies on the operator/multisig rather than on-chain constraints. https://www.coindaro.com/projects/upshift-yield-vaults/
- US residents are barred by the terms of use. https://www.coindaro.com/projects/upshift-yield-vaults/
- APYs vary widely and some vaults show negative 30D APY (e.g. Upshift Core USDC −2.6% annualised, K3 Neutrl NUSD −69% in one third-party snapshot) — returns are strategy-dependent, not guaranteed. https://tradingstrategy.ai/vaults/protocols/upshift

## Token status

- **No token.** DefiLlama lists no token for Upshift, and a Dec 2026 review states "the company has no token". No TGE announcement or rumour was found in this research (checked 2026-12-06). https://www.coindaro.com/projects/upshift-yield-vaults/

## NOT VERIFIED

- What Upshift points convert to (token, discount, or nothing) — the points page shows multipliers only; no conversion or TGE statement was found.
- Current per-vault withdrawal windows and any minimum deposits — the app shows them per vault but they were not individually verified for every vault listed above.
- Whether all 15 DefiLlama-listed chains still have live vaults (some chains hold almost no deposits).
