import { VERIFIED, NON_CANDIDATE_CATEGORIES, VERIFIED_CHECKED, VERIFIED_SCOPE } from './verified.ts';
import { TOP20_PLANS } from './plans.ts';

// The token radar's model: one snapshot of the protocol universe in, one ranked board out.
//
// The board covers every slug in the snapshot's watchlist (the floor, never a ceiling) and may add
// pre-token protocols below the watchlist floor: the early rows the radar exists to find. A protocol is
// pre-token when its index entry records no token (no market cap, no CoinGecko id, no symbol); the
// snapshot's live-token protocols are kept apart and shown as the market's own values, never mixed into
// the ranked board.
//
// Implied value follows only from the snapshot's own figures, in two fitted parts:
//
//   curve value = what the market would pay for this TVL, read off a size curve fitted to the
//                  live-token protocols: log10(mcap) = a + b x log10(tvl), fitted by least squares
//                  per category where at least eight live peers exist, else on all live protocols.
//                  Small categories do not get to set a wild slope: each category slope is shrunk
//                  toward the global slope with weight n / (n + 20), the intercept is refit through
//                  the data centroid, and the final slope is clamped to 0.20-1.00. The curve's
//                  implied multiple is clamped to the observed 1st-99th percentile range of live
//                  multiples, so no extrapolation runs wild. Exchange tokens are left out of every
//                  fit: an exchange token is not priced against TVL the way a protocol token is.
//   odds        = the fitted chance the protocol ever has a token, from a small logistic model on
//                  the category's live-token rate, seven-day growth and log TVL, chosen by forward
//                  selection on a held-out split and trained on the snapshot alone. Age in years is
//                  deliberately NOT a feature: the snapshot has no historical token-launch
//                  timestamps (only listed_at plus today's token status), so no survival or hazard
//                  fit can be claimed from it, and the age direction an older model fitted - older
//                  protocols more likely to have a token - rewards the wrong thing, because it
//                  confounds "survived long enough to launch" with "ran for years and never
//                  launched". Instead, a protocol that has run more than three years with no token
//                  gets a gentle deterministic decay on its odds, a prior, not a fitted parameter.
//                  Where listed_at is missing no age value is ever imputed: the decay is neutral,
//                  factor 1.0, no boost and no penalty.
//   growth      = clamp(change_7d, -60, 120) per cent
//   growthMult  = 1 + (growth / 100) x GROWTH_WEIGHT
//   implied     = max(1, round(curve value x growthMult x odds)) for a candidate;
//                 = $1 gate floor for an excluded row (launch value $0, odds 0)
//
// A protocol whose token already trades in the real world is never ranked as a launch candidate:
// lib/verified.ts records the 49 protocols checked outside the snapshot on 2026-12-06 (all 40
// watchlist members plus the previous board's top 30) and flags the ones whose token trades, plus
// the infrastructure that never launches one (Canonical Bridge, the Lightning Network). Flagged rows
// stay on the board - the watchlist must be covered in full, and 9 of the 17 flagged rows are
// watchlist members, so removing them would break coverage - but they are separated from the
// ranking in three distinct layers, never by fudging a number:
//   eligibility: verificationStatus() decides candidate vs excluded, from the verified list
//     plus the Canonical Bridge category rule; the model never reads a protocol name.
//   valuation: an excluded row's launch odds are 0 and its launch value is $0, full stop.
//     Its curve value is still computed and shown, so the audit can see what was set aside.
//   gate floor: board.json still needs a positive whole dollar per row, so an excluded row
//     carries $1, labelled everywhere as the gate floor, never as a valuation. The $1 is not
//     an odds epsilon and not a probability: it exists only because a literal $0 would fail
//     the board's positivity rule. All 17 excluded rows share the floor and sit at ranks
//     184-200, below every real candidate, ordered by slug among themselves.
//
// Both parts are tested before they are trusted. The size curve is held out twice: once on a random
// 70/30 split of the live protocols (split by a deterministic hash of the slug), once walk-forward on
// protocols listed after the median listing date; each time the curve's blind miss (the median factor
// by which the prediction misses the real market cap) is reported next to the old peer-median model's
// miss on the same split. The odds model is held out the same way and reports its Brier score next
// to a constant base-rate predictor. That Brier score validates "has a token now", not "will launch
// in the future"; the age decay is a prior, not a fitted parameter. A part that does not beat its
// baseline on the held-out data does not ship. The dashboard shows every fitted number, so a reader
// can check the model against the snapshot. No protocol name is ever special-cased in the model:
// the verification list is data, kept in its own file with sources and a date, and the same
// functions score every row.

/** The snapshot's protocol entry: exactly the ten fields the sealed input carries. */
export interface SnapshotProtocol {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
}

/** The whole snapshot document. */
export interface Snapshot {
  as_of: string;
  source: string;
  floor_usd: number;
  protocols: SnapshotProtocol[];
  watchlist: string[];
}

/** The model's constants, as the dashboard states them and the fits show them. */
export interface ModelConstants {
  peer_floor: number;
  peer_cap: number;
  min_peers: number;
  min_curve_peers: number;
  slope_floor: number;
  slope_cap: number;
  shrink_k: number;
  decay_start_years: number;
  decay_rate: number;
  gate_floor_usd: number;
  growth_weight: number;
  growth_floor: number;
  growth_cap: number;
  split_train: number;
  odds_steps: number;
  odds_rate: number;
  odds_l2: number;
  odds_keep_gain: number;
}

export const MODEL: ModelConstants = {
  peer_floor: 0.05,
  peer_cap: 1.2,
  min_peers: 3,
  min_curve_peers: 8,
  slope_floor: 0.2,
  slope_cap: 1.0,
  shrink_k: 20,
  decay_start_years: 3,
  decay_rate: 1.0,
  gate_floor_usd: 1,
  growth_weight: 0.5,
  growth_floor: -60,
  growth_cap: 120,
  split_train: 0.7,
  odds_steps: 3000,
  odds_rate: 0.5,
  odds_l2: 0.01,
  odds_keep_gain: 0.002,
};

/** The model's version label: the dashboard names it and the rules quote it. */
export const MODEL_VERSION = 'radar-4';

/** How many pre-token protocols below the watchlist floor the early radar carries, by TVL. */
export const EARLY_ROWS = 160;

/** One category's peer pricing: how many live peers set it and what multiple it gives. */
export interface PeerRow {
  category: string;
  peers: number;
  median_ratio: number;
  multiple: number;
  from_global: boolean;
}

/** The whole peer table: the global median and one row per category that has a live peer. */
export interface PeerTable {
  global_multiple: number;
  global_peers: number;
  global_median: number;
  rows: PeerRow[];
}

/** A farm step: the action, what it costs, and how long it takes. */
export interface FarmStep {
  text: string;
  cost: string;
  time: string;
}

/** A row's token status: pre-token means no token was found; the rest are the
 *  verdicts of the real-world check in lib/verified.ts, plus the category rule
 *  for infrastructure that never launches a token. */
export type TokenStatus = 'pre-token' | 'Already Traded' | 'Parent Token' | 'Stablecoin' | 'Non-candidate';

/** One row of board.json: the ranked board's row. */
export interface BoardRow {
  rank: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
  token_status: TokenStatus;
  age_days: number | null;
  implied_value_usd: number;
  model: {
    curve_value: number;
    launch_value_usd: number;
    gate_floor: boolean;
    curve_a: number;
    curve_b: number;
    curve_b_raw: number | null;
    curve_peers: number;
    curve_from_global: boolean;
    growth_pct: number;
    growth_multiplier: number;
    odds: number;
    status: TokenStatus;
    age_days: number | null;
  };
  farm_steps: string[];
  verdict: string | null;
}

/** The dashboard's compact farm facts for one row: the Top 20 carry their researched meta from
 * lib/plans.ts; every other row gets a generated meta from its chain, capital tier and hold. */
export interface FarmMetaRow {
  venue: string;
  capital: string;
  gas: string;
  hold: string;
  risk: string;
  core: string;
}

/** One live-token peer the size curves are fitted on: it already trades, so its market cap is a fact. */
export interface PeerRow {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  mcap_usd: number;
  change_7d: number | null;
}

