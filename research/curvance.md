# Curvance — Research Note

- **Slug:** `curvance` | **Category:** Lending (DefiLlama) | **Researched:** 2026-12-06
- **TVL:** ~$136M (DefiLlama snapshot basis, 2026-11-14; ~$133M on 4 Nov 2026) | **Chains (board.json):** Monad only

## What it does

Curvance is a modular, multichain-designed lending protocol live on Monad mainnet, built around "productive collateral": users deposit assets that keep earning yield while also serving as collateral for borrowing, with isolated lending markets, dual oracles, one-click leverage/looping, and auto-routing Earn Vaults — all from one dashboard. DefiLlama describes it as Monad's lending layer. (https://dappsatlas.com/dapp/curvance; https://www.alchemy.com/dapps/alternatives/timeswap)

## Verified facts

- Live on Monad mainnet since 27 Nov 2025 (DefiLlama listing date); TVL ~$133M on 4 Nov 2026, all on Monad. Funding: $3.6M seed (Binance Labs, Framework Ventures, Tribe Capital per airdrop trackers; a $4M strategic round was reported Nov 2025). (https://dappsatlas.com/dapp/curvance; https://boxmining.com/curvance-cve-token-airdrop-guide/)
- Named products: **Earn Vaults** — auto-routing vaults that supply deposits as lending liquidity across approved markets. Live example: **hyUSDC** (High Yield USDC Vault, Monad) — deposit USDC, receive hyUSDC shares; the vault currently allocates across three markets: wsrUSD | USDC, aguaUSDCgc | USDC, and PT reUSD | USDC. (https://blog.curvance.com/posts/hyusdc-usdc-yield-vault/)
- Lending markets: isolated markets pairing one collateral with one loan asset. Documented examples: lend AUSD against PT-earnAUSD-8OCT2026 (~10.19% APY at the time quoted: 7.69% lending yield + 2.5% MON incentives via Merkl); loop PT-earnAUSD ↔ AUSD up to 22.26% APY, 92% LTV, 12.5x max leverage. AUSD vaults earned ~5–8% per year in Nov 2026. (https://nitter.rdrama.net/gamma_research_; https://cp0x.com/deals/curvance)
- Fees: no fee to supply; the docs list a 15% fee on deposit yield, meant for veCVE holders, plus a fee on loan interest for the DAO. Protocol interest fee can be up to 60% of borrower interest depending on market; flashloan fee 0.04%. (https://zeneca.farm/curvance; https://web3-ethereum-defi.readthedocs.io/vaults/curvance/_autosummary_curvance/eth_defi.erc_4626.vault_protocol.curvance.vault.CurvanceVault.html)
- How a user earns: supply assets (stablecoins, BTC, MON or liquid derivatives, yield-bearing tokens) to earn variable lending interest; borrow against them; loop (borrow + redeposit) to lever exposure; or deposit USDC into the hyUSDC Earn Vault for managed allocation. All activity also earns Bytes (see below).

## Points program — Bytes

- **Bytes are live.** Curvance's rewards points, launched with Monad mainnet in Nov 2025: users earn Bytes for every deposit, loan and settlement; Bytes set the user's rank on the app's Bytes page (app.curvance.com/bytes). First-month rewards of over $750,000 were announced live at mainnet launch. (https://followin.io/en/feed/21640528; https://zeneca.farm/curvance)
- Referrals: using a referral code grants a +20% Bytes bonus (per referral pages; the standard referral terms were not found in a primary source). One referral page states its reward structure was active until 17 Dec 2026. (https://cp0x.com/deals/curvance)
- **No published conversion:** Curvance has not said what Bytes are worth, what share (if any) goes to users, or whether Bytes convert into CVE. No end date published; program is open-ended. (https://zeneca.farm/curvance)

## Token status — CVE

- **CVE is documented but NOT launched.** Curvance's docs describe CVE as its governance/incentives token: locking CVE for 12 months gives veCVE (DAO voting, a share of protocol fees — docs send 15% of deposit yield to veCVE holders — and power to direct gauge emissions). (https://zeneca.farm/curvance; https://tokenradar.ai/tokens/curvance)
- **No CVE token contract exists in Curvance's maintained Monad contract registry**, no TGE date, snapshot, eligibility checker or claim page has been published, and Curvance's own terms of use (effective 22 Nov 2025, §17) state the operator and affiliates have not issued governance or utility tokens. Polymarket gave ~16.45% for a CVE launch by 31 Dec 2026 (read 5 Dec 2026, thin market). (https://boxmining.com/curvance-cve-token-airdrop-guide/; https://zeneca.farm/curvance)
- Old tokenomics figures circulating (e.g. 4M max supply, 4% community allocation) come from archived 2024-era pages no longer in the maintained docs — treat as historical proposals, not current entitlements.

## Lockup / exit risks

- Earn Vault withdrawals require available USDC in the underlying markets; under Curvance's documented Earn Vault mechanics, a redemption pause in any approved market blocks vault withdrawals. (https://blog.curvance.com/posts/hyusdc-usdc-yield-vault/)
- cToken vaults have no withdrawal request, cooldown or epoch per the adapter docs, but lending positions still depend on market liquidity. (https://web3-ethereum-defi.readthedocs.io/vaults/curvance/_autosummary_curvance/eth_defi.erc_4626.vault_protocol.curvance.vault.CurvanceVault.html)
- Looping/leverage risk: borrowing and redepositing amplifies exposure; changing rates, expiring incentives and liquidation can wipe out returns. PT-collateral markets carry maturity and peg risk. (https://boxmining.com/curvance-cve-token-airdrop-guide/)
- Single-chain concentration: everything is on Monad; protocol, oracle and bridge risk are concentrated there. Five audit firms are cited by reviewers; DefiLlama lists two audits.

## NOT VERIFIED

- Current live APYs for hyUSDC or any specific market (rates move with utilization; quoted figures above are dated snapshots from Nov 2026 posts, not live quotes).
- The exact Bytes earn rate (no published rate; "deposits, loans and settlements earn Bytes" is all that is documented).
- Whether Bytes will ever convert to CVE, and any CVE TGE date — explicitly unpublished as of 26 Nov 2026 checks.
- Minimum deposit amounts per market (no primary-source minimum found; the app shows per-market terms at deposit time).
