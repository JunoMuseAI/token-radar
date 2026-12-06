# OpenTrade — Research Note

- **Slug:** `opentrade` | **Category:** RWA (DefiLlama) | **Researched:** 2026-12-06
- **TVL:** ~$242M (DefiLlama snapshot basis, 2026-11-14) | **Chains (board.json):** Avalanche, Ethereum, Plume Mainnet

## What it does

OpenTrade is a London-based provider of stablecoin yield infrastructure for fintechs, neobanks, exchanges and wallets. It structures tokenized vaults backed by real-world assets (US Treasury bills, money-market funds, commercial paper, CLOs, trade finance) and distributes them through partner platforms, so partners can offer dollar/euro yield without building their own investment or custody stack. Founded 2023 by Dave Sutter, Jeff Handler and Tom Niermann (ex-Centre/USDC governance). (https://cryptocoinshow.com/company/opentrade/)

## Verified facts

- Named vaults (token symbols): **XTBT** — OpenTrade Flexible Term USD Vault (US Treasury-bill strategy, Avalanche); **XEVT** — Flexible Term EURC Vault; **XMMF** — USDC Money Market Fund V5 Yield Vault (Avalanche, Plume, Ethereum); **XMMF-USDT** — USDT Money Market Fund V5 Yield Vault (Avalanche, Ethereum); **XFTB** — FT Money Market Fund Yield (launched 7 Apr 2025, Avalanche, ERC-4626, 0.15% annual management fee); **xSOLY** — SOL Staking Yield Vault (launched 6 Nov 2025, Ethereum + Avalanche, 0.6% annual management fee, delta-neutral SOL staking via Figment validators plus a SOL perps short). (https://www.assettokenization.com/intelligence/platforms/3391/opentrade-perimeter; https://tokenterminal.com/explorer/projects/fivesigma/xftb/metrics/all; https://tokenterminal.com/explorer/projects/opentrade/xsoly/metrics/all)
- Legal structure: vaults are issued through OpenTrade SPC, a bankruptcy-remote Cayman segregated portfolio company; assets held in segregated accounts at regulated institutions; Five Sigma Finance Ltd (FCA-regulated via appointed representative) is investment advisor/manager; Mulvaney Trustees is security trustee. (https://www.assettokenization.com/intelligence/platforms/3391/opentrade-perimeter)
- Permissionless access exists via **Sierra Protocol**: SIERRA (Liquid Vault Token, Avalanche; reserves in RWA + blue-chip DeFi, dynamically rebalanced) can be bought permissionlessly by swapping USDC on the Sierra web app or LFJ, with no lockups, minimums or staking requirements to earn yield; **SPLUS** (Ethereum, deposit USDC) gives permissionless access to OpenTrade's Prime+ vault, with instantaneous minting, T+10 redemption and a 10 bps redemption fee. Direct SIERRA mint/redeem at the vault is limited to whitelisted Authorized Participants — retail exits depend on DEX liquidity. (https://www.sierra.money/resource/sierra-launches-first-dynamically-rebalanced-liquid-yield-token; https://www.sierra.money/resource/introducing-splus)
- Partner distribution: Littio, Midas Kripto, Glim, Ontop, WOO X, Buenbit, Belo, Kredete, Criptan, InvestaX (InvestaX Earn — qualified investors, USDC, est. 4–5% annual yield backed by T-bills/MMFs, no lock-up). (https://cryptocoinshow.com/company/opentrade/; https://www.assettokenization.com/intelligence/assets/6752/usdc-usdc)
- Funding: $17M strategic round May 2026 (Mercury Fund, Notion Capital, a16z crypto, AlbionVC, CMCC Global), total raised ~$30–32M. Former SWIFT CEO Lázaro Campos chairs the board (joined Oct 2026). (https://cryptocoinshow.com/company/opentrade/)
- How a user earns: hold a vault token (XTBT/XMMF via a whitelisted partner or direct KYC mint; or SIERRA/SPLUS permissionlessly); yield accrues from the underlying T-bills/MMFs (or SOL staking + basis for xSOLY) through a rising token price / NAV. The original Flexible Term USD Vault quoted a $10 USDC minimum in its 2024 Arbitrum STEP application, with 4.75–4.95% APY net of fees at that date. (https://forum.arbitrum.foundation/t/how-to-apply-for-step-allocations/23202?page=2)

## Points / token status

- **No points program announced (checked 2026-12-06).** No OpenTrade points, season or campaign was found in any primary source.
- **Token status: no token.** OpenTrade is a private VC-backed company; no governance/utility token, TGE or airdrop has been announced. Vault tokens (XTBT, XMMF, SIERRA, SPLUS) are yield-bearing fund shares, not a protocol token.

## Lockup / exit risks

- **Whitelisting is the key gate:** direct vault tokens (XTBT, XMMF, XFTB, xSOLY) are limited to professional/accredited/institutional investors who complete KYC; transfers are limited to approved/whitelisted holders. Retail users generally cannot mint directly — access is via partners (e.g. InvestaX, Belo, Buenbit) or permissionless via Sierra's SIERRA/SPLUS. (https://www.assettokenization.com/intelligence/platforms/3391/opentrade-perimeter; https://tokenterminal.com/explorer/projects/opentrade/xsoly/metrics/all)
- **Redemption is T+2 to T+5 business days** at NAV for direct holders (XTBT, XFTB, xSOLY); SPLUS redemptions are T+10. No lockup on subscriptions (0 months), but settlement is not instant. (https://tokenterminal.com/explorer/projects/opentrade/xtbtusdcava/metrics/all; https://www.sierra.money/resource/introducing-splus)
- xSOLY minimum: USDC 1,000 to subscribe directly. (https://tokenterminal.com/explorer/projects/opentrade/xsoly/metrics/all)
- SIERRA retail exits depend on DEX liquidity and can trade below the exchange rate; the vaults are upgradeable beacon proxies whose admins can pause, set rates, process/cancel redemptions and blacklist addresses. Reserves are custodial/off-chain — holders rely on Sierra Reserve Ltd (BVI) and the OpenTrade Cayman SPC structure, not onchain collateral. (https://btb.finance/agents/protocols/sierra-protocol)
- xSOLY is tiny and volatile as a product: ~$2.79K TVL and negative 30-day APY readings in the week checked — do not treat it as a stable farm. (https://www.stablewatch.io/analytics/assets/xSOLY-OpenTrade)

## NOT VERIFIED

- Current APYs for XTBT/XMMF/XFTB (the 4.75–4.95% figure is from May 2024; InvestaX's 4–5% estimate is partner marketing, not a live vault quote).
- Whether Plume Mainnet vaults are live to retail or partner-only — DefiLlama lists Plume as a chain, but no primary source found names a Plume-specific retail product.
- Any future OpenTrade token or points program — no primary source addresses it.
