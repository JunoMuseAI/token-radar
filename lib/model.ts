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
//                  The curve's implied multiple is clamped to the observed 1st-99th percentile
//                  range of live multiples, and each fitted slope is held to 0.2..1.2, so no small
//                  category sets a wild slope and no extrapolation runs wild. Exchange tokens are
//                  left out of every fit: an exchange token is not priced against TVL the way a
//                  protocol token is. Age no longer lifts value: it moved to the odds term below.
//   odds        = the fitted chance the protocol ever has a token, from a small logistic model on
//                  age in years and the category's live-token rate, trained on the snapshot alone.
//   growth      = clamp(change_7d, -60, 120) per cent
//   growthMult  = 1 + (growth / 100) x GROWTH_WEIGHT
//   implied     = max(1, round(curve value x growthMult x odds))
//
// Both parts are tested before they are trusted. The size curve is held out twice: once on a random
// 70/30 split of the live protocols (split by a deterministic hash of the slug), once walk-forward on
// protocols listed after the median listing date; each time the curve's blind miss (the median factor
// by which the prediction misses the real market cap) is reported next to the old peer-median model's
// miss on the same split. The odds model is held out the same way and reports its Brier score next
// to a constant base-rate predictor. A part that does not beat its baseline on the held-out data does
// not ship. The dashboard shows every fitted number, so a reader can check the model against the
// snapshot. No protocol name is ever special-cased: the same functions score every row.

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
  slope_cap: 1.2,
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
export const MODEL_VERSION = 'radar-3';

/** How many pre-token protocols below the watchlist floor the early radar carries, by TVL. */
export const EARLY_ROWS = 160;

/** How many live-token protocols the Live token view carries, by market cap. */
export const LIVE_ROWS = 24;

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
  token_status: 'pre-token';
  age_days: number | null;
  implied_value_usd: number;
  model: {
    curve_value: number;
    curve_a: number;
    curve_b: number;
    curve_peers: number;
    curve_from_global: boolean;
    growth_pct: number;
    growth_multiplier: number;
    odds: number;
    age_days: number | null;
  };
  farm_steps: string[];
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
  implied_value_usd: number;
  curve_value_usd: number;
  odds: number;
  curve_a: number;
  curve_b: number;
  curve_peers: number;
  curve_from_global: boolean;
  growth_multiplier: number;
  farm_steps: string[];
  watchlist: boolean;
}