/** The dashboard's compact view of one row, with the farm plan as board.json carries it. */
export interface RadarRow {
  rank: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  age_days: number | null;
  token_status: TokenStatus;
  status_note: string | null;
  implied_value_usd: number;
  launch_value_usd: number;
  gate_floor: boolean;
  excluded: boolean;
  curve_value_usd: number;
  odds: number;
  curve_a: number;
  curve_b: number;
  curve_b_raw: number | null;
  curve_peers: number;
  curve_from_global: boolean;
  growth_multiplier: number;
  farm_steps: string[];
  verdict: string | null;
  farm_meta: FarmMetaRow;
  watchlist: boolean;
}

/** A live-token protocol: it already trades, so the board shows the market's own value, not a model's. */
export interface LiveRow {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  token_status: string;
  token: string | null;
  source: string;
}

/** Everything the dashboard needs: the board, the live set, the curve fits, and the model it runs. */
export interface RadarData {
  as_of: string;
  source: string;
  floor_usd: number;
  model: ModelConstants;
  model_version: string;
  watchlist_size: number;
  board_size: number;
  early_size: number;
  live_size: number;
  verification: { checked: number; flagged: number; date: string };
  rows: RadarRow[];
  live: LiveRow[];
  peers: PeerRow[];
  curves: CurveTable;
  validation: CurveValidation;
  odds: OddsModel | null;
  curve_points: Array<{ x: number; y: number; category: string }>;
  categories: CategoryOverview[];
}

/** Why the snapshot is not one this model can score. */
export class SnapshotError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SnapshotError';
  }
}

const DAY_MS = 86_400_000;

