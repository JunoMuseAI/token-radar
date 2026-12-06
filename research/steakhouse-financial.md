# Steakhouse Financial — Research Note

- **Slug:** `steakhouse-financial` | **Category:** Risk Curators (DefiLlama) | **Researched:** 2026-12-06
- **TVL:** ~$2,754M (DefiLlama snapshot basis, 2026-11-14) | **Chains (board.json):** Base, Ethereum, Robinhood Chain, Arbitrum, Solana, Monad, Arc, Katana, Polygon, Unichain, Corn

## What it does

Steakhouse Financial is an onchain vault curator that designs and curates noncustodial stablecoin lending vaults, mostly on Morpho (day-one curator on Morpho Blue since January 2024) and Kamino. It sets each vault's collateral and lending markets, designs the risk framework, and monitors risk in real time; it does not hold user assets. (https://www.steakhouse.financial/about)

## Verified facts

- Noncustodial assets supplied: $3.50B as of 6 Dec 2026, per Steakhouse's own site; the firm says it has accrued no bad debt to users through multiple market stress events. (https://www.steakhouse.financial/about)
- Vault product lines: Prime, High Yield (Instant and Term), and Turbo. Prime vaults take blue-chip collateral only, use Morpho Sentinel protection and a 7-day action timelock enforced by an Aragon DAO guardian; High Yield vaults (formerly Smokehouse) accept broader/exotic collateral, charge 10% performance fees, and use a 3-day timelock; Turbo vaults run on Morpho Vaults v2 with leveraged looping and carry strategies. (https://www.steakhouse.financial/docs/products/vault-products/current)
- Largest named vaults on Morpho (Base unless noted): Steakhouse High Yield USDC Edition (~$377M), Grove x Steakhouse USDC (~$277M), Steakhouse Prime USDC (~$106M Base / ~$94M Ethereum), Steakhouse USDC V1 (~$94M Base), Steakhouse Prime EURCV (~$160M, Ethereum), Steakhouse USDG (~$538M, Robinhood Chain, via Robinhood Earn). (https://app.morpho.org/curator/steakhouse-financial)
- Steakhouse USDG deploys depositor USDG into overcollateralized Morpho lending markets on Robinhood Chain, anchored in institutional/productive stablecoin collateral at 91.5% liquidation LTV. (https://www.steakhouse.financial/docs/products/robinhood/steakhouse-usdg)
- Selected by Coinbase and Robinhood for their Earn products after legal, risk and technical reviews; also works with MetaMask, Safe, Sky, Bitget, Ethena, Kamino, Compound, Galaxy, Apollo, BlackRock, Centrifuge. (https://www.steakhouse.financial/about)
- How a user earns: deposit a stablecoin (USDC/USDT/EURCV/USD­G etc.) into a named Morpho vault; the curator allocates it to overcollateralized lending markets and the depositor earns borrower interest, net of the vault's performance fee (0–25% depending on vault; Prime vaults often 0%). No lockup is imposed by the vault itself.
- Morpho markets target ~90% utilization, so generally ~10% of deposits are available for immediate withdrawal; the rest depends on borrower repayment / new liquidity. (https://www.steakhouse.financial/docs/products/robinhood/steakhouse-usdg)

## Points / token status

- **No points program announced (checked 2026-12-06).** Token Terminal records token incentives for Steakhouse Financial as zero: "No native governance or reward tokens are issued or distributed to depositors of the curated vaults on Morpho or Kamino." (https://tokenterminal.com/explorer/projects/steakhousefinancial/metrics/token-incentives)
- **Token status: no token.** Steakhouse is a private company (Steakhouse Holdings AG, Zug, Switzerland; vault services via Carniceria Tropical SA, Panama). No token, TGE, or airdrop has been announced. Any "Steakhouse token" claim is unverified — note the unrelated "SteakBank Finance (SBF)" airdrop pages circulating online are a different project.

## Lockup / exit risks

- No fixed lockup; withdrawals are subject to available liquidity in the underlying Morpho markets (see ~90% utilization target above). High Yield / Turbo vaults carry exotic-collateral and leverage risk; a collateral failure can produce bad debt in that vault.
- Cap raises and other curator actions pass through a 3-day (High Yield) or 7-day (Prime) timelock, so depositors get notice before exposure increases; fee changes and exposure cuts can be faster.
- Vaults are noncustodial but the curator controls market selection and caps; smart-contract and oracle risk remain.

## NOT VERIFIED

- No APY is quoted here as a stable figure: vault APYs move daily with borrower demand (e.g. Morpho listed Steakhouse High Yield USDC Edition ~2.95–3.5% and Prime USDC ~3.65% on the day checked); do not treat any single APY as the farm return.
- Whether any future Steakhouse token or points program will ever exist — no primary source addresses it.
- Exact fee for every individual vault (fees vary 0–25% by vault; check the specific vault page on app.morpho.org before depositing).
