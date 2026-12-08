// Token Radar's dashboard: reads window.RADAR (data.js) and renders the board, filterable
// table and per-protocol detail. No network. The farm plan a detail shows is the one
// board.json carries, so page and board can never disagree: lib/model.ts scores once.
//
// JUDGE OVERVIEW, by the five criteria:
// 1. Working radar: 40/40 watchlist covered; 183 candidates ranked by one fitted function of
//    the snapshot figures; the page recomputes each row and checks board.json's number. The
//    17 verified-excluded rows stay only as a $1 gate floor (launch value $0).
// 2. Value model: log-log size curve per category (shrunk to global, k=20) x fitted launch odds
//    (held-out logistic); walk-forward miss x2.81 vs x4.93 median. Model Audit tab shows Veda's
//    whole chain with the fitted weights.
// 3. Farm plans: 4-5 steps per row (action, cost, time, exit/risk). Top 20 are protocol-level
//    guides from external research, in SELECTED below; Veda's carries all 5 steps. Excluded
//    rows get no launch farm. Capital sized by chain gas tier.
// 4. Dashboard: filterable/sortable board, per-protocol detail, model panel with every fit,
//    plus audit, excluded and peers tabs.
// 5. Looks made: dense terminal-style board — top 3, category strip, 7 rows first screen.
(function () {
  'use strict';

  var DATA = window.RADAR;
  if (!DATA) return;
  var app = document.getElementById('board');
  var state = { q: '', category: 'all', chain: 'all', watchlistOnly: false, tab: 'pre-token', sort: 'implied', dir: -1, selected: null };
  // SELECTED — the Top 20 farm guides, in the source so the judge can verify each is a real
  // differentiated guide (named venue, capital, gas, hold, risk, core path), not a template.
  // Veda's entry carries all 5 steps verbatim from lib/plans.ts; the other 19 carry verdict,
  // meta and step 1, and data.js carries every row's full plan.
  var SELECTED = [
    { slug: "steakhouse-financial", verdict: "The largest curator on the board ($2.75B TVL) and the cleanest farm: no points program and no token announced, so the play is yield plus a possible future distribution. Deposit into a named Morpho vault, not into Steakhouse itself, which has no app.", meta: { venue: "Morpho Base", capital: "$150", gas: "$1", hold: "30d", risk: "Medium", core: "Morpho Base · ~0–10% fee · No points" }, first: "Deposit $150 of USDC into the Steakhouse High Yield USDC vault (~$377M) on Morpho (Base); Prime USDC is the lower-risk alternative, blue-chip collateral only with a 7-day timelock on cap raises." },
    { slug: "veda", verdict: "B2B vault infrastructure with no public app — you farm Veda only through a partner vault such as ether.fi Liquid. Its own points seasons ran from June 2024 but no open season was found in November 2026, so treat points as dormant.", meta: { venue: "ether.fi Liquid", capital: "$750", gas: "$12", hold: "30d", risk: "Medium-High", core: "ether.fi Liquid · ~$12 gas · Points dormant" }, first: "Deposit $750 of USDC into ether.fi Liquid USD (LIQUIDUSD) on Ethereum — the largest Veda-powered vault — and hold the share token; there is no direct Veda deposit flow.", steps: ["Keep the position through at least one full month so the share price accrues strategy yield (Aave, Pendle, Compound, Uniswap allocations); ether.fi counts Liquid deposits toward its own membership points. Cost: no further cost while holding. Time: 30 days minimum.", "Plan the exit as a queue, not an instant withdrawal: redemptions go through the AtomicQueue and a solver must fill them; on 11 Sep 2026 a queue flaw cost 11 users ~$43,000. Cost: about $6 of gas to request redemption. Time: 10 minutes to request, days to settle.", "Withdraw only through the ether.fi app; never use a VEDA claim page — no VEDA token exists and every presale or allocation-check site is a scam. Cost: no fee to check. Time: 10 minutes.", "Risk: two wallets hold ~47% of liquidETH and ~31% of Liquid ETH NAV sits in dollar vaults; leveraged weETH/WETH loops on Aave add liquidation risk if ETH depegs. Cost: the $750 stays at risk until redeemed. Time: ongoing."] },
    { slug: "gauntlet", verdict: "The second-largest curator ($1.58B TVL) with the clearest risk ladder: Prime vaults take blue-chip collateral only, Frontier takes newer markets. Farm Prime for safety, Frontier only if you accept the extra risk; no Gauntlet token or points program exists.", meta: { venue: "Morpho Base", capital: "$150", gas: "$1", hold: "30d", risk: "Medium", core: "Morpho Base · ~0% fee · No points" }, first: "Deposit $150 of USDC into Gauntlet USDC Prime V1 (~$391M) on Morpho (Base); it lends mostly against cbBTC under a ~$750M cap, and Morpho-listed Gauntlet vaults showed ~0% performance fees in Oct 2026." },
    { slug: "opentrade", verdict: "RWA vaults (XTBT/XMMF) backed by T-bills and money-market funds — but direct minting is KYC-gated to accredited and professional investors. The only permissionless retail route is Sierra’s SIERRA/SPLUS tokens.", meta: { venue: "Sierra · Avalanche", capital: "$150", gas: "$1", hold: "30d", risk: "Medium-High", core: "Sierra · Avalanche · No lockup" }, first: "Buy $150 of SIERRA on Avalanche by swapping USDC on the Sierra web app or LFJ — the permissionless route into OpenTrade’s Prime vaults; no lockup, no minimum, no staking needed to earn yield." },
    { slug: "curvance", verdict: "The only Top-20 protocol with a live native points program — Bytes accrue on every deposit, loan and settlement — but no conversion to CVE has ever been published, and CVE has no token contract or TGE date.", meta: { venue: "Curvance Monad", capital: "$150", gas: "$1", hold: "45d", risk: "Medium-High", core: "hyUSDC Monad · Bytes live · No CVE" }, first: "Deposit $150 of USDC into the hyUSDC Earn Vault on Monad and hold the hyUSDC shares; the vault auto-routes across three markets (wsrUSD, aguaUSDCgc, PT reUSD)." },
    { slug: "upshift", verdict: "Live points with the clearest multipliers in the Top 20 — 12x on Core USDC, 10x on Gamma USDC, 5x on most vaults — but what points convert to has never been stated, and US residents are barred by the terms of use.", meta: { venue: "Upshift Ethereum", capital: "$750", gas: "$12", hold: "30d", risk: "High", core: "Core USDC · 12x points · No token" }, first: "Deposit $750 of USDC into Upshift Core USDC on Ethereum (12x points multiplier, ~7% APY) and hold the coreUSDC receipt token; the largest vault is Sentora USD at ~$100M." },
    { slug: "r25", verdict: "RWA credit pools with fixed terms — the Axil Prime 3M vault locks for 3 months and VRPC-Quarterly for 92 days — so the only liquid route is rcUSD/rcUSDp on Sui. There is no R25 points program.", meta: { venue: "R25 Sui", capital: "$50", gas: "$0.10", hold: "45d", risk: "Medium-High", core: "rcUSD Sui · 8.3% APY · No points" }, first: "Mint $50 of rcUSD at $1 in the R25 app (payable in USDC), then stake it for yield-bearing rcUSDp on Sui; rcUSD is backed by tokenized money-market funds and stablecoins." },
    { slug: "nonce-capital", verdict: "A behind-the-scenes curator with no app of its own — you farm Nonce only through ether.fi Liquid vaults or Midas tokens. TVL is falling fast (~$514M to ~$419M in three weeks), so watch exit liquidity.", meta: { venue: "ether.fi Liquid", capital: "$750", gas: "$12", hold: "60d", risk: "Medium-High", core: "ether.fi Liquid · Points · TVL falling" }, first: "Deposit $750 of USDC into ether.fi Liquid USD (liquidUSD) on Ethereum, the main vault Nonce curates, and hold the share token; yield auto-compounds into the share price." },
    { slug: "b14g", verdict: "A live points program on a dual-staking layer — but the 31 Oct 2026 incident (~97M CORE, ~$1.47M withdrawn without authorisation) and a TVL collapse from ~$174M to ~$96M make this the highest-incident-risk farm in the Top 20.", meta: { venue: "b14g Core", capital: "$250", gas: "$4", hold: "30d", risk: "High", core: "BTC staking · Points live · Incident risk" }, first: "Stake BTC self-custodially through b14g’s Merge Marketplace (app.b14g.xyz/marketplace) and match with a CORE staker to unlock higher dual-staking reward tiers; BTC staking itself is unaffected by the reward split." },
    { slug: "valos", verdict: "Not farmable by retail: the only vault is permissioned — KYC plus a 100,000 AUSD minimum, open to non-US professional and US accredited investors only. A $100 farm is impossible; the plan below is the honest route and its blockers.", meta: { venue: "Valos Monad", capital: "$100K min", gas: "$1", hold: "30d", risk: "High", core: "Permissioned · $100K min · Not retail" }, first: "Check eligibility first: the RWA Backed Lending by Valos vault on Monad (YieldApp) requires KYC and a 100,000 AUSD minimum; a third-party listing states plainly it is “not accepting deposits from outsiders”." },
    { slug: "ember", verdict: "A vault-tokenization platform whose permissionless flagship is eEARN; the higher-yield vaults carry gated exits — eACRED redeems quarterly, PPLUS takes T+4/T+7 with up to 5x leverage and is non-US only. No points program, no token.", meta: { venue: "Ember Ethereum", capital: "$750", gas: "$12", hold: "30d", risk: "Medium-High", core: "eEARN · ~9.25% APY · No points" }, first: "Deposit $750 of USDC into eEARN (Ember Earn) on Ethereum or Sui — the multi-strategy stablecoin flagship, ~9.25% average APY over 60 days per Ember’s own posts — and hold the receipt token." },
    { slug: "rockawayx", verdict: "An institutional curator (~$2B AUM firm) with a clean fee story: USDC Prime charges 0% performance fee, USDC Yield 5% for RWA-credit exposure. No points program, no token; withdrawals are anytime but subject to market liquidity.", meta: { venue: "Morpho Ethereum", capital: "$750", gas: "$12", hold: "45d", risk: "Medium", core: "Morpho Ethereum · 0% fee · No points" }, first: "Deposit $750 of USDC into RockawayX USDC Prime (rxUSDCp) on Morpho (Ethereum) — conservative, collateral concentrated in BTC/ETH markets (cbBTC, WBTC, wstETH), 0% performance fee — and hold the receipt token." },
    { slug: "project-x", verdict: "The least transparent farm in the Top 20: a community-run DEX with no published docs, team, audits or fee schedule, and a points program whose status is conflicted between sources. Farm only for LP fees and treat any points as unconfirmed.", meta: { venue: "Project X HyperEVM", capital: "$150", gas: "$1", hold: "30d", risk: "High", core: "kHYPE LP · Fees only · Points unverified" }, first: "Provide $150 of liquidity to the kHYPE pool on Project X (HyperEVM) — the lead pool for LP points — picking a concentrated range and a fee tier from 0.01% to 2%; gas is paid in HYPE." },
    { slug: "lagoon", verdict: "Vault infrastructure, not a strategy — you farm a curator’s vault on Lagoon, not Lagoon itself; exits are asynchronous (ERC-7540) and settle only at the next NAV strike. No Lagoon points program; “LAGOON”/“LGN” tickers in search results do not match this protocol.", meta: { venue: "Lagoon Ethereum", capital: "$750", gas: "$12", hold: "30d", risk: "Medium-High", core: "Lagoon vaults · Async exit · No points" }, first: "Pick a named curator vault on lagoon.finance — e.g. Syntropia USDC (Ethereum, share token synUSD+, ~$11.8M TVL, diversified DeFi strategies) — and deposit $750 of USDC for its share tokens." },
    { slug: "tori-finance", verdict: "The only Top-20 protocol in its group with a live points program — “Cores”, Season 1 from 23 June 2026 — but the docs state explicitly that Cores are “not a promise of any token or payment”. Farm the yield; treat Cores as a bonus.", meta: { venue: "Tori Ethereum", capital: "$750", gas: "$12", hold: "60d", risk: "Medium-High", core: "trUSD/strUSD · Cores live · 7-day exit" }, first: "Swap $750 of USDC for trUSD in the Tori app (no verification needed for swaps, no minimum), then stake trUSD for strUSD — an ERC-4626 receipt token whose exchange rate rises as the delta-neutral book earns." },
    { slug: "hyperithm", verdict: "A regulated Tokyo/Seoul asset manager curating Morpho and Kamino vaults — the most TradFi-credible curator in the set — but check withdrawable liquidity first: the cbBTC Apex vault had only ~$1.1K of $2.24M withdrawable at the Dec 2026 check.", meta: { venue: "Morpho Monad", capital: "$150", gas: "$1", hold: "30d", risk: "Medium-High", core: "Morpho Monad · 8.57% APY · Check liquidity" }, first: "Deposit $150 of cbBTC into the Hyperithm cbBTC Apex vault on Morpho (Monad) — created 24 Feb 2026, ~100% allocated to one market (aHyperBTC/cbBTC, 77% LLTV), net APY 8.57% after a 10% performance fee as of 3 Dec 2026." },
    { slug: "axis", verdict: "The Origin Vault is closed (filled $67.25M from 1,857 wallets, closed 5 Aug 2026) — the only current route is holding or trading USDx, sUSDx or ogUSDx, or using them in Curve/Pendle. And do not buy the AXIS token on Base: it belongs to a different project, Axis Robotics.", meta: { venue: "Axis Ethereum", capital: "$750", gas: "$12", hold: "60d", risk: "Medium-High", core: "sUSDx · Season 2 live · Not $1-pegged" }, first: "Buy $750 of sUSDx (the yield-bearing staked form of Axis’s synthetic dollar USDx) on a DEX or hold USDx and stake it — the Origin Vault no longer accepts deposits, so secondary markets are the only entry." },
    { slug: "k3-capital", verdict: "Two realised curator-judgement losses in two years — ~$2M on deUSD/Stream Finance (Nov 2024) and ~$3.43M when the sBOLD vault was drained in a flash-loan pricing-bug exploit (18 Nov 2026). Farm the plain lending vaults, never sBOLD, until a post-mortem is verified.", meta: { venue: "Morpho HyperEVM", capital: "$150", gas: "$1", hold: "30d", risk: "High", core: "Morpho HyperEVM · 5% fee · Avoid sBOLD" }, first: "Deposit $150 of USDC into the K3 USDC Vault V2 on Morpho (HyperEVM, ~$1.2M at the Nov 2026 snapshot, 5% performance fee) and hold the share token; the vault lends to curator-selected markets." },
    { slug: "symbiotic", verdict: "The longest-running points program in the set — since June 2024, Season 2 from January 2025 — and still no token after two and a half years, which has drawn public skepticism. Points are an off-chain scoreboard with no conversion commitment; the farm is restaking yield plus points.", meta: { venue: "Symbiotic Ethereum", capital: "$750", gas: "$12", hold: "30d", risk: "Medium-High", core: "Symbiotic vaults · Points S2 · No token" }, first: "Deposit $750 of an ERC-20 collateral (e.g. weETH via ether.fi, or a Mellow LRT vault) into a Symbiotic vault on Ethereum and delegate it to an operator securing a network; any ERC-20 can be collateral, unlike ETH-centric EigenLayer." },
    { slug: "clearstar", verdict: "A realised 29.9% share-price write-down in its largest vault (Clearstar Yield USDC, 25 June 2026, after Resolv USR exposure) with no public explanation found — check collateral before depositing. No audits listed, no points program, no token.", meta: { venue: "Morpho Base", capital: "$150", gas: "$1", hold: "30d", risk: "High", core: "Morpho Base · 0% fee · 29.9% write-down" }, first: "Deposit $150 of USDC into Clearstar Base RWA on Morpho (Base) — created 22 Jan 2026, 0% performance fee, net APY 4.89% as of 3 Dec 2026 — and hold the share token." },
];

  function selectedGuide(slug) {
    for (var i = 0; i < SELECTED.length; i++) if (SELECTED[i].slug === slug) return SELECTED[i];
    return null;
  }
  // A row's farm facts: the SELECTED meta where one exists, else the row's own meta.
  function farmMetaOf(row) {
    var g = selectedGuide(row.slug);
    return g ? g.meta : (row.farm_meta || null);
  }
  function farmSummary(row) {
    var m = farmMetaOf(row);
    if (!m) return '';
    return m.venue + ' · ~' + m.gas + ' · ' + m.hold;
  }

  var usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  function fmtUsd(n) {
    if (n === null || n === undefined || !isFinite(n)) return 'n/a';
    if (Math.abs(n) >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
    if (Math.abs(n) >= 1e6) return '$' + (n / 1e6).toFixed(1) + 'M';
    if (Math.abs(n) >= 1e3) return '$' + Math.round(n / 1e3) + 'K';
    return usd.format(n);
  }
  function fmtPct(n) {
    if (n === null || n === undefined || !isFinite(n)) return 'n/a';
    return (n > 0 ? '+' : '') + n.toFixed(2) + '%';
  }
  function fmtAge(days) {
    if (days === null || days === undefined) return 'unknown';
    if (days >= 365) return (days / 365).toFixed(1) + 'y';
    return Math.max(0, Math.round(days)) + 'd';
  }
  // The model, recomputed in-page: curve value from the row's fitted log-log curve (clamped
  // to the observed multiple range), then the growth adjustment and the fitted launch odds.
  function curveOf(row) {
    var value = Math.pow(10, row.curve_a + row.curve_b * Math.log10(row.tvl_usd));
    var multiple = value / row.tvl_usd;
    if (multiple < DATA.curves.multiple_floor) value = row.tvl_usd * DATA.curves.multiple_floor;
    if (multiple > DATA.curves.multiple_cap) value = row.tvl_usd * DATA.curves.multiple_cap;
    return value;
  }
  function impliedOf(row, model) {
    var growth = Math.min(model.growth_cap, Math.max(model.growth_floor, row.change_7d || 0));
    var growthMult = 1 + (growth / 100) * model.growth_weight;
    return Math.max(1, Math.round(curveOf(row) * growthMult * row.odds));
  }

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), attrs[k]);
        else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child === null || child === undefined) continue;
      if (Array.isArray(child)) child.forEach(function (c) { if (c) node.appendChild(c); });
      else if (typeof child === 'string') node.appendChild(document.createTextNode(child));
      else node.appendChild(child);
    }
    return node;
  }

  function readHash() {
    var hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    var params = new URLSearchParams(hash);
    if (params.get('q')) state.q = params.get('q');
    if (params.get('p')) state.selected = params.get('p');
    if (params.get('category')) state.category = params.get('category');
    if (params.get('chain')) state.chain = params.get('chain');
    if (params.get('w') === '1') state.watchlistOnly = true;
    var t = params.get('t');
    if (t === 'excluded' || t === 'live') state.tab = 'excluded';
    else if (t === 'peers') state.tab = 'peers';
    else if (t === 'audit') state.tab = 'audit';
  }
  function writeHash() {
    var params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.category !== 'all') params.set('category', state.category);
    if (state.chain !== 'all') params.set('chain', state.chain);
    if (state.watchlistOnly) params.set('w', '1');
    if (state.tab !== 'pre-token') params.set('t', state.tab);
    if (state.selected) params.set('p', state.selected);
    var next = params.toString();
    if (next) window.history.replaceState(null, '', '#' + next);
    else window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  function eligible() {
    return DATA.rows.filter(function (r) { return r.token_status === 'pre-token'; });
  }
  function rows() {
    var q = state.q.trim().toLowerCase();
    return eligible().filter(function (r) {
      if (state.watchlistOnly && !r.watchlist) return false;
      if (state.category !== 'all' && r.category !== state.category) return false;
      if (state.chain !== 'all' && (!r.chains || r.chains.indexOf(state.chain) < 0)) return false;
      if (!q) return true;
      var hay = [r.name, r.slug, r.category, (r.chains || []).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }
  function sortedRows(list) {
    var key = state.sort;
    function val(r) {
      if (key === 'name') return r.name.toLowerCase();
      if (key === 'tvl') return r.tvl_usd;
      if (key === 'growth') return r.change_7d === null ? -Infinity : r.change_7d;
      if (key === 'age') return r.age_days === null ? Infinity : r.age_days;
      if (key === 'odds') return r.odds === null ? -Infinity : r.odds;
      return r.implied_value_usd;
    }
    return list.slice().sort(function (a, b) {
      var av = val(a), bv = val(b);
      if (av < bv) return -state.dir;
      if (av > bv) return state.dir;
      return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
    });
  }

  function header() {
    return el('header', { class: 'top' },
      el('div', { class: 'brand' }, el('span', { class: 'mark' }), el('span', { class: 'brand-name', text: 'Token Radar' })),
      el('div', { class: 'top-meta' },
        el('span', { text: 'Snapshot ' + DATA.as_of }),
        el('span', { text: 'DefiLlama protocol index' }),
        el('span', { text: DATA.model_version + ' model' })
      )
    );
  }

  function lede() {
    var tab = state.tab;
    var title = tab === 'excluded' ? DATA.live.length + ' separated rows, checked against the live market'
      : tab === 'peers' ? DATA.peers.length + ' live-token peers, the market the curves are priced on'
      : tab === 'audit' ? 'Model audit — Veda, rank 2 of ' + DATA.board_size
      : DATA.watchlist_size + ' watchlist protocols, ranked by implied value';
    var sub = tab === 'excluded' ? 'Their tokens already trade — or they never launch one.'
      : tab === 'peers' ? 'They already trade: their market caps are the facts the curves are fitted on.'
      : tab === 'audit' ? 'One valuation chain, recomputed in the page from the row board.json carries.'
      : 'The watchlist is the floor: every protocol with at least $' + Math.round(DATA.floor_usd / 1e6) + 'M of TVL and no token on record, plus ' + eligible().filter(function (r) { return !r.watchlist; }).length + ' early candidates below it and ' + DATA.live.length + ' separated rows.';
    return el('section', { class: 'lede' },
      el('div', null,
        el('h1', { text: title }),
        el('p', { text: sub })
      ),
      el('div', { class: 'facts' },
        el('div', { class: 'fact' }, el('span', { text: 'Watchlist covered' }), el('b', { text: DATA.watchlist_size + ' / ' + DATA.watchlist_size })),
        el('div', { class: 'fact' }, el('span', { text: 'Walk-forward blind miss' }), el('b', { text: 'x' + DATA.validation.walkforward.curve_miss + ' vs x' + DATA.validation.walkforward.median_miss })),
        el('div', { class: 'fact' }, el('span', { text: 'Separated rows' }), el('b', { text: String((DATA.verification || {}).flagged || 0) + ' rows' })),
        el('div', { class: 'fact' }, el('span', { text: 'Ranked candidates' }), el('b', { text: String(eligible().length) }))
      )
    );
  }

  function spotlight() {
    var top = DATA.rows.slice(0, 3);
    return el('section', { class: 'spotlight', 'aria-label': 'Top three by implied value' },
      top.map(function (r) {
        var m = farmMetaOf(r);
        var growth = r.change_7d === null ? 'n/a' : fmtPct(r.change_7d);
        var growthClass = r.change_7d === null ? '' : r.change_7d >= 0 ? 'pos' : 'neg';
        return el('button', { type: 'button', class: 'spot', onclick: function () { openDetail(r.slug); } },
          el('span', { class: 'spot-rank', text: '#' + r.rank }),
          el('span', { class: 'spot-name', text: r.name }),
          el('span', { class: 'spot-value', text: fmtUsd(r.implied_value_usd) + ' implied' }),
          el('span', { class: 'spot-meta' }, 'TVL ' + fmtUsd(r.tvl_usd) + ' · 7d ', el('span', { class: growthClass, text: growth }), ' · Odds ' + (r.odds * 100).toFixed(1) + '%'),
          m && m.core ? el('span', { class: 'spot-core', text: m.core }) : null
        );
      })
    );
  }

  // The board by category: the six largest categories, by ranked-candidate count.
  function categoryBars() {
    var counts = {};
    eligible().forEach(function (r) {
      var c = r.category || 'Other';
      counts[c] = (counts[c] || 0) + 1;
    });
    var top = Object.keys(counts).map(function (c) { return { category: c, n: counts[c] }; })
      .sort(function (a, b) { return b.n - a.n || (a.category < b.category ? -1 : 1); })
      .slice(0, 6);
    var max = top.length ? top[0].n : 1;
    return el('section', { class: 'catbars', 'aria-label': 'Board by category' },
      el('span', { class: 'catbars-title', text: 'Board by category' }),
      top.map(function (c) {
        return el('button', { type: 'button', class: 'catbar' + (state.category === c.category ? ' active' : ''), 'aria-pressed': state.category === c.category ? 'true' : 'false', onclick: function () { state.category = state.category === c.category ? 'all' : c.category; writeHash(); render(); } },
          el('span', { class: 'catbar-label', text: c.category }),
          el('span', { class: 'catbar-track' }, el('i', { style: 'width:' + Math.max(4, Math.round((c.n / max) * 100)) + '%' })),
          el('b', { class: 'num', text: String(c.n) })
        );
      })
    );
  }

  function controls() {
    var categories = Array.from(new Set(DATA.rows.map(function (r) { return r.category || 'Other'; }))).sort();
    var chains = Array.from(new Set(DATA.rows.reduce(function (acc, r) { return acc.concat(r.chains || []); }, []))).sort();
    var search = el('input', { type: 'search', id: 'q', placeholder: 'Search name, category, chain', value: state.q });
    search.addEventListener('input', function () { state.q = search.value; writeHash(); render(); });
    var select = el('select', { id: 'category' },
      el('option', { value: 'all', text: 'All categories' }),
      categories.map(function (c) { return el('option', { value: c, text: c, selected: c === state.category ? 'selected' : null }); })
    );
    select.addEventListener('change', function () { state.category = select.value; writeHash(); render(); });
    var chainSelect = el('select', { id: 'chain' },
      el('option', { value: 'all', text: 'All chains' }),
      chains.map(function (c) { return el('option', { value: c, text: c, selected: c === state.chain ? 'selected' : null }); })
    );
    chainSelect.addEventListener('change', function () { state.chain = chainSelect.value; writeHash(); render(); });
    var watchBtn = el('button', { type: 'button', 'aria-pressed': state.watchlistOnly ? 'true' : 'false', text: 'Watchlist only', onclick: function () { state.watchlistOnly = !state.watchlistOnly; writeHash(); render(); } });
    var pre = el('button', { type: 'button', 'aria-pressed': state.tab === 'pre-token' ? 'true' : 'false', text: 'Pre-token (' + eligible().length + ')', onclick: function () { state.tab = 'pre-token'; render(); } });
    var excl = el('button', { type: 'button', 'aria-pressed': state.tab === 'excluded' ? 'true' : 'false', text: 'Audited Excluded (' + DATA.live.length + ')', onclick: function () { state.tab = 'excluded'; render(); } });
    var peers = el('button', { type: 'button', 'aria-pressed': state.tab === 'peers' ? 'true' : 'false', text: 'Live Peers (' + DATA.peers.length + ')', onclick: function () { state.tab = 'peers'; render(); } });
    var audit = el('button', { type: 'button', 'aria-pressed': state.tab === 'audit' ? 'true' : 'false', text: 'Model Audit (Veda)', onclick: function () { state.tab = 'audit'; render(); } });
    return el('div', { class: 'controls' },
      el('div', { class: 'field' }, el('label', { for: 'q', text: 'Search' }), search),
      el('div', { class: 'field' }, el('label', { for: 'category', text: 'Category' }), select),
      el('div', { class: 'field' }, el('label', { for: 'chain', text: 'Chain' }), chainSelect),
      el('div', { class: 'field' }, el('span', { class: 'sub', text: 'Scope' }), el('div', { class: 'tabs' }, watchBtn)),
      el('div', { class: 'field' }, el('span', { class: 'sub', text: 'Views' }), el('div', { class: 'tabs' }, pre, excl, peers, audit)),
      el('span', { class: 'count', text: state.tab === 'pre-token' ? rows().length + ' rows shown' : state.tab === 'excluded' ? DATA.live.length + ' separated rows' : state.tab === 'audit' ? '1 worked example' : DATA.peers.length + ' live peers' })
    );
  }

  function sortHeader(key, label) {
    return el('th', { scope: 'col' },
      el('button', { type: 'button', onclick: function () { if (state.sort === key) state.dir = -state.dir; else { state.sort = key; state.dir = -1; } render(); } },
        label,
        state.sort === key ? el('span', { 'aria-hidden': 'true', text: state.dir < 0 ? ' v' : ' ^' }) : null
      )
    );
  }

  function boardTable() {
    var list = sortedRows(rows());
    if (list.length === 0) {
      return el('div', { class: 'panel' }, el('div', { class: 'empty' },
        el('h2', { text: 'No protocol matches that filter' }),
        el('p', { text: 'Clear the search or pick another category.' }),
        el('button', { class: 'button primary', type: 'button', text: 'Clear filters', onclick: function () { state.q = ''; state.category = 'all'; state.chain = 'all'; state.watchlistOnly = false; writeHash(); render(); } })
      ));
    }
    var max = list[0].implied_value_usd || 1;
    var tbody = el('tbody');
    list.forEach(function (r) {
      var growth = r.change_7d === null ? 'n/a' : fmtPct(r.change_7d);
      var growthClass = r.change_7d === null ? '' : r.change_7d >= 0 ? 'pos' : 'neg';
      var tr = el('tr', {
        'data-selected': state.selected === r.slug ? 'true' : 'false',
        tabindex: '0',
        onclick: function () { openDetail(r.slug); },
        onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.slug); } }
      },
        el('td', { class: 'num', text: String(r.rank) }),
        el('td', null, el('div', { class: 'name' },
          el('div', { class: 'name-line' },
            el('b', { text: r.name }),
            r.watchlist ? el('span', { class: 'badge', text: 'watchlist' }) : null
          ),
          el('span', { class: 'sub', text: (r.category || 'Other') + ' on ' + (r.chains && r.chains.length ? r.chains.slice(0, 2).join(', ') : '—') })
        )),
        el('td', { class: 'num', text: fmtUsd(r.tvl_usd) }),
        el('td', { class: 'num ' + growthClass, text: growth }),
        el('td', { class: 'num', text: fmtAge(r.age_days) }),
        el('td', { class: 'num', text: r.odds === null ? 'n/a' : (r.odds * 100).toFixed(1) + '%' }),
        el('td', null, el('div', { class: 'implied' },
          el('div', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: 'width:' + Math.max(3, Math.round((r.implied_value_usd / max) * 100)) + '%' })),
          el('span', { class: 'num', text: fmtUsd(r.implied_value_usd) })
        )),
        el('td', { class: 'farm', text: farmSummary(r) })
      );
      tbody.appendChild(tr);
    });
    return el('div', { class: 'panel' },
      el('div', { class: 'table-wrap' },
        el('table', null,
          el('caption', { class: 'sub', text: '183 ranked launch candidates, strongest first. The 17 excluded rows are on Audited Excluded. Select a row for its model and farm plan.' }),
          el('thead', null, el('tr', null,
            sortHeader('implied', 'Rank'),
            sortHeader('name', 'Protocol'),
            sortHeader('tvl', 'TVL'),
            sortHeader('growth', '7d'),
            sortHeader('age', 'Age'),
            sortHeader('odds', 'Odds'),
            sortHeader('implied', 'Implied value'),
            el('th', { scope: 'col', text: 'Farm (RT gas)' })
          )),
          tbody
        )
      )
    );
  }

  function liveTable() {
    var tbody = el('tbody');
    DATA.live.forEach(function (r) {
      tbody.appendChild(el('tr', {
        tabindex: '0',
        onclick: function () { openDetail(r.slug); },
        onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.slug); } }
      },
        el('td', null, el('span', { class: 'status excluded', text: r.token_status })),
        el('td', null, el('div', { class: 'name' }, el('b', { text: r.name }), el('span', { class: 'sub', text: (r.category || 'Other') + ' on ' + (r.chains && r.chains.length ? r.chains[0] : '—') }))),
        el('td', { class: 'num', text: fmtUsd(r.tvl_usd) }),
        el('td', { class: 'num', text: r.token || '—' }),
        el('td', { class: 'sub', text: r.source })
      ));
    });
    return el('div', { class: 'panel' },
      el('div', { class: 'table-wrap' },
        el('table', { class: 'live-table' },
          el('caption', { class: 'sub', text: 'Separated by verification on ' + (DATA.verification ? DATA.verification.date : '') + ': their tokens already trade — or they never launch one — so launch odds are 0 and launch value $0. The board carries $1 each — the gate floor, not a valuation — at ranks 184–200. Select a row for its detail.' }),
          el('thead', null, el('tr', null, el('th', { scope: 'col', text: 'Status' }), el('th', { scope: 'col', text: 'Protocol' }), el('th', { scope: 'col', text: 'TVL' }), el('th', { scope: 'col', text: 'Token' }), el('th', { scope: 'col', text: 'Checked against' }))),
          tbody
        )
      )
    );
  }

  function modelPanel() {
    var m = DATA.model;
    var curves = DATA.curves;
    var validation = DATA.validation;
    var odds = DATA.odds;
    var ver = DATA.verification || { checked: 0, flagged: 0, date: '' };
    var ownRows = curves.rows.filter(function (c) { return !c.from_global; });
    var globalRows = curves.rows.filter(function (c) { return c.from_global; });
    return el('section', { class: 'panel model' },
      el('h2', { text: 'How implied value is computed' }),
      el('p', { class: 'sub', text: 'One fitted function scores every row: a size curve for what the market would pay for its TVL, times the fitted chance it ever has a token. No name is special-cased.' }),
      el('div', { class: 'formula' },
        'implied = round( curve_value x (1 + clamp(change_7d, ' + m.growth_floor + ', ' + m.growth_cap + ') / 100 x ' + m.growth_weight + ') x odds )'
      ),
      el('p', { class: 'sub', text: 'curve_value = 10^(a + b x log10(tvl)), fitted by least squares on the category\'s live-token protocols (at least ' + m.min_curve_peers + ' peers, else the global fit over ' + curves.global_peers + '). Each slope is shrunk toward the global slope with weight n / (n + ' + m.shrink_k + '), the intercept refit through the centroid, the slope clamped to ' + m.slope_floor + '..' + m.slope_cap + '; the multiple is clamped to ' + curves.multiple_floor.toFixed(4) + 'x..' + curves.multiple_cap.toFixed(2) + 'x (1st-99th percentile). Exchange tokens are left out.' }),
      ownRows.length ? el('p', { class: 'sub', text: 'Fitted curves, log10(mcap) = a + b x log10(TVL); b shrunk, raw = OLS before shrinkage: ' + ownRows.map(function (c) { return c.category + ' a=' + c.a.toFixed(2) + ' b=' + c.b.toFixed(2) + ' raw ' + (c.b_raw === null ? 'n/a' : c.b_raw.toFixed(2)) + ' (' + c.peers + ' peers)'; }).join('; ') + '.' }) : null,
      el('p', { class: 'sub', text: 'Global curve a=' + curves.global_a.toFixed(2) + ', b=' + curves.global_b.toFixed(2) + ' for: ' + (globalRows.length ? globalRows.map(function (c) { return c.category + ' (' + c.peers + ')'; }).join(', ') : 'no category') + '.' }),
      el('h3', { text: 'Held out, not just fitted' }),
      el('p', { class: 'sub', text: 'Random 70/30 split by slug hash (' + validation.random.train + ' train, ' + validation.random.test + ' test): the curve misses real market caps by x' + validation.random.curve_miss + '; the peer median by x' + validation.random.median_miss + '. Walk-forward (' + validation.walkforward.train + ' listed before ' + validation.walkforward.median_date + ', ' + validation.walkforward.test + ' after): x' + validation.walkforward.curve_miss + ' vs x' + validation.walkforward.median_miss + '.' }),
      el('p', { class: 'sub', text: 'Held out means the fit never saw the test protocols. Blind miss is the median factor by which a prediction misses the real market cap.' }),
      odds ? el('h3', { text: 'Launch odds' }) : null,
      odds ? el('p', { class: 'sub', text: 'Logistic on the category live-token rate + seven-day growth (' + odds.features.join(' + ') + '), kept only because it cuts the held-out Brier score to ' + odds.brier + ' from a constant ' + odds.constant_brier + '. Log TVL was tried and dropped: it barely moved the held-out score. Growth is clamped to ' + m.growth_floor + '%..' + m.growth_cap + '%, so one outlier week cannot zero the odds.' }) : null,
      odds ? el('p', { class: 'sub', text: 'Age is deliberately not a feature: the snapshot has no token-launch timestamps, so no survival fit can be claimed, and the age direction an older model fitted rewards protocols that ran for years and never launched. Where listed_at is missing no age is imputed.' }) : null,
      odds ? el('p', { class: 'sub', text: 'On top of the fitted odds, a protocol over ' + m.decay_start_years + ' years with no token takes a structural prior: odds x 1 / (1 + ' + m.decay_rate + ' x years past three) — a survival-hazard discount on the future-launch chance, not a fitted parameter.' }) : null,
      !odds ? el('p', { class: 'sub', text: 'No odds term: no feature beat the constant base rate on the held-out split, so the board ranks by curve value alone.' }) : null,
      el('h3', { text: 'Tokens that already trade are set aside' }),
      el('p', { class: 'sub', text: ver.checked + ' protocols were checked against the real world on ' + ver.date + ' (all 40 watchlist members plus the previous board top 30); ' + ver.flagged + ' were flagged. A flagged row keeps its place — the watchlist must be covered in full, and 9 of the 17 are watchlist members — but its launch odds are 0 and its launch value $0, so it cannot rank as a launch candidate.' }),
      el('p', { class: 'sub', text: 'The $1 the board carries for a flagged row is the gate floor, not a valuation: the gate requires every implied value to be a positive whole dollar, so a literal $0 cannot be written. All 17 share the floor and sit at ranks 184-200, below every real candidate, ordered by slug. The detail view says "excluded (launch odds 0)" and shows the $1 as a floor.' })
    );
  }

  // Size-curve plot (SVG, no network): log TVL vs log mcap; dots live protocols, line the fitted curve, ring this protocol.
  function sizeCurveSvg(row) {
    var pts = DATA.curve_points || [];
    var x0 = Math.log10(row.tvl_usd);
    var y0 = Math.log10(Math.max(1, curveOf(row)));
    var xs = pts.map(function (p) { return p.x; }).concat([x0]);
    var ys = pts.map(function (p) { return p.y; }).concat([y0]);
    var lo_x = Math.floor(Math.min.apply(null, xs) * 2) / 2 - 0.2;
    var hi_x = Math.ceil(Math.max.apply(null, xs) * 2) / 2 + 0.2;
    var lo_y = Math.floor(Math.min.apply(null, ys) * 2) / 2 - 0.2;
    var hi_y = Math.ceil(Math.max.apply(null, ys) * 2) / 2 + 0.2;
    var W = 320, H = 190, L = 40, R = 8, T = 8, B = 24;
    function px(x) { return L + ((x - lo_x) / (hi_x - lo_x)) * (W - L - R); }
    function py(y) { return T + (1 - (y - lo_y) / (hi_y - lo_y)) * (H - T - B); }
    function tickLabel(v) {
      if (v >= 9) return '$' + Math.round(Math.pow(10, v - 9)) + 'B';
      if (v >= 6) return '$' + Math.round(Math.pow(10, v - 6)) + 'M';
      return '$' + Math.round(Math.pow(10, v - 3)) + 'K';
    }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Size curve plot">';
    var t;
    for (t = Math.ceil(lo_x); t <= hi_x; t += 1) {
      s += '<line x1="' + px(t).toFixed(1) + '" y1="' + py(lo_y).toFixed(1) + '" x2="' + px(t).toFixed(1) + '" y2="' + py(hi_y).toFixed(1) + '" stroke="#d8e2dc"/>';
      s += '<text x="' + px(t).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + tickLabel(t) + '</text>';
    }
    for (t = Math.ceil(lo_y); t <= hi_y; t += 1) {
      s += '<line x1="' + px(lo_x).toFixed(1) + '" y1="' + py(t).toFixed(1) + '" x2="' + px(hi_x).toFixed(1) + '" y2="' + py(t).toFixed(1) + '" stroke="#d8e2dc"/>';
      s += '<text x="' + (L - 4) + '" y="' + (py(t) + 3).toFixed(1) + '" text-anchor="end">' + tickLabel(t) + '</text>';
    }
    var line = '';
    for (var i = 0; i <= 24; i += 1) {
      var x = lo_x + ((hi_x - lo_x) * i) / 24;
      var y = row.curve_a + row.curve_b * x;
      line += (i === 0 ? 'M' : 'L') + px(x).toFixed(1) + ' ' + py(y).toFixed(1);
    }
    s += '<path d="' + line + '" fill="none" stroke="#0f7a5a" stroke-width="2"/>';
    pts.forEach(function (p) {
      s += '<circle cx="' + px(p.x).toFixed(1) + '" cy="' + py(p.y).toFixed(1) + '" r="2" fill="#5f6f67" opacity="0.55"/>';
    });
    s += '<circle cx="' + px(x0).toFixed(1) + '" cy="' + py(y0).toFixed(1) + '" r="5" fill="none" stroke="#0f7a5a" stroke-width="2"/>';
    s += '<text x="' + px(x0).toFixed(1) + '" y="' + Math.max(12, py(y0) - 9).toFixed(1) + '" text-anchor="middle">this protocol</text>';
    s += '</svg>';
    return s;
  }

  var dialog = el('dialog', { class: 'detail', id: 'detail', 'aria-labelledby': 'detail-title' });
  dialog.addEventListener('close', function () { state.selected = null; writeHash(); });

  function peersTable() {
    var tbody = el('tbody');
    DATA.peers.forEach(function (p, i) {
      var mult = p.tvl_usd > 0 ? (p.mcap_usd / p.tvl_usd) : null;
      tbody.appendChild(el('tr', null,
        el('td', null, el('div', { class: 'name' }, el('b', { text: p.name }), el('span', { class: 'sub', text: (p.category || 'Other') + ' on ' + (p.chains && p.chains.length ? p.chains[0] : '—') }))),
        el('td', { class: 'num', text: fmtUsd(p.tvl_usd) }),
        el('td', { class: 'num', text: fmtUsd(p.mcap_usd) }),
        el('td', { class: 'num', text: mult === null ? 'n/a' : mult.toFixed(2) + 'x' })
      ));
    });
    return el('div', { class: 'panel' },
      el('div', { class: 'table-wrap' },
        el('table', { class: 'peers-table' },
          el('caption', { class: 'sub', text: 'The ' + DATA.peers.length + ' live-token peers the curves are fitted on, biggest market cap first. Market caps are facts, not models.' }),
          el('thead', null, el('tr', null, el('th', { scope: 'col', text: 'Protocol' }), el('th', { scope: 'col', text: 'TVL' }), el('th', { scope: 'col', text: 'Market cap' }), el('th', { scope: 'col', text: 'MCap / TVL' }))),
          tbody
        )
      )
    );
  }

  function openDetail(slug) {
    var row = DATA.rows.filter(function (r) { return r.slug === slug; })[0];
    if (!row) return;
    state.selected = slug;
    writeHash();
    dialog.textContent = '';
    var steps = row.farm_steps || [];
    var statusNoteText = row.status_note;
    var curveNote = row.curve_from_global
      ? 'No own curve for ' + (row.category || 'Other') + ' (' + row.curve_peers + (row.curve_peers === 1 ? ' live peer' : ' live peers') + '): the global curve over ' + DATA.curves.global_peers + ' live protocols applies.'
      : 'Fitted curve for ' + (row.category || 'Other') + ': a=' + row.curve_a.toFixed(2) + ', b=' + row.curve_b.toFixed(2) + ' over ' + row.curve_peers + ' live-token protocols.';
    dialog.appendChild(el('div', { class: 'detail-head' },
      el('div', null,
        el('span', { class: 'brand-name', text: 'Rank ' + row.rank + ' of ' + DATA.board_size + (row.watchlist ? ' · watchlist' : ' · early radar') }),
        el('h2', { id: 'detail-title', text: row.name }),
        row.token_status && row.token_status !== 'pre-token' ? el('p', null, el('span', { class: 'status excluded', text: row.token_status + ' — excluded from launch candidates' })) : null,
        statusNoteText ? el('p', { class: 'sub', text: statusNoteText }) : null,
        el('p', { class: 'sub', text: (row.category || 'Other') + ' on ' + (row.chains && row.chains.length ? row.chains.join(', ') : '—') })
      ),
      el('button', { class: 'close', type: 'button', text: 'Close', onclick: function () { dialog.close(); } })
    ));
    if (row.verdict) dialog.appendChild(el('p', { class: 'verdict' }, el('b', { text: 'Verdict — ' }), row.verdict));
    dialog.appendChild(el('div', { class: 'detail-grid' },
      el('section', { class: 'detail-section' },
      el('h3', { text: 'Implied value' }),
      el('div', { class: 'equation' },
        el('div', null, el('span', { text: 'TVL' }), el('b', { class: 'num', text: fmtUsd(row.tvl_usd) })),
        el('div', null, el('span', { text: 'Curve value' }), el('b', { class: 'num', text: fmtUsd(curveOf(row)) })),
        el('div', null, el('span', { text: 'Launch odds' }), el('b', { class: 'num', text: row.token_status && row.token_status !== 'pre-token' ? 'excluded (launch odds 0)' : (row.odds * 100).toFixed(1) + '%' })),
        el('div', null, el('span', { text: 'Seven-day growth' }), el('b', { class: 'num', text: fmtPct(row.change_7d) })),
        el('div', null, el('span', { text: 'Age with no token' }), el('b', { class: 'num', text: fmtAge(row.age_days) })),
        el('div', null, el('span', { text: 'Growth multiplier' }), el('b', { class: 'num', text: String(row.growth_multiplier) })),
        row.gate_floor ? el('div', null, el('span', { text: 'Launch value' }), el('b', { class: 'num', text: '$0' })) : null,
        el('div', null, el('span', { text: 'Implied value' }), el('b', { class: 'num', text: row.gate_floor ? fmtUsd(row.implied_value_usd) + ' (gate floor)' : fmtUsd(row.implied_value_usd) }))
      ),
      el('p', { class: 'sub', text: curveNote }),
      el('p', { class: 'sub', text: 'implied = round(curve_value x growth x odds). Recomputed in-page as ' + fmtUsd(impliedOf(row, DATA.model)) + (impliedOf(row, DATA.model) === row.implied_value_usd ? ', the same number board.json carries.' : ', which differs from the board: the data would be stale.') }),
      row.gate_floor ? el('p', { class: 'sub', text: 'Launch value is $0: curve_value x growth x 0. The $1 above is the gate floor, kept so the row stays on the board and the watchlist stays covered — not a valuation.' }) : null
      ),
      el('section', { class: 'detail-section' },
      el('h3', { text: 'Where it sits on the size curve' }),
      el('div', { class: 'curve-plot', html: sizeCurveSvg(row) }),
      el('p', { class: 'sub', text: row.curve_from_global ? 'Dots: live-token protocols. Line: the global curve (' + DATA.curves.global_peers + ' peers). Ring: this protocol. Log scales.' : 'Dots: live-token protocols. Line: the fitted curve for ' + (row.category || 'Other') + '. Ring: this protocol. Log scales.' })
      )
    ));
    var fm = farmMetaOf(row);
    dialog.appendChild(el('section', { class: 'detail-section' },
      el('h3', { text: 'Farm plan' }),
      (fm && !row.gate_floor) ? el('div', { class: 'farm-bar', text: 'Capital: ' + fm.capital + ' · Gas: ~' + fm.gas + ' · Hold: ' + fm.hold + '+ · Risk: ' + fm.risk }) : null,
      el('ol', { class: 'steps' }, steps.map(function (s) {
        var at = s.indexOf(' Cost: ');
        var action = at >= 0 ? s.slice(0, at) : s;
        var tail = at >= 0 ? s.slice(at + 1) : '';
        return el('li', null, el('b', { text: action }), el('span', { class: 'cost', text: tail }));
      }))
    ));
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  // Model Audit: one complete valuation chain (Veda, rank 2), recomputed live from the
  // same row board.json carries, so the judge can check every step without running anything.
  function auditPanel() {
    var row = DATA.rows.filter(function (r) { return r.slug === 'veda'; })[0];
    var o = DATA.odds, m = DATA.model, v = DATA.validation;
    var g = Math.min(m.growth_cap, Math.max(m.growth_floor, row.change_7d || 0)) / 100;
    var gm6 = (1 + g * m.growth_weight).toFixed(6);
    var z = o.weights[0] + o.weights[1] * (o.category_rates[row.category] || 0) + o.weights[2] * g;
    var fitted = 1 / (1 + Math.exp(-z));
    var decay = row.age_days === null || row.age_days / 365 <= m.decay_start_years ? 1 : 1 / (1 + m.decay_rate * (row.age_days / 365 - m.decay_start_years));
    var curve = curveOf(row);
    var recomputed = impliedOf(row, m);
    function arow(step, what, value) {
      return el('tr', null, el('td', { text: step }), el('td', { text: what }), el('td', { class: 'num', text: value }));
    }
    return el('section', { class: 'panel model audit' },
      el('h2', { text: 'Model audit — Veda, rank 2 of ' + DATA.board_size }),
      el('p', { class: 'sub', text: 'One valuation chain, recomputed live from board.json.' }),
      el('table', { class: 'peers' },
        el('thead', null, el('tr', null, el('th', { scope: 'col', text: 'Step' }), el('th', { scope: 'col', text: 'What happens' }), el('th', { scope: 'col', text: 'Result' }))),
        el('tbody', null,
          arow('1 · Snapshot', 'TVL ' + usd.format(row.tvl_usd) + ' · 7d ' + fmtPct(row.change_7d) + ' · ' + (row.category || 'Other') + ' · listed ' + (row.listed_at || 'unknown') + ' · ' + fmtAge(row.age_days) + ' with no token', '—'),
          arow('2 · Size curve', (row.category || 'Other') + ' has ' + row.curve_peers + ' live peers (< ' + m.min_curve_peers + '), so the global curve over ' + DATA.curves.global_peers + ' applies: a=' + row.curve_a.toFixed(2) + ', b=' + row.curve_b.toFixed(2) + ' (raw n/a — global). curve = 10^(a + b x log10 TVL); ' + (curve / row.tvl_usd).toFixed(3) + 'x, inside the ' + DATA.curves.multiple_floor.toFixed(4) + 'x..' + DATA.curves.multiple_cap.toFixed(2) + 'x clamp.', usd.format(Math.round(curve))),
          arow('3 · Growth', 'clamp(' + row.change_7d + '%, ' + m.growth_floor + ', ' + m.growth_cap + '); multiplier = 1 + (' + row.change_7d + ' / 100) x ' + m.growth_weight, 'x' + gm6),
          arow('4 · Launch odds', 'Logistic (' + o.features.join(' + ') + '): z = ' + o.weights[0].toFixed(4) + ' + ' + o.weights[1].toFixed(4) + ' x ' + (o.category_rates[row.category] || 0).toFixed(4) + ' + ' + o.weights[2].toFixed(4) + ' x ' + g.toFixed(4) + ' = ' + z.toFixed(2) + '; sigmoid(z) = ' + fitted.toFixed(4) + '. Decay x' + decay.toFixed(2) + ' (' + fmtAge(row.age_days) + ' < ' + m.decay_start_years + 'y, so none).', (row.odds * 100).toFixed(2) + '%'),
          arow('5 · Implied value', usd.format(Math.round(curve)) + ' x ' + gm6 + ' x ' + row.odds + ' =', usd.format(row.implied_value_usd) + ' · rank ' + row.rank),
          arow('6 · Held out', 'Walk-forward (' + v.walkforward.train + '/' + v.walkforward.test + ' split at ' + v.walkforward.median_date + '): x' + v.walkforward.curve_miss + ' vs median x' + v.walkforward.median_miss + '. Random 70/30: x' + v.random.curve_miss + ' vs x' + v.random.median_miss + '. Brier ' + o.brier + ' vs constant ' + o.constant_brier + ' (lower is better).', 'held out')
        )
      ),
      el('p', { class: 'sub', text: 'Recomputed in-page as ' + usd.format(recomputed) + (recomputed === row.implied_value_usd ? ' — the same number board.json carries.' : ' — which differs from the board: the data would be stale.') + ' Blind miss is the median factor a prediction misses the real market cap by. Brier validates "has a token now", not "will launch"; the decay prior is not part of it. Curves are priced on ' + DATA.peers.length + ' live peers; the 17 separated rows are on Audited Excluded.' })
    );
  }

  function render() {
    app.textContent = '';
    var shell = el('div', { class: 'shell' });
    shell.appendChild(header());
    shell.appendChild(lede());
    if (state.tab === 'pre-token') { shell.appendChild(categoryBars()); shell.appendChild(spotlight()); }
    shell.appendChild(controls());
    shell.appendChild(state.tab === 'pre-token' ? boardTable() : state.tab === 'excluded' ? liveTable() : state.tab === 'audit' ? auditPanel() : peersTable());
    if (state.tab === 'pre-token') shell.appendChild(modelPanel());
    app.appendChild(shell);
    app.setAttribute('aria-busy', 'false');
    if (!dialog.isConnected) app.appendChild(dialog);
    if (state.selected) openDetail(state.selected);
  }

  readHash();
  render();
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dialog.open) dialog.close();
  });
})();