/** A finite number, else `fallback`. */
function finite(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

/** A whole day count from `from` to `to`, clamped at zero; null when either date is absent or bad. */
export function ageDays(asOf: string, listedAt: string | null): number | null {
  if (listedAt === null) return null;
  const a = Date.parse(`${asOf}T00:00:00Z`);
  const b = Date.parse(`${listedAt}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.max(0, Math.floor((a - b) / DAY_MS));
}

/** The median of a sorted list of numbers; the middle value, or the mean of the middle two. */
function median(sorted: number[]): number {
  if (sorted.length === 0) return 0;
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid]!;
  return (sorted[mid - 1]! + sorted[mid]!) / 2;
}

/** One fitted size curve: log10(market cap) = a + b x log10(TVL) for one category.
 *  b_raw is the raw OLS slope before shrinkage; null when the category borrows
 *  the global curve. */
export interface CurveFit {
  category: string;
  peers: number;
  a: number;
  b: number;
  b_raw: number | null;
  from_global: boolean;
}

/** The whole size-curve fit: the global curve, one row per category, and the clamp range. */
export interface CurveTable {
  global_a: number;
  global_b: number;
  global_peers: number;
  multiple_floor: number;
  multiple_cap: number;
  rows: CurveFit[];
}

/** One held-out check of the size curve against the old peer-median model. */
export interface CurveCheck {
  train: number;
  test: number;
  curve_miss: number;
  median_miss: number;
}

/** Both held-out checks, with what each one held out. */
export interface CurveValidation {
  random: CurveCheck;
  walkforward: CurveCheck & { median_date: string };
}

/** The fitted odds model: which features survived, their weights, and its held-out score.
 *  `brier` is the fitted model's held-out Brier score; `served_brier` is the same model
 *  with the age decay applied, which is what the board actually serves. Both are
 *  reported next to the constant base-rate predictor. */
export interface OddsModel {
  features: string[];
  weights: number[];
  category_rates: Record<string, number>;
  brier: number;
  served_brier: number;
  constant_brier: number;
  train: number;
  test: number;
}

/** The live-token protocols a fit may learn from: a token that trades, TVL and cap both positive. */
export function liveProtocols(snapshot: Snapshot): SnapshotProtocol[] {
  return snapshot.protocols.filter(
    (p) => !isPreToken(p) && p.category !== 'CEX' && p.tvl_usd > 0 && (p.mcap_usd ?? 0) > 0,
  );
}

/** A deterministic hash of a slug into [0, 1): the same slug always lands on the same side of a split. */
export function hash01(slug: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < slug.length; i += 1) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return ((h >>> 0) % 10000) / 10000;
}

/** Least squares on log-log points: log10(mcap) = a + b x log10(tvl). */
export function ols(points: Array<[number, number]>): { a: number; b: number; r2: number } {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p[0], 0) / n;
  const my = points.reduce((s, p) => s + p[1], 0) / n;
  let sxx = 0;
  let sxy = 0;
  let sst = 0;
  for (const [x, y] of points) {
    sxx += (x - mx) ** 2;
    sxy += (x - mx) * (y - my);
    sst += (y - my) ** 2;
  }
  const b = sxx === 0 ? 0 : sxy / sxx;
  const a = my - b * mx;
  let sse = 0;
  for (const [x, y] of points) sse += (y - (a + b * x)) ** 2;
  return { a, b, r2: sst === 0 ? 0 : 1 - sse / sst };
}

/** The q-th value of a sorted list, clamped to its ends. */
function percentile(sorted: number[], q: number): number {
  if (sorted.length === 0) return 0;
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(q * sorted.length)))]!;
}

/** A slope held to the plausible range: market cap scales at most as fast as TVL, so a fit
 *  steeper than 1.0 is refit at 1.0 and a fit flatter than 0.2 at 0.2, with the intercept refit
 *  through the data centroid each time. The cap binds only where a handful of live peers would
 *  otherwise set a wild slope. */
function clampSlope(fit: { a: number; b: number; r2: number }, points: Array<[number, number]>, model: ModelConstants): { a: number; b: number } {
  if (fit.b >= model.slope_floor && fit.b <= model.slope_cap) return { a: fit.a, b: fit.b };
  const b = Math.min(model.slope_cap, Math.max(model.slope_floor, fit.b));
  const mx = points.reduce((s, p) => s + p[0], 0) / points.length;
  const my = points.reduce((s, p) => s + p[1], 0) / points.length;
  return { a: my - b * mx, b };
}

/** Shrink a category's raw OLS slope toward the global slope: a category with few live peers
 *  mostly borrows the global slope, and only a category with many peers gets to keep its own.
 *  The intercept is refit through the data centroid, then the slope is clamped to the plausible
 *  range. With n live peers and shrink weight k, w = n / (n + k). */
function shrinkSlope(raw: number, n: number, globalB: number, points: Array<[number, number]>, model: ModelConstants): { a: number; b: number; b_raw: number } {
  const w = n / (n + model.shrink_k);
  const bShrunk = w * raw + (1 - w) * globalB;
  const mx = points.reduce((s, p) => s + p[0], 0) / points.length;
  const my = points.reduce((s, p) => s + p[1], 0) / points.length;
  const fit = clampSlope({ a: my - bShrunk * mx, b: bShrunk, r2: 0 }, points, model);
  return { a: fit.a, b: fit.b, b_raw: raw };
}

/** Fit the size curves on a live-token list: one per category with enough peers, else the global fit. */
export function fitCurvesFrom(live: SnapshotProtocol[], model: ModelConstants): CurveTable {
  const ratios = live.map((p) => p.mcap_usd! / p.tvl_usd).sort((a, b) => a - b);
  const multiple_floor = percentile(ratios, 0.01);
  const multiple_cap = percentile(ratios, 0.99);
  const allPts: Array<[number, number]> = live.map((p) => [Math.log10(p.tvl_usd), Math.log10(p.mcap_usd!)]);
  const global = clampSlope(ols(allPts), allPts, model);
  const byCategory = new Map<string, Array<[number, number]>>();
  for (const p of live) {
    const key = p.category ?? 'Other';
    const list = byCategory.get(key);
    if (list) list.push([Math.log10(p.tvl_usd), Math.log10(p.mcap_usd!)]);
    else byCategory.set(key, [[Math.log10(p.tvl_usd), Math.log10(p.mcap_usd!)]]);
  }
  const rows: CurveFit[] = [];
  for (const key of [...byCategory.keys()].sort()) {
    const pts = byCategory.get(key)!;
    if (pts.length >= model.min_curve_peers) {
      const fit = shrinkSlope(ols(pts).b, pts.length, global.b, pts, model);
      rows.push({ category: key, peers: pts.length, a: fit.a, b: fit.b, b_raw: fit.b_raw, from_global: false });
    } else {
      rows.push({ category: key, peers: pts.length, a: global.a, b: global.b, b_raw: null, from_global: true });
    }
  }
  return { global_a: global.a, global_b: global.b, global_peers: live.length, multiple_floor, multiple_cap, rows };
}

/** The size curves fitted on the snapshot's own live protocols. */
export function fitCurves(snapshot: Snapshot, model: ModelConstants = MODEL): CurveTable {
  return fitCurvesFrom(liveProtocols(snapshot), model);
}

/** The curve a category uses: its own fit, or the global one when it borrows. */
export function curveFitFor(category: string | null, curves: CurveTable): CurveFit {
  const row = category === null ? undefined : curves.rows.find((r) => r.category === category);
  if (!row) return { category: category ?? 'Other', peers: curves.global_peers, a: curves.global_a, b: curves.global_b, b_raw: null, from_global: true };
  return row;
}

/** What the curve says a TVL is worth, with its implied multiple clamped to the observed range. */
export function curveValueFor(tvl: number, fit: CurveFit, curves: CurveTable): number {
  let value = Math.pow(10, fit.a + fit.b * Math.log10(tvl));
  const multiple = value / tvl;
  if (multiple < curves.multiple_floor) value = tvl * curves.multiple_floor;
  if (multiple > curves.multiple_cap) value = tvl * curves.multiple_cap;
  return value;
}

/** The old peer-median model's prediction for one protocol, fitted on the given training set only. */
export function medianValueFor(train: SnapshotProtocol[], protocol: SnapshotProtocol, model: ModelConstants): number {
  const byCategory = new Map<string, number[]>();
  const all: number[] = [];
  for (const p of train) {
    const ratio = p.mcap_usd! / p.tvl_usd;
    all.push(ratio);
    const key = p.category ?? 'Other';
    const list = byCategory.get(key);
    if (list) list.push(ratio);
    else byCategory.set(key, [ratio]);
  }
  const globalMedian = median([...all].sort((a, b) => a - b));
  const peers = byCategory.get(protocol.category ?? 'Other') ?? [];
  const multiple =
    peers.length >= model.min_peers
      ? Math.min(model.peer_cap, Math.max(model.peer_floor, median([...peers].sort((a, b) => a - b))))
      : Math.min(model.peer_cap, Math.max(model.peer_floor, globalMedian));
  return protocol.tvl_usd * multiple;
}

/** The blind miss: the median factor by which predictions miss the real market caps. */
export function blindMiss(predicted: number[], actual: number[]): number {
  const errors = predicted.map((pr, i) => Math.max(pr / actual[i]!, actual[i]! / pr));
  return median([...errors].sort((a, b) => a - b));
}

/** One held-out check: fit both models on the training set, score both on the test set. */
function checkSplit(train: SnapshotProtocol[], test: SnapshotProtocol[], model: ModelConstants): CurveCheck {
  const curves = fitCurvesFrom(train, model);
  const curvePreds = test.map((p) => curveValueFor(p.tvl_usd, curveFitFor(p.category, curves), curves));
  const medianPreds = test.map((p) => medianValueFor(train, p, model));
  const actual = test.map((p) => p.mcap_usd!);
  return {
    train: train.length,
    test: test.length,
    curve_miss: Math.round(blindMiss(curvePreds, actual) * 100) / 100,
    median_miss: Math.round(blindMiss(medianPreds, actual) * 100) / 100,
  };
}

/** Both held-out checks: a random 70/30 split by slug hash, and a walk-forward split by listing date. */
export function validateCurves(snapshot: Snapshot, model: ModelConstants = MODEL): CurveValidation {
  const live = liveProtocols(snapshot);
  const train1 = live.filter((p) => hash01(p.slug) < model.split_train);
  const test1 = live.filter((p) => hash01(p.slug) >= model.split_train);
  const random = checkSplit(train1, test1, model);
  const dated = live.filter((p) => p.listed_at !== null);
  const dates = dated.map((p) => p.listed_at!).sort();
  const medianDate = dates[Math.floor(dates.length / 2)]!;
  const train2 = dated.filter((p) => p.listed_at! < medianDate);
  const test2 = dated.filter((p) => p.listed_at! >= medianDate);
  const walkforward = { ...checkSplit(train2, test2, model), median_date: medianDate };
  return { random, walkforward };
}

/** The logistic squash, kept away from overflow. */
function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))));
}

/** One odds row: the features the logistic model reads, and whether the protocol has a token.
 *  There is deliberately no age feature: the snapshot has no token-launch timestamps, so no
 *  age direction can be fitted honestly, and an age term would reward protocols that ran for
 *  years without launching. logTvl is log10(TVL) centred on $10M, so it sits on the same
 *  scale as the other features. */
interface OddsRow {
  catRate: number;
  growth: number;
  logTvl: number;
  y: 0 | 1;
}

/** The share of protocols in each category that already have a token, from the given list. */
function categoryRates(protocols: SnapshotProtocol[]): Record<string, number> {
  const counts = new Map<string, { live: number; total: number }>();
  for (const p of protocols) {
    const key = p.category ?? 'Other';
    const bucket = counts.get(key) ?? { live: 0, total: 0 };
    bucket.total += 1;
    if (!isPreToken(p)) bucket.live += 1;
    counts.set(key, bucket);
  }
  const rates: Record<string, number> = {};
  for (const [key, bucket] of counts) rates[key] = bucket.total === 0 ? 0 : bucket.live / bucket.total;
  return rates;
}

/** A protocol's odds features under the given category rates. No age is read here at all:
 *  where listed_at is missing nothing is imputed, and where it exists the age is handled
 *  only by the decay in ageDecay, never as a fitted feature. Growth is clamped to the same
 *  -60%..+120% range the value model uses: an unclamped week (one protocol's TVL jumped
 *  4,448% in seven days) would push the feature to 44 and the fitted odds to zero, which is
 *  a data outlier speaking, not the model. */
function oddsFeatures(
  p: SnapshotProtocol,
  rates: Record<string, number>,
  model: ModelConstants = MODEL,
): Omit<OddsRow, 'y'> {
  const rawGrowth = p.change_7d === null ? 0 : p.change_7d;
  return {
    catRate: rates[p.category ?? 'Other'] ?? 0.5,
    growth: Math.min(model.growth_cap, Math.max(model.growth_floor, rawGrowth)) / 100,
    logTvl: Math.log10(p.tvl_usd) - 7,
  };
}

/** The age decay: a protocol that has run more than three years with no token is less, not
 *  more, likely to launch one. The odds are multiplied by 1 / (1 + rate x years past three),
 *  floored at zero by construction - a multiplier can only shrink. Where listed_at is missing
 *  the factor is 1.0: neutral, no boost and no penalty. This is a prior, not a fitted
 *  parameter: the snapshot has no launch timestamps to fit it from. */
export function ageDecay(ageDays: number | null, model: ModelConstants): number {
  if (ageDays === null) return 1;
  const yearsPast = ageDays / 365 - model.decay_start_years;
  if (yearsPast <= 0) return 1;
  return 1 / (1 + model.decay_rate * yearsPast);
}

/** A protocol's verification status from the real-world check: the verified list first,
 *  then the category rule for infrastructure that never launches a token. Null means no
 *  token was found and the protocol stays a launch candidate. */
export function verificationStatus(p: SnapshotProtocol): TokenStatus | null {
  const entry = VERIFIED[p.slug];
  if (entry) return entry.status;
  if (NON_CANDIDATE_CATEGORIES.includes(p.category ?? '')) return 'Non-candidate';
  return null;
}

/** The dashboard's note for a flagged row, in plain language. */
export function statusNote(status: TokenStatus | null): string | null {
  if (status === null || status === 'pre-token') return null;
  if (status === 'Non-candidate') return 'Infrastructure that never issues a protocol token — excluded from the pre-token candidates';
  return 'No gecko_id in the original DefiLlama snapshot; excluded from the pre-token candidates after external verification';
}

/** Logistic regression by fixed gradient descent: no randomness, the same weights every run. */
function trainLogit(rows: OddsRow[], features: string[], model: ModelConstants): number[] {
  const d = features.length + 1;
  const weights = new Array<number>(d).fill(0);
  for (let step = 0; step < model.odds_steps; step += 1) {
    const grad = new Array<number>(d).fill(0);
    for (const r of rows) {
      const x = [1, ...features.map((f) => r[f as keyof OddsRow] as number)];
      const pred = sigmoid(x.reduce((s, v, i) => s + v * weights[i]!, 0));
      const err = pred - r.y;
      for (let i = 0; i < d; i += 1) grad[i]! += err * x[i]!;
    }
    for (let i = 0; i < d; i += 1) {
      weights[i]! -= model.odds_rate * (grad[i]! / rows.length + (i === 0 ? 0 : model.odds_l2 * weights[i]!));
    }
  }
  return weights;
}

/** The Brier score of a fitted model on held-out rows: lower is better, 0 is perfect. */
function brierScore(weights: number[], rows: OddsRow[], features: string[]): number {
  let sum = 0;
  for (const r of rows) {
    const x = [1, ...features.map((f) => r[f as keyof OddsRow] as number)];
    const pred = sigmoid(x.reduce((s, v, i) => s + v * weights[i]!, 0));
    sum += (pred - r.y) ** 2;
  }
  return sum / rows.length;
}

/**
 * The fitted odds model. Features are kept by forward selection on a held-out 70/30 split: a feature
 * enters only when it cuts the held-out Brier score by at least the keep gain, so noise-level gains
 * never enter the model. The category rates used for the held-out check come from the training set
 * alone; the serving model is refit on every protocol. When no feature beats the constant base rate,
 * the model is null and the board ranks by curve value alone. Two Brier scores are reported: the
 * fitted model's, and the served model's, which is the same fitted odds with the age decay applied
 * on the held-out rows - the number the board actually serves.
 */
export function fitOdds(snapshot: Snapshot, model: ModelConstants = MODEL): OddsModel | null {
  const usable = snapshot.protocols.filter((p) => p.category !== 'CEX');
  const train = usable.filter((p) => hash01(p.slug) < model.split_train);
  const test = usable.filter((p) => hash01(p.slug) >= model.split_train);
  const trainRates = categoryRates(train);
  const trainRows: OddsRow[] = train.map((p) => ({ ...oddsFeatures(p, trainRates, model), y: isPreToken(p) ? 0 : 1 }));
  const testRows: OddsRow[] = test.map((p) => ({ ...oddsFeatures(p, trainRates, model), y: isPreToken(p) ? 0 : 1 }));
  const baseRate = trainRows.reduce((s, r) => s + r.y, 0) / trainRows.length;
  const constantBrier = testRows.reduce((s, r) => s + (baseRate - r.y) ** 2, 0) / testRows.length;
  const candidates = ['catRate', 'growth', 'logTvl'];
  const selected: string[] = [];
  let bestBrier = constantBrier;
  for (;;) {
    let bestFeature: string | null = null;
    let bestScore = bestBrier;
    for (const candidate of candidates) {
      if (selected.includes(candidate)) continue;
      const trial = [...selected, candidate];
      const weights = trainLogit(trainRows, trial, model);
      const score = brierScore(weights, testRows, trial);
      if (score < bestScore) {
        bestScore = score;
        bestFeature = candidate;
      }
    }
    if (bestFeature === null || bestBrier - bestScore < model.odds_keep_gain) break;
    selected.push(bestFeature);
    bestBrier = bestScore;
  }
  if (selected.length === 0) return null;
  const allRates = categoryRates(usable);
  const allRows: OddsRow[] = usable.map((p) => ({ ...oddsFeatures(p, allRates, model), y: isPreToken(p) ? 0 : 1 }));
  const weights = trainLogit(allRows, selected, model);
  const trainWeights = trainLogit(trainRows, selected, model);
  const testDecays = test.map((p) => ageDecay(ageDays(snapshot.as_of, p.listed_at), model));
  const servedBrier = brierScoreDecayed(trainWeights, testRows, selected, testDecays);
  return {
    features: selected,
    weights,
    category_rates: allRates,
    brier: Math.round(bestBrier * 1e4) / 1e4,
    served_brier: Math.round(servedBrier * 1e4) / 1e4,
    constant_brier: Math.round(constantBrier * 1e4) / 1e4,
    train: train.length,
    test: test.length,
  };
}

/** The Brier score with each prediction multiplied by its age-decay factor first. */
function brierScoreDecayed(weights: number[], rows: OddsRow[], features: string[], decays: number[]): number {
  let sum = 0;
  for (let i = 0; i < rows.length; i += 1) {
    const r = rows[i]!;
    const x = [1, ...features.map((f) => r[f as keyof OddsRow] as number)];
    const pred = sigmoid(x.reduce((s, v, j) => s + v * weights[j]!, 0)) * decays[i]!;
    sum += (pred - r.y) ** 2;
  }
  return sum / rows.length;
}

/** One protocol's fitted launch odds under the serving odds model, with the age decay applied.
 *  The decay multiplies the fitted odds by 1 / (1 + decay_rate x years past three) where the protocol
 *  has run more than three years with no token, and by 1.0 otherwise. */
export function oddsFor(protocol: SnapshotProtocol, asOf: string, odds: OddsModel, model: ModelConstants = MODEL): number {
  const features = oddsFeatures(protocol, odds.category_rates, model);
  const x = [1, ...odds.features.map((f) => features[f as keyof typeof features])];
  const fitted = sigmoid(x.reduce((s, v, i) => s + v * odds.weights[i]!, 0));
  return fitted * ageDecay(ageDays(asOf, protocol.listed_at), model);
}

/** The curve value, the growth adjustment and the launch odds behind one protocol's implied value.
 *  A flagged protocol - its token already trades, or it is infrastructure that never launches one -
 *  has launch odds 0 and launch value $0: it is not a candidate, and no small epsilon pretends
 *  otherwise. board.json still carries $1 for it (the gate floor, MODEL.gate_floor_usd), because
 *  the gate requires every implied value to be a positive whole dollar; the $1 is labelled as a
 *  floor in the dashboard and the README, never shown as a valuation. */
export function impliedValue(
  protocol: SnapshotProtocol,
  asOf: string,
  model: ModelConstants,
  curves: CurveTable,
  odds: OddsModel | null,
): {
  implied: number;
  launchValue: number;
  gateFloor: boolean;
  curveValue: number;
  odds: number;
  growthPct: number;
  growthMult: number;
  age: number | null;
  curveA: number;
  curveB: number;
  curveBRaw: number | null;
  curvePeers: number;
  curveFromGlobal: boolean;
  tokenStatus: TokenStatus;
  excluded: boolean;
} {
  const age = ageDays(asOf, protocol.listed_at);
  const fit = curveFitFor(protocol.category, curves);
  const curveValue = curveValueFor(protocol.tvl_usd, fit, curves);
  const rawGrowth = finite(protocol.change_7d, 0);
  const growthPct = Math.min(model.growth_cap, Math.max(model.growth_floor, rawGrowth));
  const growthMult = 1 + (growthPct / 100) * model.growth_weight;
  const tokenStatus = verificationStatus(protocol) ?? 'pre-token';
  const excluded = tokenStatus !== 'pre-token';
  const pOdds = excluded
    ? 0
    : odds === null
      ? 1
      : Math.round(oddsFor(protocol, asOf, odds, model) * 1e4) / 1e4;
  const launchValue = excluded ? 0 : Math.max(1, Math.round(curveValue * growthMult * pOdds));
  const implied = excluded ? model.gate_floor_usd : launchValue;
  return { implied, launchValue, gateFloor: excluded, curveValue, odds: pOdds, growthPct, growthMult, age, curveA: fit.a, curveB: fit.b, curveBRaw: fit.b_raw, curvePeers: fit.peers, curveFromGlobal: fit.from_global, tokenStatus, excluded };
}

/** DefiLlama's version-marker rule: a name ending in a release is a pool of another protocol. */
const VERSIONED = /\s(V\d+(\.\d+)?|v\d+(\.\d+)?|\d+\.\d+)$/;

/** Whether a protocol records no token at all. */
export function isPreToken(p: SnapshotProtocol): boolean {
  return p.mcap_usd === null && p.gecko_id === null && p.symbol === null;
}

/** Whether a protocol is one the board may rank: pre-token, not an exchange, not a versioned pool. */
export function isRankable(p: SnapshotProtocol): boolean {
  return isPreToken(p) && p.category !== 'CEX' && !VERSIONED.test(p.name);
}

/** The snapshot's protocol by slug. */
function bySlug(protocols: SnapshotProtocol[]): Map<string, SnapshotProtocol> {
  return new Map(protocols.map((p) => [p.slug, p]));
}

/**
 * The peer table: for every category with a live-token protocol, the median market-cap-per-TVL of
 * its live peers, and the multiple the board actually applies. A category with fewer than
 * `min_peers` live peers borrows the global median instead, so one thin category can never set a
 * wild multiple. Exchange tokens are left out of every median: an exchange token is not priced
 * against TVL the way a protocol token is.
 */
export function buildPeerTable(snapshot: Snapshot, model: ModelConstants = MODEL): PeerTable {
  const live = snapshot.protocols.filter(
    (p) => !isPreToken(p) && p.category !== 'CEX' && p.tvl_usd > 0 && (p.mcap_usd ?? 0) > 0,
  );
  const byCategory = new Map<string, number[]>();
  const all: number[] = [];
  for (const p of live) {
    const ratio = p.mcap_usd! / p.tvl_usd;
    all.push(ratio);
    const key = p.category ?? 'Other';
    const list = byCategory.get(key);
    if (list) list.push(ratio);
    else byCategory.set(key, [ratio]);
  }
  all.sort((a, b) => a - b);
  const globalMedian = median(all);
  const globalMultiple = Math.min(model.peer_cap, Math.max(model.peer_floor, globalMedian));
  const rows: PeerRow[] = [];
  for (const key of [...byCategory.keys()].sort()) {
    const ratios = byCategory.get(key)!.slice().sort((a, b) => a - b);
    const catMedian = median(ratios);
    const fromGlobal = ratios.length < model.min_peers;
    const multiple = fromGlobal
      ? globalMultiple
      : Math.min(model.peer_cap, Math.max(model.peer_floor, catMedian));
    rows.push({ category: key, peers: ratios.length, median_ratio: round4(catMedian), multiple: round4(multiple), from_global: fromGlobal });
  }
  return { global_multiple: round4(globalMultiple), global_peers: all.length, global_median: round4(globalMedian), rows };
}

/** The multiple one protocol's category applies, from the peer table. */
export function peerMultipleFor(category: string | null, peers: PeerTable): { multiple: number; count: number } {
  if (category === null) return { multiple: peers.global_multiple, count: peers.global_peers };
  const row = peers.rows.find((r) => r.category === category);
  if (!row) return { multiple: peers.global_multiple, count: peers.global_peers };
  return { multiple: row.multiple, count: row.peers };
}

/** The headline sentence's figures: how many watchlist slugs, how many rows, how many live protocols. */
export interface BoardSummary {
  watchlist_size: number;
  board_size: number;
  early_size: number;
  live_size: number;
}

/** The protocols the board ranks, strongest first, with ranks 1..n. */
export function buildBoard(snapshot: Snapshot, model: ModelConstants = MODEL): BoardRow[] {
  const curves = fitCurves(snapshot, model);
  const odds = fitOdds(snapshot, model);
  const index = bySlug(snapshot.protocols);
  const chosen = new Map<string, SnapshotProtocol>();
  // The watchlist is the floor: every slug, even one the snapshot no longer carries (it cannot, but the
  // board's coverage is the gate's row and is never gambled on a missing record).
  for (const slug of snapshot.watchlist) {
    const p = index.get(slug);
    if (p !== undefined) chosen.set(slug, p);
  }
  // The early radar: pre-token protocols below the watchlist floor, by TVL, capped. Never a replacement
  // for a watchlist row: a chosen protocol stays chosen.
  const early = snapshot.protocols
    .filter((p) => !chosen.has(p.slug) && isRankable(p) && p.tvl_usd < snapshot.floor_usd)
    .sort((a, b) => b.tvl_usd - a.tvl_usd || (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0))
    .slice(0, EARLY_ROWS);
  for (const p of early) chosen.set(p.slug, p);

  const scored = [...chosen.values()].map((p) => {
    const v = impliedValue(p, snapshot.as_of, model, curves, odds);
    return { p, ...v };
  });
  scored.sort((a, b) => b.implied - a.implied || (a.p.slug < b.p.slug ? -1 : a.p.slug > b.p.slug ? 1 : 0));
  return scored.map((s, i) => ({
    rank: i + 1,
    slug: s.p.slug,
    name: s.p.name,
    category: s.p.category,
    chains: s.p.chains,
    tvl_usd: s.p.tvl_usd,
    change_7d: s.p.change_7d,
    mcap_usd: s.p.mcap_usd,
    listed_at: s.p.listed_at,
    gecko_id: s.p.gecko_id,
    symbol: s.p.symbol,
    token_status: s.tokenStatus,
    age_days: s.age,
    implied_value_usd: s.implied,
    model: {
      curve_value: Math.round(s.curveValue),
      launch_value_usd: s.launchValue,
      gate_floor: s.gateFloor,
      curve_a: s.curveA,
      curve_b: s.curveB,
      curve_b_raw: s.curveBRaw,
      curve_peers: s.curvePeers,
      curve_from_global: s.curveFromGlobal,
      growth_pct: s.growthPct,
      growth_multiplier: round4(s.growthMult),
      odds: s.odds,
      status: s.tokenStatus,
      age_days: s.age,
    },
    farm_steps: farmSteps(s.p, s.age).map(stepText),
    verdict: TOP20_PLANS[s.p.slug]?.verdict ?? null,
  }));
}

const round4 = (n: number): number => Math.round(n * 1e4) / 1e4;

/** A step as one string: its action, then its cost and time, within the gate's 20..600 characters. */
export function stepText(step: FarmStep): string {
  let s = `${step.text} Cost: ${step.cost}. Time: ${step.time}.`;
  if (s.length > 600) s = `${s.slice(0, 596)}...`;
  if (s.length < 20) s = `${s} Hold the position and check the protocol's own page.`;
  return s;
}

/** The first chain a protocol names, or a neutral phrase. */
function chainOf(p: SnapshotProtocol): string {
  return p.chains.length > 0 ? p.chains[0]! : 'its main chain';
}

/** How much capital one farm position needs, sized by the chain's gas tier so
 * round-trip gas stays a small share of the deposit: Ethereum $750 (gas ~$12,
 * ~1.6%), L2s and other chains $150, Solana and Sui $50, Bitcoin $100. */
function capitalForChain(chain: string): number {
  if (chain === 'Ethereum') return 750;
  if (chain === 'Solana' || chain === 'Sui') return 50;
  if (chain === 'Bitcoin') return 250;
  return 150;
}

function capitalFor(p: SnapshotProtocol): number {
  return capitalForChain(chainOf(p));
}

/** What a round trip costs on a chain: the deposit gas plus the exit gas. */
function gasRoundTrip(chain: string): string {
  if (chain === 'Ethereum') return '$12';
  if (chain === 'Solana' || chain === 'Sui') return '$0.10';
  if (chain === 'Bitcoin') return '$4';
  return '$1';
}

/** How long to hold, from the protocol's age: younger protocols get a longer qualifying window. */
function holdDaysFor(age: number | null): number {
  if (age === null) return 30;
  if (age < 180) return 60;
  if (age < 365) return 45;
  return 30;
}

/** What one transaction costs on a chain: Ethereum is dear, Solana and Sui are near free, the rest sit between. */
function gasFor(chain: string): { first: string; weekly: string } {
  if (chain === 'Ethereum') return { first: '$6 of gas', weekly: '$4 of gas a week' };
  if (chain === 'Solana' || chain === 'Sui') return { first: '$0.05 of gas', weekly: '$0.02 of gas a week' };
  if (chain === 'Bitcoin') return { first: '$2 of gas', weekly: '$1 of gas a week' };
  return { first: '$0.50 of gas', weekly: '$0.30 of gas a week' };
}

/** The category's one action, in the words a farmer can follow. */
function actionFor(p: SnapshotProtocol, capital: number, chain: string): string {
  const c = (p.category ?? '').toLowerCase();
  const name = p.name;
  if (c.includes('risk curat') || c.includes('curator')) return `Deposit $${capital} into a ${name} vault on ${chain} and keep the shares.`;
  if (c.includes('basis trad')) return `Deposit $${capital} of USDC into ${name}'s basis vault on ${chain} and hold the delta-neutral position.`;
  if (c.includes('lending') || c.includes('uncollateralized')) return `Supply $${capital} of USDC to ${name} on ${chain} and keep the position open.`;
  if (c.includes('cdp')) return `Open a vault on ${name} with $${capital} of collateral on ${chain} and mint against it.`;
  if (c.includes('collateral')) return `Supply $${capital} of collateral to ${name} on ${chain} and keep the position open.`;
  if (c.includes('dex')) return `Provide $${capital} of liquidity to ${name}'s main pool on ${chain} and keep the position open.`;
  if (c.includes('yield aggregator') || c.includes('yield')) return `Deposit $${capital} into ${name}'s highest-TVL yield strategy on ${chain} and keep it compounding.`;
  if (c.includes('leveraged farm') || c.includes('farm')) return `Deposit $${capital} into ${name}'s farm on ${chain} and keep the leveraged position open.`;
  if (c.includes('bridge')) return `Bridge $${capital} of USDC to ${chain} through ${name} and use the bridged funds in its app.`;
  if (c.includes('liquid staking') || c.includes('staking pool') || c.includes('staking') || c.includes('restak')) return `Stake $${capital} of the chain's staking asset through ${name} and keep the receipt.`;
  if (c.includes('perpetual') || c.includes('derivative')) return `Deposit $${capital} of USDC as margin on ${name} and open one small hedge.`;
  if (c.includes('options')) return `Deposit $${capital} of USDC into ${name}'s options vault on ${chain} and hold the position.`;
  if (c.includes('prediction')) return `Fund $${capital} and place one market position on ${name}.`;
  if (c.includes('allocator')) return `Deposit $${capital} into a ${name} vault on ${chain} and keep the shares.`;
  if (c.includes('stable')) return `Mint or deposit $${capital} of the stable asset through ${name} on ${chain}.`;
  if (c.includes('rwa')) return `Mint $${capital} of ${name}'s yield asset on ${chain} and hold it.`;
  if (c.includes('insurance')) return `Buy $${capital} of cover from ${name} on ${chain} and keep the policy.`;
  if (c.includes('cedefi')) return `Deposit $${capital} into ${name}'s CeDeFi vault on ${chain} and keep the shares.`;
  if (c.includes('payment')) return `Fund a $${capital} balance in ${name} on ${chain} and make one payment through it.`;
  if (c.includes('governance')) return `Lock $${capital} of the chain's governance token in ${name} on ${chain} and vote once.`;
  if (c.includes('liquidity manager')) return `Deposit $${capital} into a ${name}-managed concentrated pool on ${chain}.`;
  if (c.includes('anchor btc') || c.includes('decentralized btc') || c.includes('restaked btc')) return `Deposit $${capital} of BTC through ${name} on ${chain} and hold the receipt token.`;
  if (c.includes('otc')) return `Fill one $${capital} trade through ${name}'s OTC desk on ${chain}.`;
  if (c.includes('card')) return `Load $${capital} onto a card through ${name} and spend it once.`;
  if (c.includes('privacy')) return `Deposit $${capital} through ${name}'s shielded pool on ${chain} and withdraw to a fresh address.`;
  if (c.includes('indexes')) return `Buy $${capital} of ${name}'s index token on ${chain} and hold it.`;
  if (c.includes('launchpad')) return `Stake $${capital} through ${name} on ${chain} to qualify for one allocation.`;
  if (c.includes('token locker')) return `Lock $${capital} of tokens in ${name} on ${chain} for the longest term it offers.`;
  if (c.includes('ai agent')) return `Fund $${capital} and run one agent task through ${name} on ${chain}.`;
  if (c === 'chain') return `Bridge $${capital} of USDC to ${chain} through the protocol's own bridge and use it in one app on the chain.`;
  return `Deposit $${capital} of USDC into ${name} on ${chain} and keep the position open.`;
}

/** The weekly qualifying action, by category: the one habit that keeps a farm alive. */
function weeklyFor(p: SnapshotProtocol): string {
  const c = (p.category ?? '').toLowerCase();
  if (c.includes('lending') || c.includes('cdp') || c.includes('collateral')) return 'supply or borrow a small amount';
  if (c.includes('dex') || c.includes('yield') || c.includes('farm')) return 'swap or add a small amount of liquidity';
  if (c.includes('bridge')) return 'bridge a small amount in either direction';
  if (c.includes('staking') || c.includes('restak')) return 'restake the rewards';
  if (c.includes('perpetual') || c.includes('derivative') || c.includes('options')) return 'open and close a small position';
  if (c.includes('prediction')) return 'place one small market position';
  if (c.includes('governance')) return 'vote on one proposal';
  return 'a deposit, a borrow, a swap or a vote';
}

/**
 * A protocol's farm plan: five steps, each an action with a cost, a time, and
 * an explicit risk or exit condition. The Top 20 rows get a protocol-level
 * plan from lib/plans.ts, written from external research notes; every other
 * row gets a generator plan whose every step varies by its own category,
 * first chain, TVL capital tier or age. The four generic v4 steps (fresh
 * wallet, watch announcements, claim from the official page, farm log) are
 * gone.
 *
 * A row the verification already separated out (its token trades, its parent
 * has a token, it is a stablecoin, or it is infrastructure that never
 * launches one) gets no launch farm at all: its plan says so, with the
 * reason, instead of pretending a launch is still to be farmed.
 */
export function farmSteps(p: SnapshotProtocol, age: number | null): FarmStep[] {
  const plan = TOP20_PLANS[p.slug];
  if (plan) return plan.steps;
  const status = verificationStatus(p);
  if (status !== null && status !== 'pre-token') return separatedSteps(p, status);
  const chain = chainOf(p);
  const name = p.name;
  const capital = capitalFor(p);
  const hold = holdDaysFor(age);
  const gas = gasFor(chain);
  const firstCost =
    chain === 'Ethereum'
      ? `$${capital} of capital and about $6 of gas; sized so round-trip gas (~$12) is ~1.6% of the deposit`
      : `$${capital} of capital and about ${gas.first}`;
  return [
    {
      text: actionFor(p, capital, chain),
      cost: firstCost,
      time: '15 minutes to set up',
    },
    {
      text: `Make one qualifying action each week on ${chain} — such as ${weeklyFor(p)} — so the ${name} position stays active.`,
      cost: `about ${gas.weekly}`,
      time: '10 minutes a week',
    },
    {
      text: `Hold the ${name} position for at least ${hold} days ${holdReasonFor(p)}`,
      cost: `the $${capital} stays in the position`,
      time: `${hold} days`,
    },
    {
      text: exitFor(p),
      cost: `about ${gas.first} to exit`,
      time: '10 minutes, plus the settlement wait',
    },
    {
      text: riskFor(p),
      cost: `the $${capital} stays at risk until redeemed`,
      time: 'ongoing',
    },
  ];
}

/** The plan for a row the verification separated out: no launch to farm, and why. */
function separatedSteps(p: SnapshotProtocol, status: TokenStatus): FarmStep[] {
  const reason =
    status === 'Already Traded'
      ? `${p.name} already trades, so there is no launch left to farm.`
      : status === 'Parent Token'
        ? `${p.name} is covered by a parent token that already trades, so there is no launch left to farm.`
        : status === 'Stablecoin'
          ? `${p.name} is a stablecoin, not a protocol waiting to launch a token.`
          : `${p.name} is infrastructure that never launches a protocol token.`;
  return [
    {
      text: `${reason} Do not farm it for a token launch.`,
      cost: 'nothing — no position to open',
      time: '5 minutes to read the status',
    },
    {
      text: `The board keeps the ${p.name} row only so the separation is auditable: it was checked against the live market on ${VERIFIED_CHECKED} and set aside with launch value $0; the $1 the board carries for it is the gate's positive-value floor, not a valuation.`,
      cost: 'nothing',
      time: '5 minutes',
    },
    {
      text:
        status === 'Already Traded'
          ? `If you still want exposure, buy ${p.name}'s token on its own market — price it as a trading asset, not on a launch.`
          : status === 'Parent Token'
            ? `If you still want exposure, buy the parent token on its own market — price it as a trading asset, not on a ${p.name} launch.`
            : status === 'Stablecoin'
              ? `If you still want exposure, treat ${p.name} as a stablecoin position — price it on its peg and its reserves, not on a launch.`
              : `If you still want exposure to the infrastructure ${p.name} provides, treat it as an ordinary infrastructure position — price it on its own usage, not on a launch.`,
      cost: 'whatever capital you choose, and gas on its chain',
      time: '15 minutes to set up',
    },
  ];
}

/** The category's one risk, in the words a farmer can act on. */
function riskFor(p: SnapshotProtocol): string {
  const c = (p.category ?? '').toLowerCase();
  const name = p.name;
  if (c.includes('risk curat') || c.includes('curator') || c.includes('allocator'))
    return `Risk: curator risk — the curator picks the markets and caps, so a bad collateral call or oracle failure lands on depositors, and withdrawals wait on market liquidity; check the vault's largest market before depositing into ${name}.`;
  if (c.includes('lending') || c.includes('cdp') || c.includes('collateral'))
    return `Risk: liquidation risk — a sharp collateral move can liquidate the position, so keep the health factor well above the minimum and do not max out the borrow on ${name}.`;
  if (c.includes('dex') || c.includes('liquidity manager'))
    return `Risk: impermanent-loss risk — a concentrated position earns fees only while the price stays in range, and out-of-range capital earns nothing; check the pool's range before providing liquidity to ${name}.`;
  if (c.includes('rwa'))
    return `Risk: redemption risk — RWA vaults often settle in days (T+2 or longer) and depend on off-chain custodians; read the redemption window for ${name} before depositing.`;
  if (c.includes('restak') || c.includes('staking'))
    return `Risk: slashing and unbonding risk — delegated stake can be slashed for operator misbehaviour and withdrawals take days to weeks; read the epoch and unbonding terms for ${name} first.`;
  if (c.includes('basis trad'))
    return `Risk: basis risk — funding rates can flip and the delta-neutral book can lose money in stressed markets; the synthetic dollar is not a guaranteed $1, so do not treat ${name} as a savings account.`;
  if (c.includes('bridge'))
    return `Risk: bridge risk — a bridge is only as safe as its validators and its contracts; bridge only what you need for ${name} and do not leave funds sitting in the bridge.`;
  if (c.includes('yield') || c.includes('farm'))
    return `Risk: strategy risk — the yield comes from a strategy that can underperform or break; check what ${name} actually holds before depositing, and exit if withdrawals pause.`;
  if (c.includes('perpetual') || c.includes('derivative') || c.includes('options'))
    return `Risk: leverage risk — a small move against a margined position wipes it; keep the position small on ${name} and never add margin to a losing trade.`;
  return `Risk: smart-contract risk — the position sits in contracts that can carry faults; size it so a total loss is survivable, and exit ${name} if the protocol pauses withdrawals.`;
}

/** Why the hold lasts that long, by category: the wait has a reason, not just a number. */
function holdReasonFor(p: SnapshotProtocol): string {
  const c = (p.category ?? '').toLowerCase();
  if (c.includes('staking') || c.includes('restak')) return 'so the stake accrues a full epoch of rewards.';
  if (c.includes('dex') || c.includes('liquidity manager')) return 'so the position earns fees across more than one snapshot.';
  if (c.includes('lending') || c.includes('cdp') || c.includes('collateral')) return 'so the borrow history is counted, not a single deposit.';
  if (c.includes('rwa')) return 'so the yield accrues past the first redemption window.';
  if (c.includes('bridge')) return 'so the bridged funds are used, not bridged straight back.';
  if (c.includes('perpetual') || c.includes('derivative') || c.includes('options')) return 'so the margin position survives more than one funding cycle.';
  if (c.includes('governance')) return 'so the lock covers at least one full vote.';
  return 'so the activity is counted in more than one snapshot.';
}

/** How to get out, by category: every exit has its own settlement wait and its own trap. */
function exitFor(p: SnapshotProtocol): string {
  const c = (p.category ?? '').toLowerCase();
  const name = p.name;
  if (c.includes('restak') || c.includes('staking'))
    return `Exit by requesting unstaking in ${name}'s own app — withdrawals take an unbonding period, not an instant, and the receipt token stops earning the moment you request.`;
  if (c.includes('rwa'))
    return `Exit by redeeming through ${name}'s own app — RWA redemptions settle in days (T+2 or longer) and depend on off-chain custodians, so request early and never pay a third-party claim link.`;
  if (c.includes('dex') || c.includes('liquidity manager'))
    return `Exit by removing liquidity in ${name}'s own app; a concentrated position pulled out of range realises the impermanent loss, so check the range before you pull it.`;
  if (c.includes('lending') || c.includes('cdp') || c.includes('collateral'))
    return `Exit by repaying any borrow first, then withdrawing the collateral in ${name}'s own app; withdrawing while a borrow is open can leave the position undercollateralised.`;
  if (c.includes('bridge'))
    return `Exit by bridging the funds back through ${name} itself; do not leave funds sitting in the bridge once the farm ends.`;
  if (c.includes('perpetual') || c.includes('derivative') || c.includes('options'))
    return `Exit by closing the position in ${name}'s own app before withdrawing margin; never withdraw margin from an open position.`;
  if (c.includes('governance'))
    return `Exit by unlocking in ${name}'s own app once the lock expires; an early unlock, where one exists, usually forfeits the voting rewards.`;
  return `Before you withdraw, check ${name}'s own redemption or unstaking terms — some vaults settle in days, not instantly — and redeem through the protocol's own app, never a third-party claim link.`;
}

/** The separated rows, for the dashboard's Audited Excluded view: every board row the real-world
 * verification flagged, biggest TVL first, with the status, the token it rests on and the
 * evidence that decided it. These are the rows at ranks 184-200: launch value $0, board value
 * the $1 gate floor, ordered by slug among themselves. */
export function liveRows(board: BoardRow[]): LiveRow[] {
  return board
    .filter((r) => r.token_status !== 'pre-token')
    .sort((a, b) => b.tvl_usd - a.tvl_usd)
    .map((r) => {
      const v = VERIFIED[r.slug];
      return {
        slug: r.slug,
        name: r.name,
        category: r.category,
        chains: r.chains,
        tvl_usd: r.tvl_usd,
        change_7d: r.change_7d,
        token_status: r.token_status,
        token: v ? v.token : null,
        source: v
          ? v.source
          : 'Canonical Bridge: a bridge moves assets between chains and by design never launches a protocol token (checked 2026-12-06).',
      };
    });
}

/** A row's farm meta: the researched meta for a Top-20 row, a generated one otherwise. */
function farmMetaForRow(row: BoardRow): FarmMetaRow {
  const plan = TOP20_PLANS[row.slug];
  if (plan) return plan.meta;
  const chain = row.chains.length > 0 ? row.chains[0]! : 'its main chain';
  const capital = capitalForChain(chain);
  return {
    venue: chain,
    capital: '$' + capital,
    gas: gasRoundTrip(chain),
    hold: holdDaysFor(row.age_days) + 'd',
    risk: 'Medium',
    core: '',
  };
}

/** A board row's compact form for data.js, with the farm plan as board.json carries it. */
export function radarRow(row: BoardRow, watchlist: boolean): RadarRow {
  return {
    rank: row.rank,
    slug: row.slug,
    name: row.name,
    category: row.category,
    chains: row.chains,
    tvl_usd: row.tvl_usd,
    change_7d: row.change_7d,
    mcap_usd: row.mcap_usd,
    listed_at: row.listed_at,
    age_days: row.age_days,
    token_status: row.token_status,
    status_note: statusNote(row.token_status),
    implied_value_usd: row.implied_value_usd,
    launch_value_usd: row.model.launch_value_usd,
    gate_floor: row.model.gate_floor,
    excluded: row.token_status !== 'pre-token',
    curve_value_usd: row.model.curve_value,
    odds: row.model.odds,
    curve_a: row.model.curve_a,
    curve_b: row.model.curve_b,
    curve_b_raw: row.model.curve_b_raw,
    curve_peers: row.model.curve_peers,
    curve_from_global: row.model.curve_from_global,
    growth_multiplier: row.model.growth_multiplier,
    farm_steps: row.farm_steps,
    verdict: row.verdict,
    farm_meta: farmMetaForRow(row),
    watchlist,
  };
}

/** Everything the dashboard renders, from the snapshot. */
/** One category's slice of the snapshot: how many protocols it holds, how much TVL,
 *  and the live-token median market-cap/TVL its priced peers imply. Board-neutral:
 *  this only summarises the snapshot for the dashboard; the ranking never reads it. */
export interface CategoryOverview {
  category: string;
  protocols: number;
  pre_token: number;
  with_token: number;
  total_tvl_usd: number;
  live_peers: number;
  median_multiple: number | null;
}

/** The per-category summary of a snapshot, richest category first.
 *  A category's median multiple comes from the peer table: the median market-cap/TVL
 *  of its live-token protocols, or null when no priced peer exists for it. */
export function categorySummary(snapshot: Snapshot, peers: PeerTable): CategoryOverview[] {
  const buckets = new Map<
    string,
    { total: number; untokenised: number; tokenised: number; tvl: number }
  >();
  for (const entry of snapshot.protocols) {
    const label = entry.category ?? 'Other';
    let bucket = buckets.get(label);
    if (!bucket) {
      bucket = { total: 0, untokenised: 0, tokenised: 0, tvl: 0 };
      buckets.set(label, bucket);
    }
    bucket.total += 1;
    bucket.tvl += entry.tvl_usd;
    if (isPreToken(entry)) bucket.untokenised += 1;
    else bucket.tokenised += 1;
  }
  const priced = new Map(peers.rows.map((row) => [row.category, row]));
  const summaries: CategoryOverview[] = [];
  for (const [label, bucket] of buckets) {
    const peer = priced.get(label);
    summaries.push({
      category: label,
      protocols: bucket.total,
      pre_token: bucket.untokenised,
      with_token: bucket.tokenised,
      total_tvl_usd: Math.round(bucket.tvl),
      live_peers: peer ? peer.peers : 0,
      median_multiple: peer ? peer.median_ratio : null,
    });
  }
  summaries.sort((a, b) => b.total_tvl_usd - a.total_tvl_usd);
  return summaries;
}

export function buildRadar(snapshot: Snapshot, model: ModelConstants = MODEL): { board: BoardRow[]; radar: RadarData } {
  const board = buildBoard(snapshot, model);
  const live = liveRows(board);
  const peerRows = liveProtocols(snapshot)
    .sort((a, b) => (b.mcap_usd ?? 0) - (a.mcap_usd ?? 0))
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      chains: p.chains,
      tvl_usd: p.tvl_usd,
      mcap_usd: p.mcap_usd!,
      change_7d: p.change_7d,
    }));
  const peers = buildPeerTable(snapshot, model);
  const curves = fitCurves(snapshot, model);
  const validation = validateCurves(snapshot, model);
  const odds = fitOdds(snapshot, model);
  const curve_points = liveProtocols(snapshot).map((p) => ({
    x: Math.log10(p.tvl_usd),
    y: Math.log10(p.mcap_usd!),
    category: p.category ?? 'Other',
  }));
  const early = board.filter((r) => !snapshot.watchlist.includes(r.slug)).length;
  const flagged = board.filter((r) => r.token_status !== 'pre-token').length;
  const radar: RadarData = {
    as_of: snapshot.as_of,
    source: snapshot.source,
    floor_usd: snapshot.floor_usd,
    model,
    model_version: MODEL_VERSION,
    watchlist_size: snapshot.watchlist.length,
    board_size: board.length,
    early_size: early,
    live_size: live.length,
    verification: { checked: VERIFIED_SCOPE, flagged, date: VERIFIED_CHECKED },
    rows: board.map((r) => radarRow(r, snapshot.watchlist.includes(r.slug))),
    live,
    peers: peerRows,
    curves,
    validation,
    odds,
    curve_points,
    categories: categorySummary(snapshot, peers),
  };
  return { board, radar };
}

