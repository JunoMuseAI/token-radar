/**
 * Protocol-level farm plans for the Top 20 pre-token rows, written from the
 * external research notes in research/<slug>.md (researched 2026-12-06).
 *
 * COMPLIANCE: this file feeds ONLY farm plans and verdicts. It never enters
 * the implied_value formula — valuation stays strictly on snapshot fields
 * (TVL, change_7d, listed_at/age, category) in lib/model.ts.
 *
 * Each plan is 4-5 steps. Every step carries a concrete action, a real Cost
 * (gas tier of the chain the action actually happens on: Ethereum ~$6,
 * Solana/Sui ~$0.05, Bitcoin ~$2, other chains ~$0.50), a specific Time,
 * and an explicit risk or exit condition. No step is a template slogan:
 * the four generic v4 steps (fresh wallet, watch announcements, claim from
 * the official page, farm log) are deleted everywhere.
 *
 * Facts are verified only. Where a note says NOT VERIFIED, the step says so
 * too. APYs are never quoted as stable figures — only dated snapshots.
 */

export interface PlanStep {
  text: string;
  cost: string;
  time: string;
}

export interface ProtocolPlan {
  verdict: string;
  steps: PlanStep[];
  meta: FarmMeta;
}

/**
 * The compact farm facts the dashboard shows per row: venue, deposit, round-trip
 * gas, hold and risk level, plus the one-line core path the Top 3 cards show.
 * Capital is sized by chain gas tier — Ethereum $750 (round-trip gas ~$12, ~1.6%
 * of the deposit), L2 $150, Solana and other low-fee chains $50-100 — so gas
 * never eats the farm. Meta matches the steps' own capital and gas exactly.
 */
export interface FarmMeta {
  venue: string;
  capital: string;
  gas: string;
  hold: string;
  risk: string;
  core: string;
}

