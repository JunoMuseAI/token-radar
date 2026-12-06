# Hyperithm (hyperithm)

- **Slug:** `hyperithm` · **Category:** Risk Curators · **Board rank:** #16
- **Snapshot (2026-11-14 DefiLlama, via board.json):** TVL $221.6M, 7d −4.4%, chains: Monad, Ethereum, Arbitrum, Plasma, Solana, Hyperliquid L1, Katana, Stable, XRPL EVM, Binance. No token listed (gecko_id/symbol null).
- **Researched:** 2026-12-06

## Summary

Hyperithm is a regulated digital-asset manager founded in 2018, headquartered in Tokyo and Seoul, that acts as a risk curator for DeFi lending vaults — it picks which Morpho Blue markets a vault lends into and sets supply caps, while depositors' funds stay in non-custodial vault contracts. Its main venues are Morpho (Ethereum, Monad, HyperEVM) and Kamino (Solana).

## Verified facts

- Hyperithm is a regulated Korean/Japanese digital asset management firm acting as a risk curator for DeFi lending protocols, managing vaults on Morpho Blue (Ethereum) and Kamino (Solana); it holds Japan FSA and Korean KoFIU licences and is backed by Samsung Next and Coinbase. https://hindenrank.com/blog/how-does-hyperithm-work
- Founded in 2018, headquartered in Tokyo and Seoul, specialising in vault curation, quantitative trading and on-chain yield strategies. https://kamino.com/earn/lend/hyperithm-usdc-apex
- **Hyperithm USDC Apex Vault (Kamino, Solana)** — launched 30 June 2026, ~6.77% APY at launch, ~$200K starting TVL, Kamino risk class "Balanced"; Kamino describes it as maximising risk-adjusted returns by dynamically allocating across selected lending and collateral markets. https://kamino.com/earn/lend/hyperithm-usdc-apex · https://solanacompass.com/news/kamino-finance-adds-hyperithm-as-curator-for-new-usdc-apex-vault-on-solana
- **Hyperithm USDC Core (Morpho Vault V2, Ethereum)** — USDC vault, 5.00% performance fee, curator description: "provides liquidity to conservative collateral markets aiming to generate stable income while maintaining prudent risk management." https://altvaults.com/registry/d-1-0x0229db3921de71cfa43cfe9fb6a87b403647a9ae
- **Hyperithm USDT Core (Morpho Blue, Ethereum)** — USDT vault; DefiLlama risk page notes a 3-day timelock on governance changes. https://defillama.com/yields/pool/b8fbfc46-60cd-4a53-ac4d-dbbe190ec231/risk
- **Hyperithm cbBTC Apex (Morpho V2, Monad)** — created 24 Feb 2026; cbBTC deposits lent into 3 Morpho markets (aHyperBTC/cbBTC ~100% of allocation); net APY 8.57% after a 10% performance fee (as of 2026-12-03, incl. 0.50% WMON rewards); $2.24M deposits from 124 depositors; owner is a 2-of-3 multisig, 3-day timelock to raise caps or add adapters. https://morphowatch.com/vaults/monad/hyperithm-cbbtc-apex/
- **Hyperithm USDC (HYPERUSDC, Morpho, Ethereum)** — older MetaMorpho vault, contract 0x777791c4d6dc2ce140d00d2828a7c93503c67777; ~$26M TVL / 5.45% APY as of Feb 2025 (dated snapshot). https://fensory.com/invest/money-markets/morpho-hyperithm-usdc-ethereum
- Hyperithm also runs small USDT0 and HYPE vaults on HyperEVM (Morpho), and its delta-neutral vault tokens (aHYPER, aHyperBTC, mHyperBTC via Midas) appear as collateral in Morpho markets. https://underhyper.com/ecosystem/morpho-on-hyperliquid/ · https://morphowatch.com/assets/
- Hyperithm's official X account has warned about an unrelated project ("Xeffy / XAX Vault") misusing the Hyperithm name; it states it has no official affiliation with it. https://twiscan.com/en/x/hyperithm

## How a user earns

- Deposit USDC/USDT/cbBTC into a named Hyperithm vault (Morpho or Kamino); the vault lends to curator-selected markets and the depositor holds an ERC-4626 share token whose value accrues interest net of the curator's performance fee (5–10% depending on vault).
- No Hyperithm points program was found (checked 2026-12-06). Some vaults carry third-party rewards (e.g. 0.50% WMON rewards in cbBTC Apex on Monad).

## Lockup / exit risks

- Morpho vaults have no fixed lockup, but withdrawals are limited by on-market liquidity: cbBTC Apex had only ~$1.1K of $2.24M withdrawable at the time of the check (0%) — the rest is lent out and frees up only as borrowers repay. https://morphowatch.com/vaults/monad/hyperithm-cbbtc-apex/
- Cap/fee/adapter changes sit behind a 3-day timelock, giving depositors time to exit before a change takes effect; fee increases in some vaults have no timelock. https://morphowatch.com/vaults/monad/hyperithm-cbbtc-apex/
- Single-collateral concentration: cbBTC Apex was ~100% allocated to one market (aHyperBTC/cbBTC, LLTV 77%). https://morphowatch.com/vaults/monad/hyperithm-cbbtc-apex/
- Curator risk: depositors delegate all allocation decisions to Hyperithm; a bad market choice or oracle failure in an approved market creates direct exposure, and there is no on-chain succession mechanism if the firm is disrupted. https://hindenrank.com/blog/how-does-hyperithm-work

## Token status

- **No token.** DefiLlama lists no token for Hyperithm (no symbol, no CoinGecko id) and the protocol is a TradFi-style asset manager, not a token-issuing protocol. No TGE announcement or rumour was found in this research (checked 2026-12-06).

## NOT VERIFIED

- Current aggregate TVL by chain and the full current vault list (Morpho's app lists many small vaults; only the named vaults above were individually verified).
- Whether Hyperithm vaults on Plasma / Katana / Stable / XRPL EVM / Binance (chains in the DefiLlama snapshot) are live products or just adapter listings.
- Any Hyperithm points, airdrop, or token plan — none found; absence of evidence only.