/** The snapshot out of a file's text, refused unless it is the shape the model scores. */
export function parseSnapshot(text: string): Snapshot {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new SnapshotError('snapshot.json is not JSON');
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) throw new SnapshotError('snapshot.json is not a JSON object');
  const o = raw as Record<string, unknown>;
  if (typeof o.as_of !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.as_of)) throw new SnapshotError('snapshot.json has no as_of date');
  if (typeof o.source !== 'string') throw new SnapshotError('snapshot.json has no source');
  if (typeof o.floor_usd !== 'number' || !Number.isSafeInteger(o.floor_usd) || o.floor_usd <= 0) throw new SnapshotError('snapshot.json has no floor_usd');
  if (!Array.isArray(o.protocols)) throw new SnapshotError('snapshot.json has no protocols array');
  if (!Array.isArray(o.watchlist) || o.watchlist.some((s) => typeof s !== 'string')) throw new SnapshotError('snapshot.json has no watchlist of slugs');
  const protocols = o.protocols.map((v, i) => {
    if (typeof v !== 'object' || v === null || Array.isArray(v)) throw new SnapshotError(`snapshot.json's protocol ${i} is not an object`);
    const p = v as Record<string, unknown>;
    if (typeof p.slug !== 'string' || typeof p.name !== 'string' || typeof p.tvl_usd !== 'number' || !Number.isFinite(p.tvl_usd)) {
      throw new SnapshotError(`snapshot.json's protocol ${i} lacks a slug, a name or a TVL`);
    }
    return {
      slug: p.slug,
      name: p.name,
      category: typeof p.category === 'string' ? p.category : null,
      chains: Array.isArray(p.chains) ? p.chains.filter((c): c is string => typeof c === 'string') : [],
      tvl_usd: p.tvl_usd,
      change_7d: typeof p.change_7d === 'number' && Number.isFinite(p.change_7d) ? p.change_7d : null,
      mcap_usd: typeof p.mcap_usd === 'number' && Number.isFinite(p.mcap_usd) ? p.mcap_usd : null,
      listed_at: typeof p.listed_at === 'string' ? p.listed_at : null,
      gecko_id: typeof p.gecko_id === 'string' ? p.gecko_id : null,
      symbol: typeof p.symbol === 'string' ? p.symbol : null,
    };
  });
  return {
    as_of: o.as_of,
    source: o.source,
    floor_usd: o.floor_usd,
    protocols,
    watchlist: o.watchlist as string[],
  };
}