export const TOP20_PLANS: Record<string, ProtocolPlan> = {
  'steakhouse-financial': {
    verdict:
      'The largest curator on the board ($2.75B TVL) and the cleanest farm: no points program and no token announced, so the play is yield plus a possible future distribution. Deposit into a named Morpho vault, not into Steakhouse itself, which has no app.',
    meta: { venue: 'Morpho Base', capital: '$150', gas: '$1', hold: '30d', risk: 'Medium', core: 'Morpho Base · ~0–10% fee · No points' },
    steps: [
      {
        text: 'Deposit $150 of USDC into the Steakhouse High Yield USDC vault (~$377M) on Morpho (Base); Prime USDC is the lower-risk alternative, blue-chip collateral only with a 7-day timelock on cap raises.',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Stay deposited and let borrower interest accrue to the vault share price; Prime vaults often charge 0% performance fee, High Yield charges 10%.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Check the vault utilisation before any exit: Morpho targets ~90% utilisation, so only ~10% of deposits are instantly withdrawable and the rest waits on borrower repayment.',
        cost: 'no fee to check',
        time: '5 minutes before exit',
      },
      {
        text: 'Exit by redeeming vault shares on Morpho; if the withdrawal queues, wait for borrower repayment rather than selling the share token at a discount elsewhere.',
        cost: 'about $0.50 of gas to redeem',
        time: '10 minutes, plus the liquidity wait',
      },
      {
        text: 'Risk: High Yield and Turbo vaults take exotic collateral and leveraged loops — a collateral failure becomes bad debt in that vault; no points program exists, so do not pay anyone for a Steakhouse allocation.',
        cost: 'the $150 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  veda: {
    verdict:
      'B2B vault infrastructure with no public app — you farm Veda only through a partner vault such as ether.fi Liquid. Its own points seasons ran from June 2024 but no open season was found in November 2026, so treat points as dormant.',
    meta: { venue: 'ether.fi Liquid', capital: '$750', gas: '$12', hold: '30d', risk: 'Medium-High', core: 'ether.fi Liquid · ~$12 gas · Points dormant' },
    steps: [
      {
        text: 'Deposit $750 of USDC into ether.fi Liquid USD (LIQUIDUSD) on Ethereum — the largest Veda-powered vault — and hold the share token; there is no direct Veda deposit flow.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Keep the position through at least one full month so the share price accrues strategy yield (Aave, Pendle, Compound, Uniswap allocations); ether.fi counts Liquid deposits toward its own membership points.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Plan the exit as a queue, not an instant withdrawal: redemptions go through the AtomicQueue and a solver must fill them; on 11 Sep 2026 a queue flaw cost 11 users ~$43,000.',
        cost: 'about $6 of gas to request redemption',
        time: '10 minutes to request, days to settle',
      },
      {
        text: 'Withdraw only through the ether.fi app; never use a VEDA claim page — no VEDA token exists and every presale or allocation-check site is a scam.',
        cost: 'no fee to check',
        time: '10 minutes',
      },
      {
        text: 'Risk: two wallets hold ~47% of liquidETH and ~31% of Liquid ETH NAV sits in dollar vaults; leveraged weETH/WETH loops on Aave add liquidation risk if ETH depegs.',
        cost: 'the $750 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  gauntlet: {
    verdict:
      'The second-largest curator ($1.58B TVL) with the clearest risk ladder: Prime vaults take blue-chip collateral only, Frontier takes newer markets. Farm Prime for safety, Frontier only if you accept the extra risk; no Gauntlet token or points program exists.',
    meta: { venue: 'Morpho Base', capital: '$150', gas: '$1', hold: '30d', risk: 'Medium', core: 'Morpho Base · ~0% fee · No points' },
    steps: [
      {
        text: 'Deposit $150 of USDC into Gauntlet USDC Prime V1 (~$391M) on Morpho (Base); it lends mostly against cbBTC under a ~$750M cap, and Morpho-listed Gauntlet vaults showed ~0% performance fees in Oct 2026.',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold the position and let borrower interest accrue; check the vault page for the current fee before depositing — some Ethereum Gauntlet vaults carried 5–10% performance fees in Sep 2026.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Optional second leg: the Kamino USDC Prime vault on Solana earned 300,000 vested KMNO per week for depositors at its Nov 2025 launch — verify Season 5 is still running before counting on it.',
        cost: 'about $0.05 of gas on Solana',
        time: '10 minutes to check',
      },
      {
        text: 'Exit by redeeming on Morpho; withdrawals wait when utilisation is high until borrowers repay or new liquidity arrives, and cap raises pass a 3-day timelock.',
        cost: 'about $0.50 of gas to redeem',
        time: '10 minutes, plus the liquidity wait',
      },
      {
        text: 'Risk: Gauntlet’s own disclosure — in a severe move collateral can fall faster than liquidators clear it and the shortfall lands in the vault as bad debt; Frontier vaults add newer-collateral risk, and Drift strategies were wound down in Feb 2026, so do not farm Gauntlet via Drift.',
        cost: 'the $150 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  opentrade: {
    verdict:
      'RWA vaults (XTBT/XMMF) backed by T-bills and money-market funds — but direct minting is KYC-gated to accredited and professional investors. The only permissionless retail route is Sierra’s SIERRA/SPLUS tokens.',
    meta: { venue: 'Sierra · Avalanche', capital: '$150', gas: '$1', hold: '30d', risk: 'Medium-High', core: 'Sierra · Avalanche · No lockup' },
    steps: [
      {
        text: 'Buy $150 of SIERRA on Avalanche by swapping USDC on the Sierra web app or LFJ — the permissionless route into OpenTrade’s Prime vaults; no lockup, no minimum, no staking needed to earn yield.',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold SIERRA and let yield accrue through the token’s rising exchange rate; direct XTBT/XMMF minting is not available to retail — it needs KYC as an accredited or professional investor.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Exit by swapping SIERRA back to USDC on a DEX; retail exits depend on DEX liquidity and the token can trade below its exchange rate, so check the pool depth first.',
        cost: 'about $0.50 of gas to swap out',
        time: '10 minutes',
      },
      {
        text: 'Risk: reserves are custodial and off-chain, the vaults are upgradeable beacon proxies whose admins can pause, set rates or blacklist addresses, and redemption for direct holders takes T+2 to T+5 business days.',
        cost: 'the $150 stays at risk until sold',
        time: 'ongoing',
      },
      {
        text: 'Do not chase xSOLY: it is a tiny delta-neutral SOL product (~$2.79K TVL) with negative 30-day APY readings in the week checked.',
        cost: 'nothing',
        time: '5 minutes to avoid',
      },
    ],
  },
  curvance: {
    verdict:
      'The only Top-20 protocol with a live native points program — Bytes accrue on every deposit, loan and settlement — but no conversion to CVE has ever been published, and CVE has no token contract or TGE date.',
    meta: { venue: 'Curvance Monad', capital: '$150', gas: '$1', hold: '45d', risk: 'Medium-High', core: 'hyUSDC Monad · Bytes live · No CVE' },
    steps: [
      {
        text: 'Deposit $150 of USDC into the hyUSDC Earn Vault on Monad and hold the hyUSDC shares; the vault auto-routes across three markets (wsrUSD, aguaUSDCgc, PT reUSD).',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Earn Bytes on the deposit — Curvance’s live points program, running since the Monad mainnet launch in Nov 2025; check your rank on the app’s Bytes page (app.curvance.com/bytes).',
        cost: 'no further cost; Bytes accrue on deposits, loans and settlements',
        time: 'ongoing while deposited',
      },
      {
        text: 'Hold at least 45 days: Bytes have no published earn rate and no announced conversion to CVE, so the farm’s certain return is lending yield, not points.',
        cost: 'the $150 stays in the vault',
        time: '45 days minimum',
      },
      {
        text: 'Exit by redeeming hyUSDC; withdrawals need available USDC in the underlying markets, and a redemption pause in any approved market blocks vault withdrawals.',
        cost: 'about $0.50 of gas to redeem',
        time: '10 minutes, plus market liquidity',
      },
      {
        text: 'Risk: looping (borrow and redeposit) can lever returns up to 12.5x but liquidation and expiring incentives can wipe them out; everything sits on Monad, so protocol, oracle and bridge risk are concentrated on one chain.',
        cost: 'the $150 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  upshift: {
    verdict:
      'Live points with the clearest multipliers in the Top 20 — 12x on Core USDC, 10x on Gamma USDC, 5x on most vaults — but what points convert to has never been stated, and US residents are barred by the terms of use.',
    meta: { venue: 'Upshift Ethereum', capital: '$750', gas: '$12', hold: '30d', risk: 'High', core: 'Core USDC · 12x points · No token' },
    steps: [
      {
        text: 'Deposit $750 of USDC into Upshift Core USDC on Ethereum (12x points multiplier, ~7% APY) and hold the coreUSDC receipt token; the largest vault is Sentora USD at ~$100M.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Let points accrue at the vault’s multiplier — check the official points page (app.upshift.finance/points) for the current rate; Doma Sentora Frontier depositors also earn Doma Frontier Points daily.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Check this vault’s withdrawal window before depositing: windows run from Instant to 1, 3, 4, 7 or 30 days depending on the vault, and some vaults are Private and closed to outside deposits.',
        cost: 'no fee to check',
        time: '5 minutes before depositing',
      },
      {
        text: 'Exit by redeeming the receipt token at NAV under the vault’s published terms; APYs vary widely and some vaults show negative 30-day APY, so confirm the vault is still earning before renewing.',
        cost: 'about $6 of gas to redeem',
        time: '10 minutes, plus the withdrawal window',
      },
      {
        text: 'Risk: contract upgrades have no timelock, the owner multisig can sweep a vault’s balance, and NAV is operator-reported rather than computed on-chain — protection rests on the operator, not on-chain constraints.',
        cost: 'the $750 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  r25: {
    verdict:
      'RWA credit pools with fixed terms — the Axil Prime 3M vault locks for 3 months and VRPC-Quarterly for 92 days — so the only liquid route is rcUSD/rcUSDp on Sui. There is no R25 points program.',
    meta: { venue: 'R25 Sui', capital: '$50', gas: '$0.10', hold: '45d', risk: 'Medium-High', core: 'rcUSD Sui · 8.3% APY · No points' },
    steps: [
      {
        text: 'Mint $50 of rcUSD at $1 in the R25 app (payable in USDC), then stake it for yield-bearing rcUSDp on Sui; rcUSD is backed by tokenized money-market funds and stablecoins.',
        cost: '$50 of capital and about $0.05 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold rcUSDp and let RWA yield accrue; the protocol’s 30-day average APY was 8.32% as of 2 Dec 2026 (DefiLlama tracks one R25 pool at 8.33%).',
        cost: 'no further cost while holding',
        time: '45 days minimum',
      },
      {
        text: 'Do NOT enter the Axil Prime 3M or VRPC-Quarterly pools with farm money unless you accept the lock: 3-month and 92-day fixed terms, redemption windows up to 20 days after the lock ends, and auto-renewal into the next cycle if you miss the window.',
        cost: 'nothing — this step is a warning',
        time: '5 minutes to read the terms',
      },
      {
        text: 'Exit rcUSD through the issuer (RiftWriter) for a face-value USDC payment after KYC; redemption capacity, fees and payout deadline are undisclosed, so treat the exit as slow.',
        cost: 'about $0.05 of gas plus any issuer fee',
        time: '10 minutes to request, days to settle',
      },
      {
        text: 'Risk: reserve composition, allocation weights and custodians are undisclosed with no independently reconciled reserve report found as of Nov 2026, and issuer keys can mint rcUSD and replace the minting logic; US, China/Hong Kong and sanctioned-country residents are barred.',
        cost: 'the $50 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  'nonce-capital': {
    verdict:
      'A behind-the-scenes curator with no app of its own — you farm Nonce only through ether.fi Liquid vaults or Midas tokens. TVL is falling fast (~$514M to ~$419M in three weeks), so watch exit liquidity.',
    meta: { venue: 'ether.fi Liquid', capital: '$750', gas: '$12', hold: '60d', risk: 'Medium-High', core: 'ether.fi Liquid · Points · TVL falling' },
    steps: [
      {
        text: 'Deposit $750 of USDC into ether.fi Liquid USD (liquidUSD) on Ethereum, the main vault Nonce curates, and hold the share token; yield auto-compounds into the share price.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold at least 60 days: ether.fi Liquid deposits earn ether.fi membership points (reported 10 points per $1,000 per day), which set membership tiers rather than a token allocation.',
        cost: 'no further cost while holding',
        time: '60 days minimum',
      },
      {
        text: 'Plan the exit in advance: withdrawals from ether.fi Liquid vaults can take up to three days and are limited by on-market liquidity as positions unwind.',
        cost: 'about $6 of gas to request redemption',
        time: '10 minutes to request, up to 3 days to settle',
      },
      {
        text: 'Alternative leg: Midas Liquid Reserve on Optimism (~$2.85M TVL, 5.30% 7-day APY) is the smaller Nonce-curated route if you want Optimism exposure instead of Ethereum.',
        cost: 'about $0.50 of gas on Optimism',
        time: '10 minutes to set up',
      },
      {
        text: 'Risk: on 11 Sep 2026 a flaw in Veda’s AtomicQueue let an attacker pull ~$43,260 of liquidETH from 11 users who had approved the queue, with no depositor repayment found on record; Nonce’s TVL fell ~30% in 30 days to early Dec.',
        cost: 'the $750 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  b14g: {
    verdict:
      'A live points program on a dual-staking layer — but the 31 Oct 2026 incident (~97M CORE, ~$1.47M withdrawn without authorisation) and a TVL collapse from ~$174M to ~$96M make this the highest-incident-risk farm in the Top 20.',
    meta: { venue: 'b14g Core', capital: '$250', gas: '$4', hold: '30d', risk: 'High', core: 'BTC staking · Points live · Incident risk' },
    steps: [
      {
        text: 'Stake BTC self-custodially through b14g’s Merge Marketplace (app.b14g.xyz/marketplace) and match with a CORE staker to unlock higher dual-staking reward tiers; BTC staking itself is unaffected by the reward split.',
        cost: '$250 of capital and about $2 of gas; sized so round-trip gas (~$4) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Earn b14g Points on BTC deposits — the Point Program is live on the official blog — but the accrual rate and what points convert to were not verified; treat points as unconfirmed upside.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Know the exit before you enter: Babylon BTC staking has a fixed term of ~64,000 blocks (~444 days) with early exit only via a covenant-co-signed unbonding path taking ~2 days — and Babylon staking is winding down, with its co-founder proposing to end it by year-end 2026.',
        cost: 'about $2 of gas to unbond',
        time: '10 minutes to request, ~2 days to unbond',
      },
      {
        text: 'Check the Merge Marketplace balance before staking: TVL fell 61.7% in 30 days to 5 Dec 2026, and thin demand on either side pushes unmatched positions into lower yield tiers.',
        cost: 'nothing to check',
        time: '5 minutes',
      },
      {
        text: 'Risk: on 31 Oct 2026 ~97M CORE staked through b14g was withdrawn without authorisation (~$1.47M) and contracts were paused ~66 minutes later; b14g said BTC remains timelocked and unaffected, but whether the Point Program and Marketplace run normally after the incident was not verified.',
        cost: 'the $250 stays at risk until unbonded',
        time: 'ongoing',
      },
    ],
  },
  valos: {
    verdict:
      'Not farmable by retail: the only vault is permissioned — KYC plus a 100,000 AUSD minimum, open to non-US professional and US accredited investors only. A $100 farm is impossible; the plan below is the honest route and its blockers.',
    meta: { venue: 'Valos Monad', capital: '$100K min', gas: '$1', hold: '30d', risk: 'High', core: 'Permissioned · $100K min · Not retail' },
    steps: [
      {
        text: 'Check eligibility first: the RWA Backed Lending by Valos vault on Monad (YieldApp) requires KYC and a 100,000 AUSD minimum; a third-party listing states plainly it is “not accepting deposits from outsiders”.',
        cost: 'nothing to check',
        time: '10 minutes',
      },
      {
        text: 'If you are eligible, deposit AUSD and receive vUSD (ERC-4626, ~$1.06, native yield ~6.5%, 0% management, performance, subscription and redemption fees); yield comes from lending to tier-1 market makers and prime brokers.',
        cost: '100,000 AUSD minimum and about $0.50 of gas',
        time: '30 minutes with KYC',
      },
      {
        text: 'Secondary route (unverified): ~75% of vUSD sits in Pendle — buying vUSD secondarily was not verified as a route, so do not assume the 100,000 AUSD minimum can be bypassed.',
        cost: 'about $0.50 of gas to check Pendle liquidity',
        time: '10 minutes to check',
      },
      {
        text: 'Exit is gated: redemptions are processed in periodic windows of up to 30 days, not on demand, even though the vault is open-term with no lock-up.',
        cost: 'no fee to request',
        time: 'up to 30 days to settle',
      },
      {
        text: 'Risk: yield depends on loans to a set of crypto-industry borrowers backed by their receivables — a borrower default hits the vault directly, and verification (DVN) proves loan data, it does not insure repayment.',
        cost: 'capital stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
};

Object.assign(TOP20_PLANS, {
  ember: {
    verdict:
      'A vault-tokenization platform whose permissionless flagship is eEARN; the higher-yield vaults carry gated exits — eACRED redeems quarterly, PPLUS takes T+4/T+7 with up to 5x leverage and is non-US only. No points program, no token.',
    meta: { venue: 'Ember Ethereum', capital: '$750', gas: '$12', hold: '30d', risk: 'Medium-High', core: 'eEARN · ~9.25% APY · No points' },
    steps: [
      {
        text: 'Deposit $750 of USDC into eEARN (Ember Earn) on Ethereum or Sui — the multi-strategy stablecoin flagship, ~9.25% average APY over 60 days per Ember’s own posts — and hold the receipt token.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold the receipt token and let yield accrue via the rising share price; eEARN is also usable as collateral on Suilend for leveraged loops if you want the extra leg.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Do NOT treat eACRED or PPLUS as the same farm: eACRED (Apollo credit) redeems quarterly, and PPLUS (Bitwise leveraged RWA, up to 5x) withdraws T+4 for up to 25% of the vault and T+7 above that, non-US only.',
        cost: 'nothing — this step is a warning',
        time: '5 minutes to read the terms',
      },
      {
        text: 'Exit eEARN through Ember Atomic, the platform’s instant-liquidity layer for time-locked vaults — but only ~$450K of instant liquidity was cited at launch, so confirm it is still funded before counting on an instant exit.',
        cost: 'about $6 of gas to redeem',
        time: '10 minutes',
      },
      {
        text: 'Risk: strategies include leveraged credit (up to 5x in PPLUS) and off-chain fund exposure; the share-token price depends on curator NAV, not a 1:1 peg, and no Ember points program or token exists — the only campaign found was a past Galxe marketing campaign.',
        cost: 'the $750 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  rockawayx: {
    verdict:
      'An institutional curator (~$2B AUM firm) with a clean fee story: USDC Prime charges 0% performance fee, USDC Yield 5% for RWA-credit exposure. No points program, no token; withdrawals are anytime but subject to market liquidity.',
    meta: { venue: 'Morpho Ethereum', capital: '$750', gas: '$12', hold: '45d', risk: 'Medium', core: 'Morpho Ethereum · 0% fee · No points' },
    steps: [
      {
        text: 'Deposit $750 of USDC into RockawayX USDC Prime (rxUSDCp) on Morpho (Ethereum) — conservative, collateral concentrated in BTC/ETH markets (cbBTC, WBTC, wstETH), 0% performance fee — and hold the receipt token.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold and let diversified lending yield accrue; the firm’s four-layer risk model caps AA markets at 15% of a vault and excludes D-rated markets entirely.',
        cost: 'no further cost while holding',
        time: '45 days minimum',
      },
      {
        text: 'Optional second leg: USDC Yield (rxUSDCy, 5% fee) takes broader collateral including RWA-backed markets (FalconX USDC, syrupUSDC) at ~77–91.5% LLTV for extra yield — or the RWA USDC vault on Kamino (Solana) for the Solana leg.',
        cost: 'about $6 of gas on Ethereum, $0.05 on Solana',
        time: '10 minutes to set up',
      },
      {
        text: 'Exit by redeeming the vault token at any time; redemptions are processed from available liquidity across underlying markets, so exits can be delayed or partial if markets are illiquid.',
        cost: 'about $6 of gas to redeem',
        time: '10 minutes, plus the liquidity wait',
      },
      {
        text: 'Risk: USDC Yield’s RWA and institutional-credit exposure means yield depends on borrower repayment and curator underwriting, not a guaranteed rate; parameter changes sit behind 3-day (Yield, wETH) or 7-day (Prime) timelocks with a guardian multisig veto.',
        cost: 'the $750 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  'project-x': {
    verdict:
      'The least transparent farm in the Top 20: a community-run DEX with no published docs, team, audits or fee schedule, and a points program whose status is conflicted between sources. Farm only for LP fees and treat any points as unconfirmed.',
    meta: { venue: 'Project X HyperEVM', capital: '$150', gas: '$1', hold: '30d', risk: 'High', core: 'kHYPE LP · Fees only · Points unverified' },
    steps: [
      {
        text: 'Provide $150 of liquidity to the kHYPE pool on Project X (HyperEVM) — the lead pool for LP points — picking a concentrated range and a fee tier from 0.01% to 2%; gas is paid in HYPE.',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Earn trading fees only while the price trades inside your range — 86% of fees go to LPs per the project site (Gate), though the split is not documented in the app code; out-of-range positions earn nothing and carry impermanent loss.',
        cost: 'no further cost while in range',
        time: '30 days minimum',
      },
      {
        text: 'Points: Gate Learn (~10 Nov 2026) describes a live 1M-points-per-day system with LP, trading and referral (10%) earnings, but an older Arkada post claims points were retired for direct USDC Cashdrop — the status is NOT VERIFIED, so do not farm on points.',
        cost: 'nothing to check',
        time: '10 minutes to read both sources',
      },
      {
        text: 'Exit by removing liquidity on prjx.com; there is no documented lockup, but the app is JS-only and no pool list, fee schedule or contract addresses are published — verify the pool address in the app before depositing.',
        cost: 'about $0.50 of gas to remove',
        time: '10 minutes',
      },
      {
        text: 'Risk: no docs, no team, no audits published as of Nov 2026; PRJX is mentioned in the roadmap with no confirmed TGE; treat the whole position as high-risk and size it accordingly.',
        cost: 'the $150 stays at risk until removed',
        time: 'ongoing',
      },
    ],
  },
  lagoon: {
    verdict:
      'Vault infrastructure, not a strategy — you farm a curator’s vault on Lagoon, not Lagoon itself; exits are asynchronous (ERC-7540) and settle only at the next NAV strike. No Lagoon points program; “LAGOON”/“LGN” tickers in search results do not match this protocol.',
    meta: { venue: 'Lagoon Ethereum', capital: '$750', gas: '$12', hold: '30d', risk: 'Medium-High', core: 'Lagoon vaults · Async exit · No points' },
    steps: [
      {
        text: 'Pick a named curator vault on lagoon.finance — e.g. Syntropia USDC (Ethereum, share token synUSD+, ~$11.8M TVL, diversified DeFi strategies) — and deposit $750 of USDC for its share tokens.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold the share tokens and let the curator’s strategy yield accrue via the rising NAV; fees run 0.5–2% management and 10–20% performance above a high-water mark, plus Lagoon’s 10% of curator fees.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Check the vault’s settlement cadence before depositing: redemptions queue and settle only when the curator strikes NAV — e.g. the Liquity BOLD vault processes in 1 day, Attrius at the next NAV strike — so exits are never instant.',
        cost: 'no fee to check',
        time: '5 minutes before depositing',
      },
      {
        text: 'Exit by requesting redemption in the vault’s app and waiting for the NAV strike; you bear the delay and the NAV at settlement time, and some vaults are whitelisted or permissioned.',
        cost: 'about $6 of gas to request',
        time: '10 minutes to request, 1+ days to settle',
      },
      {
        text: 'Risk: curator risk is the whole risk — Lagoon provides infrastructure only; some vaults can be abandoned (the Noon tacUSN vault is flagged down >95% from peak and missing from the protocol’s own site), and some parameters are immutable once deployed.',
        cost: 'the $750 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  'tori-finance': {
    verdict:
      'The only Top-20 protocol in its group with a live points program — “Cores”, Season 1 from 23 June 2026 — but the docs state explicitly that Cores are “not a promise of any token or payment”. Farm the yield; treat Cores as a bonus.',
    meta: { venue: 'Tori Ethereum', capital: '$750', gas: '$12', hold: '60d', risk: 'Medium-High', core: 'trUSD/strUSD · Cores live · 7-day exit' },
    steps: [
      {
        text: 'Swap $750 of USDC for trUSD in the Tori app (no verification needed for swaps, no minimum), then stake trUSD for strUSD — an ERC-4626 receipt token whose exchange rate rises as the delta-neutral book earns.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold strUSD and earn Cores — Season 1 points for holding trUSD, staking strUSD and using integrated DeFi protocols, plus 10% of a referred friend’s Cores; the pre-deposit 30 Cores per $ per day with 2x boost has ended.',
        cost: 'no further cost while holding',
        time: '60 days minimum',
      },
      {
        text: 'Optional DeFi leg: use trUSD/strUSD in Pendle PT/YT markets or Morpho and Curvance looping for Cores multipliers — but NEVER use the YT Lock tab: locked Pendle YT cannot be withdrawn, it is irreversible.',
        cost: 'about $6 of gas per DeFi move',
        time: '10 minutes per move',
      },
      {
        text: 'Exit by unstaking strUSD — a 7-day cooldown before trUSD is claimable — then swap trUSD back to USDC at market rates; the Ecosystem Vault on Upshift (curated by RockawayX) has its own 7-day lockup.',
        cost: 'about $6 of gas to unstake and swap',
        time: '10 minutes, plus 7 days',
      },
      {
        text: 'Risk: backing is off-chain trading positions with external custodians — trading losses, custodian or counterparty failure, or trUSD below $1 all hit holders directly, and neither token is insured; the advertised 12% APY was a launch figure, lifetime net is ~5.1%.',
        cost: 'the $750 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  hyperithm: {
    verdict:
      'A regulated Tokyo/Seoul asset manager curating Morpho and Kamino vaults — the most TradFi-credible curator in the set — but check withdrawable liquidity first: the cbBTC Apex vault had only ~$1.1K of $2.24M withdrawable at the Dec 2026 check.',
    meta: { venue: 'Morpho Monad', capital: '$150', gas: '$1', hold: '30d', risk: 'Medium-High', core: 'Morpho Monad · 8.57% APY · Check liquidity' },
    steps: [
      {
        text: 'Deposit $150 of cbBTC into the Hyperithm cbBTC Apex vault on Morpho (Monad) — created 24 Feb 2026, ~100% allocated to one market (aHyperBTC/cbBTC, 77% LLTV), net APY 8.57% after a 10% performance fee as of 3 Dec 2026.',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold the vault shares and let lending interest accrue; the vault also earned 0.50% WMON rewards at the Dec 2026 check — third-party rewards, not a Hyperithm program.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Check withdrawable liquidity BEFORE depositing: cbBTC Apex had only ~$1.1K of $2.24M withdrawable (0%) at the check — the rest is lent out and frees up only as borrowers repay.',
        cost: 'no fee to check',
        time: '5 minutes before depositing',
      },
      {
        text: 'Exit by redeeming vault shares; cap, fee and adapter changes sit behind a 3-day timelock, giving time to exit before a change takes effect — though fee increases in some vaults have no timelock.',
        cost: 'about $0.50 of gas to redeem',
        time: '10 minutes, plus the liquidity wait',
      },
      {
        text: 'Risk: single-collateral concentration (~100% in one market) plus curator risk with no on-chain succession mechanism if the firm is disrupted; no Hyperithm points program or token exists.',
        cost: 'the $150 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  axis: {
    verdict:
      'The Origin Vault is closed (filled $67.25M from 1,857 wallets, closed 5 Aug 2026) — the only current route is holding or trading USDx, sUSDx or ogUSDx, or using them in Curve/Pendle. And do not buy the AXIS token on Base: it belongs to a different project, Axis Robotics.',
    meta: { venue: 'Axis Ethereum', capital: '$750', gas: '$12', hold: '60d', risk: 'Medium-High', core: 'sUSDx · Season 2 live · Not $1-pegged' },
    steps: [
      {
        text: 'Buy $750 of sUSDx (the yield-bearing staked form of Axis’s synthetic dollar USDx) on a DEX or hold USDx and stake it — the Origin Vault no longer accepts deposits, so secondary markets are the only entry.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold sUSDx and let the market-neutral arbitrage book’s profits accrue to its value; Season 1 “Coordinates” paid 10 per $ per day (2x on pre-deposits), and Season 2 “Vectors” started 3 Dec 2026.',
        cost: 'no further cost while holding',
        time: '60 days minimum',
      },
      {
        text: 'Season 2 multipliers (Curve USDx/USDT LP 40x, ogUSDx 20x, Curve sUSDx/USDx LP 20x, USDx in wallet 16x, sUSDx 4x) come from a third-party guide and are NOT VERIFIED against Axis’s own docs — confirm them in the app before farming on them.',
        cost: 'nothing to check',
        time: '10 minutes to verify',
      },
      {
        text: 'Exit by selling sUSDx/USDx or redeeming ogUSDx — standard queue 7 days, or instant exit for ~0.3% (~30 bps); USDx is not a stablecoin and is not guaranteed to hold $1.',
        cost: 'about $6 of gas to exit',
        time: '10 minutes, plus up to 7 days',
      },
      {
        text: 'Risk: market-neutral arbitrage depends on execution quality and venue solvency; yield can compress or go negative in bad funding conditions, sUSDx rewards are discretionary, and collateral sits largely with centralised venues alongside hedges.',
        cost: 'the $750 stays at risk until sold',
        time: 'ongoing',
      },
    ],
  },
  'k3-capital': {
    verdict:
      'Two realised curator-judgement losses in two years — ~$2M on deUSD/Stream Finance (Nov 2024) and ~$3.43M when the sBOLD vault was drained in a flash-loan pricing-bug exploit (18 Nov 2026). Farm the plain lending vaults, never sBOLD, until a post-mortem is verified.',
    meta: { venue: 'Morpho HyperEVM', capital: '$150', gas: '$1', hold: '30d', risk: 'High', core: 'Morpho HyperEVM · 5% fee · Avoid sBOLD' },
    steps: [
      {
        text: 'Deposit $150 of USDC into the K3 USDC Vault V2 on Morpho (HyperEVM, ~$1.2M at the Nov 2026 snapshot, 5% performance fee) and hold the share token; the vault lends to curator-selected markets.',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold the position and let lending interest accrue net of the curator fee (typically 10%, 5% on the HyperEVM USDC V2 vault); depositors may also earn third-party incentives from collateral issuers such as Pendle PT markets.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Do NOT deposit into sBOLD: on 18 Nov 2026 the sBOLD vault was drained of ~$3.43M in a flash-loan attack on a pricing-logic bug, and the vault was paused ~40 minutes after the first transactions — after the funds were gone; its post-exploit status was not verified.',
        cost: 'nothing — this step is a warning',
        time: '5 minutes',
      },
      {
        text: 'Exit by redeeming vault shares; there is no fixed lockup, but withdrawals depend on on-market liquidity and free up only as borrowers repay, and Morpho V1 fee changes can be immediate.',
        cost: 'about $0.50 of gas to redeem',
        time: '10 minutes, plus the liquidity wait',
      },
      {
        text: 'Risk: curator-judgement risk is the primary risk — K3’s own high-LLTV vaults (94.5–96.5% in the ETH Maxi vault) concentrate risk in Lido/Ether.fi infrastructure and slashing; no K3 points program or token exists.',
        cost: 'the $150 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
  symbiotic: {
    verdict:
      'The longest-running points program in the set — since June 2024, Season 2 from January 2025 — and still no token after two and a half years, which has drawn public skepticism. Points are an off-chain scoreboard with no conversion commitment; the farm is restaking yield plus points.',
    meta: { venue: 'Symbiotic Ethereum', capital: '$750', gas: '$12', hold: '30d', risk: 'Medium-High', core: 'Symbiotic vaults · Points S2 · No token' },
    steps: [
      {
        text: 'Deposit $750 of an ERC-20 collateral (e.g. weETH via ether.fi, or a Mellow LRT vault) into a Symbiotic vault on Ethereum and delegate it to an operator securing a network; any ERC-20 can be collateral, unlike ETH-centric EigenLayer.',
        cost: '$750 of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit',
        time: '15 minutes to set up',
      },
      {
        text: 'Earn Symbiotic Points: Season 2 pays for collateral actually delegated to a network (roughly double Season 1’s idle-deposit rate) plus native network rewards; Core V2 points run at TVL allocated to adapters x 0.001 per hour.',
        cost: 'no further cost while delegated',
        time: '30 days minimum',
      },
      {
        text: 'Hold at least 30 days and keep the delegation active — points accrue per hour on delegated stake, and vault curators can take an admin fee of up to 5% before the rest goes to stakers pro-rata.',
        cost: 'the $750 stays delegated',
        time: '30 days minimum',
      },
      {
        text: 'Exit in two steps: request withdrawal in epoch k, claimable only after epoch k+1 ends — with a 7-day vault epoch that is a 7–14 day delay — and requested funds remain slashable until the claim boundary.',
        cost: 'about $6 of gas to request and claim',
        time: '10 minutes, plus 7–14 days',
      },
      {
        text: 'Risk: networks can slash delegated collateral for operator misbehaviour; a 2-of-3 Safe owns the vault, delegator and slasher factories with no timelock; and the similarly named SIS token belongs to Symbiosis Finance, an unrelated project — any “Symbiotic token” sale or claim page is a scam.',
        cost: 'the $750 stays at risk until claimed',
        time: 'ongoing',
      },
    ],
  },
  clearstar: {
    verdict:
      'A realised 29.9% share-price write-down in its largest vault (Clearstar Yield USDC, 25 June 2026, after Resolv USR exposure) with no public explanation found — check collateral before depositing. No audits listed, no points program, no token.',
    meta: { venue: 'Morpho Base', capital: '$150', gas: '$1', hold: '30d', risk: 'High', core: 'Morpho Base · 0% fee · 29.9% write-down' },
    steps: [
      {
        text: 'Deposit $150 of USDC into Clearstar Base RWA on Morpho (Base) — created 22 Jan 2026, 0% performance fee, net APY 4.89% as of 3 Dec 2026 — and hold the share token.',
        cost: '$150 of capital and about $0.50 of gas',
        time: '15 minutes to set up',
      },
      {
        text: 'Hold the position and let lending interest accrue; the vault lends mainly to the mGLO/USDC market at 91.5% LLTV, so check the collateral mix on the Morpho vault page before depositing.',
        cost: 'no further cost while holding',
        time: '30 days minimum',
      },
      {
        text: 'Alternative leg: the Clearstar cbXRP Yield Vault on Upshift (Base) pays yield via carry trades, lending and LP at a 15% performance fee — but it has an explicit 4-day withdrawal period.',
        cost: 'about $0.50 of gas on Base',
        time: '10 minutes to set up',
      },
      {
        text: 'Exit by redeeming vault shares; Morpho vaults have no fixed lockup but withdrawals depend on on-market liquidity, and parameter changes sit behind 3-day timelocks (3–7 days on the cbAssets vault).',
        cost: 'about $0.50 of gas to redeem',
        time: '10 minutes, plus the liquidity wait',
      },
      {
        text: 'Risk: single-market concentration (~99% in mGLO/USDC for Base RWA, 100% in syrupUSDG/USDC for Core USDG) at 91.5% LLTV means a collateral depeg hits depositors hard — the June 2026 29.9% write-down in Yield USDC is the realised example; no smart-contract audits are listed for Clearstar.',
        cost: 'the $150 stays at risk until redeemed',
        time: 'ongoing',
      },
    ],
  },
});
