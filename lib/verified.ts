// Real-world token verification: the one place in the entry where a protocol name is
// written down by hand. The sealed snapshot records no token for these slugs
// (gecko_id and symbol are both null), but the snapshot's own rules warn that its
// record is not proof, so on 2026-12-06 every one of the 40 watchlist members and
// the v3 board's top 30 (49 protocols in all) was checked against the real world:
// Gate's full spot ticker list, plus targeted searches for the names a ticker list
// cannot settle. A slug is listed here only on positive evidence of a live trading
// token, or on being infrastructure that by design never launches one. A slug
// absent from this file means no token was found, not that one was proven absent.
//
// Statuses:
//   Already Traded - the protocol's own token trades now.
//   Parent Token   - the protocol is a product of a parent ecosystem whose token trades.
//   Stablecoin     - the protocol IS a traded stablecoin.
//   Non-candidate  - infrastructure that by design never launches a protocol token.
//
// Sources are the evidence that decided the flag, not a reading list. The model
// reads only the status; the dashboard shows the tag and the note next to it.

/** One verified flag: the status, the token it rests on, and the evidence. */
export interface VerifiedEntry {
  status: 'Already Traded' | 'Parent Token' | 'Stablecoin' | 'Non-candidate';
  token: string;
  source: string;
}

/** The date the checks were run, in the snapshot's own timezone. */
export const VERIFIED_CHECKED = '2026-12-06';

/** How many protocols the check covered: all 40 watchlist members plus the v3 top 30. */
export const VERIFIED_SCOPE = 49;

/** The flagged slugs. Every other protocol in scope was checked and no token was found. */
export const VERIFIED: Record<string, VerifiedEntry> = {
  'bittensor-dtao': {
    status: 'Parent Token',
    token: 'TAO',
    source: 'Gate TAO/USDT $148.81 on 2026-12-06; dTAO is Bittensor\'s subnet-token system, and TAO itself trades.',
  },
  usdd: {
    status: 'Stablecoin',
    token: 'USDD',
    source: 'Gate USDD/USDT $0.9911 on 2026-12-06; USDD is Tron\'s dollar stablecoin.',
  },
  'hive-protocol': {
    status: 'Already Traded',
    token: 'HIVE',
    source: 'Gate HIVE/USDT $0.02556 on 2026-12-06 (Binance HIVE/USDT too); hive-protocol is the Hive chain\'s DefiLlama entry, and HIVE is its native token.',
  },
  onre: {
    status: 'Already Traded',
    token: 'ONYC',
    source: 'CoinGecko-tracked ONYC ~$1.17 on 2026-12-06, about $250M market cap, trading on Raydium, Orca and Meteora; ONyc is OnRe\'s own tokenized reinsurance asset.',
  },
  'plume-vaults': {
    status: 'Parent Token',
    token: 'PLUME',
    source: 'Gate PLUME/USDT $0.008423 on 2026-12-06; Plume Vaults is Plume Network\'s flagship RWA vault protocol, and PLUME is the network\'s governance and staking token.',
  },
  'mezo-earn': {
    status: 'Parent Token',
    token: 'MEZO',
    source: 'Gate MEZO/USDT $0.001742 on 2026-12-06, token generation event 2026-04-01; mezo-earn is Mezo\'s Earn product, and MEZO is the network token.',
  },
  'flux-finance': {
    status: 'Parent Token',
    token: 'ONDO',
    source: 'ONDO trades on Binance and Coinbase; Flux Finance has no native token and is governed by the Ondo DAO, so ONDO is its governance token.',
  },
  'xrpl-dex': {
    status: 'Parent Token',
    token: 'XRP',
    source: 'Gate XRP/USDT $0.7405 on 2026-12-06; the XRPL DEX is the XRP Ledger\'s native built-in exchange, running since 2012, and XRP is the ledger\'s native asset.',
  },
  tydro: {
    status: 'Parent Token',
    token: 'INK',
    source: 'INK trades (CoinGecko ~$0.00158 on 2026-12-06); Tydro is the Ink Foundation\'s lending protocol on Ink, and INK is the token that funds its liquidity incentives.',
  },
  saturn: {
    status: 'Stablecoin',
    token: 'USDat',
    source: 'USDat is a dollar stablecoin issued by Saturn, trading on Curve and PancakeSwap with about $64M supplied on 2026-12-06; sUSDat is its yield-bearing vault share.',
  },
  'lightning-network': {
    status: 'Non-candidate',
    token: '',
    source: 'Bitcoin\'s Lightning Network is a payment network, not a protocol that issues a token; it has no token by design.',
  },
};

/** Categories that never launch a protocol token: a bridge moves other chains' assets. */
export const NON_CANDIDATE_CATEGORIES: string[] = ['Canonical Bridge'];