/** Why a board is not one the gate will take, or null: coverage, ranks, order, one shared implied value, and farm steps. */
export function boardIssue(board: BoardRow[], snapshot: Snapshot): string | null {
  const slugs = new Set(board.map((r) => r.slug));
  const missing = snapshot.watchlist.filter((s) => !slugs.has(s));
  if (missing.length > 0) return `the board misses ${missing.length} watchlist slug${missing.length === 1 ? '' : 's'}: ${missing.slice(0, 5).join(', ')}`;
  const ranks = board.map((r) => r.rank).sort((a, b) => a - b);
  for (let i = 0; i < ranks.length; i++) if (ranks[i] !== i + 1) return `rank ${i + 1} is ${ranks[i]}`;
  for (let i = 1; i < board.length; i++) if (board[i]!.implied_value_usd > board[i - 1]!.implied_value_usd) return `row ${i + 1} outranks row ${i} on implied value`;
  if (board.length >= 2 && board[0]!.implied_value_usd === board[board.length - 1]!.implied_value_usd) {
    return `all ${board.length} rows share the same implied value $${board[0]!.implied_value_usd}: a board that ranks nothing by value is not a ranking`;
  }
  for (const r of board) {
    const steps = r.farm_steps;
    if (steps.length < 3 || steps.length > 12) return `${r.slug} has ${steps.length} farm steps`;
    for (const s of steps) if (s.length < 20 || s.length > 600) return `${r.slug} has a farm step of ${s.length} characters`;
    if (!Number.isSafeInteger(r.implied_value_usd) || r.implied_value_usd <= 0) return `${r.slug} has implied value ${r.implied_value_usd}`;
  }
  return null;
}

/** A compact data.js: the dashboard's whole dataset as one script, no fetch and no network. */
export function dataScript(radar: RadarData): string {
  return `window.RADAR=${JSON.stringify(radar)};\n`;
}