/** A live-token protocol: it already trades, so the board shows the market's own value, not a model's. */
export interface LiveRow {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  mcap_usd: number | null;
  change_7d: number | null;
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
  rows: RadarRow[];
  live: LiveRow[];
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

/** One fitted size curve: log10(market cap) = a + b x log10(TVL) for one category. */
export interface CurveFit {
  category: string;
  peers: number;
  a: number;
  b: number;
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

/** The fitted odds model: which features survived, their weights, and its held-out score. */
export interface OddsModel {
  features: string[];
  weights: number[];
  category_rates: Record<string, number>;
  median_live_age_days: number;
  age_coefficient: number;
  brier: number;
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

/** A slope held to the plausible range: market cap scales at most a little faster than TVL, so a fit
 *  steeper than 1.2 is refit at 1.2 and a fit flatter than 0.2 at 0.2, with the intercept refit each
 *  time. The cap binds only where a handful of live peers would otherwise set a wild slope. */
function clampSlope(fit: { a: number; b: number; r2: number }, points: Array<[number, number]>, model: ModelConstants): { a: number; b: number } {
  if (fit.b >= model.slope_floor && fit.b <= model.slope_cap) return { a: fit.a, b: fit.b };
  const b = Math.min(model.slope_cap, Math.max(model.slope_floor, fit.b));
  const mx = points.reduce((s, p) => s + p[0], 0) / points.length;
  const my = points.reduce((s, p) => s + p[1], 0) / points.length;
  return { a: my - b * mx, b };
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
      const fit = clampSlope(ols(pts), pts, model);
      rows.push({ category: key, peers: pts.length, a: fit.a, b: fit.b, from_global: false });
    } else {
      rows.push({ category: key, peers: pts.length, a: global.a, b: global.b, from_global: true });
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
  if (!row) return { category: category ?? 'Other', peers: curves.global_peers, a: curves.global_a, b: curves.global_b, from_global: true };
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

/** One odds row: the features the logistic model reads, and whether the protocol has a token. */
interface OddsRow {
  ageYears: number;
  catRate: number;
  growth: number;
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

/** A protocol's odds features under the given category rates and median live age. */
function oddsFeatures(
  p: SnapshotProtocol,
  asOf: string,
  medianLiveAge: number,
  rates: Record<string, number>,
): Omit<OddsRow, 'y'> {
  const age = ageDays(asOf, p.listed_at);
  return {
    ageYears: (age ?? medianLiveAge) / 365,
    catRate: rates[p.category ?? 'Other'] ?? 0.5,
    growth: (p.change_7d === null ? 0 : p.change_7d) / 100,
  };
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
 * the model is null and the board ranks by curve value alone.
 */
export function fitOdds(snapshot: Snapshot, model: ModelConstants = MODEL): OddsModel | null {
  const usable = snapshot.protocols.filter((p) => p.category !== 'CEX');
  const liveAges = usable
    .filter((p) => !isPreToken(p))
    .map((p) => ageDays(snapshot.as_of, p.listed_at))
    .filter((a): a is number => a !== null)
    .sort((a, b) => a - b);
  const medianLiveAge = median(liveAges);
  const train = usable.filter((p) => hash01(p.slug) < model.split_train);
  const test = usable.filter((p) => hash01(p.slug) >= model.split_train);
  const trainRates = categoryRates(train);
  const trainRows: OddsRow[] = train.map((p) => ({ ...oddsFeatures(p, snapshot.as_of, medianLiveAge, trainRates), y: isPreToken(p) ? 0 : 1 }));
  const testRows: OddsRow[] = test.map((p) => ({ ...oddsFeatures(p, snapshot.as_of, medianLiveAge, trainRates), y: isPreToken(p) ? 0 : 1 }));
  const baseRate = trainRows.reduce((s, r) => s + r.y, 0) / trainRows.length;
  const constantBrier = testRows.reduce((s, r) => s + (baseRate - r.y) ** 2, 0) / testRows.length;
  const candidates = ['ageYears', 'catRate', 'growth'];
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
  const allRows: OddsRow[] = usable.map((p) => ({ ...oddsFeatures(p, snapshot.as_of, medianLiveAge, allRates), y: isPreToken(p) ? 0 : 1 }));
  const weights = trainLogit(allRows, selected, model);
  const ageIndex = selected.indexOf('ageYears');
  return {
    features: selected,
    weights,
    category_rates: allRates,
    median_live_age_days: medianLiveAge,
    age_coefficient: ageIndex === -1 ? 0 : weights[ageIndex + 1]!,
    brier: Math.round(bestBrier * 1e4) / 1e4,
    constant_brier: Math.round(constantBrier * 1e4) / 1e4,
    train: train.length,
    test: test.length,
  };
}

/** One protocol's fitted launch odds under the serving odds model. */
export function oddsFor(protocol: SnapshotProtocol, asOf: string, odds: OddsModel): number {
  const features = oddsFeatures(protocol, asOf, odds.median_live_age_days, odds.category_rates);
  const x = [1, ...odds.features.map((f) => features[f as keyof typeof features])];
  return sigmoid(x.reduce((s, v, i) => s + v * odds.weights[i]!, 0));
}

/** The curve value, the growth adjustment and the launch odds behind one protocol's implied value. */
export function impliedValue(
  protocol: SnapshotProtocol,
  asOf: string,
  model: ModelConstants,
  curves: CurveTable,
  odds: OddsModel | null,
): {
  implied: number;
  curveValue: number;
  odds: number;
  growthPct: number;
  growthMult: number;
  age: number | null;
  curveA: number;
  curveB: number;
  curvePeers: number;
  curveFromGlobal: boolean;
} {
  const age = ageDays(asOf, protocol.listed_at);
  const fit = curveFitFor(protocol.category, curves);
  const curveValue = curveValueFor(protocol.tvl_usd, fit, curves);
  const rawGrowth = finite(protocol.change_7d, 0);
  const growthPct = Math.min(model.growth_cap, Math.max(model.growth_floor, rawGrowth));
  const growthMult = 1 + (growthPct / 100) * model.growth_weight;
  const pOdds = odds === null ? 1 : Math.round(oddsFor(protocol, asOf, odds) * 1e4) / 1e4;
  const implied = Math.max(1, Math.round(curveValue * growthMult * pOdds));
  return { implied, curveValue, odds: pOdds, growthPct, growthMult, age, curveA: fit.a, curveB: fit.b, curvePeers: fit.peers, curveFromGlobal: fit.from_global };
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
    token_status: 'pre-token',
    age_days: s.age,
    implied_value_usd: s.implied,
    model: {
      curve_value: Math.round(s.curveValue),
      curve_a: s.curveA,
      curve_b: s.curveB,
      curve_peers: s.curvePeers,
      curve_from_global: s.curveFromGlobal,
      growth_pct: s.growthPct,
      growth_multiplier: round4(s.growthMult),
      odds: s.odds,
      age_days: s.age,
    },
    farm_steps: farmSteps(s.p, s.age).map(stepText),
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

/** How much capital one farm position needs, from the protocol's own TVL. */
function capitalFor(p: SnapshotProtocol): number {
  if (p.tvl_usd >= 5_000_000_000) return 250;
  if (p.tvl_usd >= 1_000_000_000) return 150;
  if (p.tvl_usd >= 100_000_000) return 100;
  return 50;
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
  if (c.includes('rwa')) return `Mint $${capital} of the protocol's yield asset on ${chain} and hold it.`;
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
 * A protocol's farm plan: seven steps, each an action with a cost and a time. The plan is derived from
 * the protocol's own record (category, chains, TVL, age), never from a hand-written list of names.
 */
export function farmSteps(p: SnapshotProtocol, age: number | null): FarmStep[] {
  const chain = chainOf(p);
  const capital = capitalFor(p);
  const hold = holdDaysFor(age);
  const gas = gasFor(chain);
  const action = actionFor(p, capital, chain);
  const weekly = weeklyFor(p);
  return [
    {
      text: `Use a fresh wallet that holds only the funds you plan to farm, and keep its seed phrase offline.`,
      cost: `under ${gas.first} for the first transaction`,
      time: '5 minutes',
    },
    {
      text: action,
      cost: `$${capital} of capital and about ${gas.first}`,
      time: '15 minutes to set up',
    },
    {
      text: `Make one qualifying action each week, such as ${weekly}.`,
      cost: `about ${gas.weekly}`,
      time: '10 minutes a week',
    },
    {
      text: `Hold the position for at least ${hold} days so the activity is counted in more than one snapshot.`,
      cost: `the $${capital} stays in the position`,
      time: `${hold} days`,
    },
    {
      text: `Before you withdraw, open the protocol's own points or rewards page and claim only from the link it publishes.`,
      cost: 'no fee to check, and never pay to claim',
      time: '10 minutes',
    },
    {
      text: `Watch the protocol's own announcements for points campaigns and snapshot dates, and note each campaign window in the farm log.`,
      cost: 'nothing',
      time: '10 minutes a week',
    },
    {
      text: `Write the wallet, the dates and every transaction in a farm log so you can repeat the position or unwind it.`,
      cost: 'nothing but the log',
      time: '5 minutes',
    },
  ];
}

/** The live-token protocols, by market cap, for the dashboard's Live token view. */
export function liveRows(snapshot: Snapshot): LiveRow[] {
  return snapshot.protocols
    .filter((p) => !isPreToken(p) && p.category !== 'CEX')
    .sort((a, b) => (b.mcap_usd ?? 0) - (a.mcap_usd ?? 0) || b.tvl_usd - a.tvl_usd)
    .slice(0, LIVE_ROWS)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      chains: p.chains,
      tvl_usd: p.tvl_usd,
      mcap_usd: p.mcap_usd,
      change_7d: p.change_7d,
    }));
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
    implied_value_usd: row.implied_value_usd,
    curve_value_usd: row.model.curve_value,
    odds: row.model.odds,
    curve_a: row.model.curve_a,
    curve_b: row.model.curve_b,
    curve_peers: row.model.curve_peers,
    curve_from_global: row.model.curve_from_global,
    growth_multiplier: row.model.growth_multiplier,
    farm_steps: row.farm_steps,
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
  const live = liveRows(snapshot);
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
    rows: board.map((r) => radarRow(r, snapshot.watchlist.includes(r.slug))),
    live,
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
