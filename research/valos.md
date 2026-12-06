# Valos (valos)

- **Slug:** `valos` · **Category:** RWA · **Board rank:** #10
- **Snapshot (2026-11-14 DefiLlama, via board.json):** TVL $106.3M, 7d +0.1%, chain: Monad only. No token listed (gecko_id/symbol null).
- **Researched:** 2026-12-06

## Summary

Valos is a Helsinki-based digital asset manager (legal entity Lumen Digital Oy) specialising in institutional private credit. Its only on-chain product is the "RWA Backed Lending by Valos" vault on Monad, run on Accountable's YieldApp: AUSD deposits are lent to Valos, which on-lends to tier-1 crypto market makers, prime brokers, exchanges and custodians. The vault is permissioned — KYC plus a 100,000 AUSD minimum — so a retail $100 farm is not possible.

## Verified facts

- Valos is a digital asset manager with particular expertise in institutional private credit, delivering yield through lending to tier-1 market makers; over 50 active loans and a track record of more than $1 billion deployed to leading counterparties. https://blog.accountable.capital/blog/real-time-verified-credit-is-here-valos-launches-100m-vault-on-yieldapp/
- **RWA Backed Lending by Valos (Monad)** — the vault launched with $100M in initial allocations and $200M in current capacity, built on Monad, using Agora's AUSD for transfers in and out; the first institutional-grade private credit product on Monad and the first such offering on YieldApp. https://blog.accountable.capital/blog/real-time-verified-credit-is-here-valos-launches-100m-vault-on-yieldapp/
- The vault token is **vUSD**, an ERC-4626 share token; AUSD deposits are lent by Valos to established institutional crypto-industry counterparties, with vault positions backed by their loan receivables. vUSD price ~$1.06; native yield ~6.5%. https://defillama.com/rwa/asset/VUSD
- The vault is verified live by Accountable's Data Verification Network (DVN), which continuously verifies loan deployments and borrower financial health using confidential computing and zero-knowledge proofs, rather than quarterly auditor reports. https://blog.accountable.capital/blog/real-time-verified-credit-is-here-valos-launches-100m-vault-on-yieldapp/
- Return target 6.75%–7.15%; allocators receive AUSD-denominated yields from Valos' lending operations, supplemented by incentive programs from Monad, Agora and Accountable. https://app.rwa-xyz.com/assets/vUSD · https://uk.advfn.com/stock-market/share-news/Valos-Launches-First-Real-Time-Verified-Credit-Vau/97849257
- Credit decisions are led by co-founder and Chief Investment Officer Lauri Marekwia, previously running DeFi and trading at Tesseract, a Finnish FSA-supervised lender. https://app.rwa-xyz.com/assets/vUSD
- Vault address 0x8d3f9f9eb2f5e8b48efbb4074440d1e2a34bc365 on Monad; denomination AUSD; protocol Accountable. https://tradingstrategy.ai/trading-view/vaults/rwa-backed-lending-by-valos
- **DeFi use of vUSD:** ~75% of vUSD sits in Pendle ($80.1M of $106M as of 10 Nov 2026), the rest in lending venues and vaults; a Curvance wrapper, 1cvUSD, holds $26.14M. https://privatecredit.therawbyte.com/directory/accountable · https://defillama.com/rwa/asset/VUSD

## How a user earns

- An eligible investor deposits AUSD into the Valos vault on YieldApp and receives vUSD; yield accrues via the rising vUSD exchange rate (ERC-4626). Management fee, performance fee and subscription fee are all 0%; redemption fee 0% (per RWA.xyz listing). https://app.rwa-xyz.com/assets/vUSD · https://defillama.com/rwa/asset/VUSD
- No Valos points program announced (checked 2026-12-06).

## Lockup / exit risks

- **Permissioned / institutional only — the main blocker:** KYC required; open to non-US professional investors and US accredited investors only; **100,000 AUSD minimum investment**. A third-party vault listing states plainly: "This is a permissioned vault and is not accepting deposits from outsiders." https://privatecredit.therawbyte.com/token/vUSD · https://tradingstrategy.ai/trading-view/vaults/rwa-backed-lending-by-valos
- **Redemptions are gated, not on-demand:** the vault is open-term with no lock-up, but redemptions are processed in periodic redemption windows rather than on demand, with windows of up to 30 days. https://app.rwa-xyz.com/assets/vUSD · https://privatecredit.therawbyte.com/directory/accountable
- Counterparty concentration: yield depends on loans to a set of crypto-industry borrowers (market makers, prime brokers, exchanges, custodians), backed by their receivables — a borrower default or a crypto-market stress event hits the vault directly, and verification (DVN) proves loan data, it does not insure repayment.
- vUSD's DeFi footprint is concentrated: ~75% of supply sits in Pendle, so secondary-market exit depends on Pendle liquidity as well as the vault's own redemption windows. https://privatecredit.therawbyte.com/directory/accountable

## Token status

- **No token.** DefiLlama lists no token for Valos (no symbol, no CoinGecko id). No TGE announcement or rumour was found in this research (checked 2026-12-06).

## NOT VERIFIED

- Whether the 100,000 AUSD minimum applies to every entry route (direct YieldApp deposit vs. buying vUSD secondarily on Pendle — secondary purchase was not verified).
- The current redemption-window schedule and notice period (the vault page shows the next window; it was not captured here).
- Whether the Monad / Agora / Accountable incentive top-ups are still running and at what rate.
- Any Valos points, airdrop, or token plan — none found; absence of evidence only.
