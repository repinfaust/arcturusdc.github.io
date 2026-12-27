#!/usr/bin/env node
/**
 * MLB bet-selection — GATE EVALUATION SCRIPT (D-SITE-090).
 *
 * The committed, reviewed implementation of MLB_FILTER_REGISTRATION.md, replacing
 * the 2026-09-10 scratch scorer. Everything evaluative about the 2026 study runs
 * through this file so the one-shot forward tests are never scored by ad-hoc code.
 *
 * WINDOWS
 *   sandbox (default)  games with date <= 2026-08-16 — the pre-registration
 *                      calibration set, permanently gate-ineligible, legal to
 *                      score any number of times.
 *   f2                 games with date >= 2026-08-17 — F2_pmove's ONE-SHOT
 *                      forward test. Scoring it spends it, permanently.
 *   f4b                games with date >= 2026-09-11 — F4b_conf's ONE-SHOT
 *                      forward test. Same.
 *   Both end at 2027-09-26 inclusive (D-SITE-134).
 *
 * SAFETY — the forward tests cannot be spent by accident:
 *   - Default run scores the sandbox only (hard date <= 2026-08-16 filter).
 *   - --counts-only reads predictor fields only, never grades or returns.
 *   - A forward run requires all three:
 *       --evaluate-gate f2|f4b
 *       --i-understand-one-shot
 *       --confirm "SPEND THE F2 FORWARD TEST"   (or F4B)
 *     with the phrase matching exactly. Anything less refuses and explains.
 *   - It also refuses before 2027-09-28 New York time, the day after the last
 *     eligible games are finalised (D-SITE-134). There is no override.
 *
 * METHOD (frozen before any forward scoring; recorded in the registration's
 * 2026-11-11 additive note and D-SITE-090):
 *   - Eligibility: status 'final', has date, t2hPick.evGradeable === true,
 *     date inside the window (registration §1 / A1).
 *   - P(Over) at full precision via impliedOverProb on snapshot consensus
 *     prices, never the 2dp pOver field (registration §2).
 *   - T-2h snapshot: exact capturedAtIso match on the t2hPick record (the
 *     snapshot the pick was built from; resolves 237/237 in the F4b window).
 *   - OPENER snapshot: earliest pre-first-pitch snapshot with usable consensus,
 *     independent of the pick record — the 2026-11-11 remedy. The old
 *     pick-record resolution silently dropped the ~9% of games whose opener was
 *     priced dead even (P(Over) exactly 0.5 -> buildPick writes no openerPick).
 *     --opener-resolution pick-record reproduces the 2026-09-10 method for
 *     validation against the published sandbox table.
 *   - Filters and thresholds exactly as frozen: theta 0.0274, phi 0.0196,
 *     phi_b 0.0222. F1 still requires an openerPick (an even opener has no
 *     side; F1 is undefined there by design).
 *   - Grading reads the stored, audited t2hPick.correct / push / ev fields
 *     written by finalizeDayImpl. Nothing is regraded here.
 *
 * GATES (operationalised now, blind, per registration §4):
 *   breakeven b = max(0.52381, 1 / mean(worst-book decimal odds of graded sel.))
 *   G1 accuracy    win rate > b
 *   G2 EV          cumulative pnlUnits at CONSENSUS > 0 (flat 1u)
 *   G3 sample      Wilson 95% CI lower bound on win rate > b
 *   G4 stability   selections sorted by date, split into two equal halves;
 *                  BOTH halves: win rate > b AND cumulative pnl at WORST > 0
 *   G5 robustness  cumulative pnlUnits at WORST > 0
 *   Any gate failing => do not bet (a successful result, not a failure).
 *
 * REPORTING: every win rate is printed with n and its Wilson 95% CI; realized
 * selectivity per filter; exclusions counted per cause, never silently dropped;
 * primary results repeated with/without first pitch before 14:00 ET
 * (registration 2026-09-26 note).
 *
 * USAGE
 *   node scripts/mlb-evaluate-gates.mjs --self-test
 *   node scripts/mlb-evaluate-gates.mjs --counts-only              # forward, blind
 *   node scripts/mlb-evaluate-gates.mjs                            # sandbox
 *   node scripts/mlb-evaluate-gates.mjs --opener-resolution pick-record \
 *        --split-date 2026-08-04                                   # 09-10 repro
 *   node scripts/mlb-evaluate-gates.mjs --evaluate-gate f2 \
 *        --i-understand-one-shot --confirm "SPEND THE F2 FORWARD TEST"
 */

import {createRequire} from 'module';
import {parseArgs} from 'node:util';
import {pathToFileURL} from 'node:url';

// ─── frozen registration values ───────────────────────────────────────────────
const THETA = 0.0274; // F2_pmove: |P(Over)@T2h - P(Over)@open| (2026-08-16)
const PHI = 0.0196; // F4_conf: |P(Over)@T2h - 0.5| (2026-08-16, exploratory)
const PHI_B = 0.0222; // F4b_conf (2026-09-10, second primary)
const SANDBOX_END = '2026-08-16';
const F2_START = '2026-08-17';
const F4B_START = '2026-09-11';
const SCORING_END = '2027-09-26'; // last eligible game date, both primaries (D-SITE-134)
const EARLIEST_RUN = '2027-09-28'; // finalizer settles 26 Sep games overnight on the 27th
const todayNY = () => new Date().toLocaleDateString('en-CA', {timeZone: 'America/New_York'});
const outsideWindow = (date, mode) => (mode === 'sandbox' ? date > SANDBOX_END :
  date < (mode === 'f4b' ? F4B_START : F2_START) || date > SCORING_END);
const BREAKEVEN_110 = 110 / 210; // 0.52381 — risk 110 to win 100

// ─── pure functions ───────────────────────────────────────────────────────────
export function impliedOverProb(overDec, underDec) {
  if (!Number.isFinite(overDec) || !Number.isFinite(underDec) || overDec <= 1 || underDec <= 1) return null;
  const po = 1 / overDec; const pu = 1 / underDec;
  const total = po + pu;
  return total > 0 ? po / total : null;
}

// Wilson 95% score interval on a binomial proportion.
export function wilson(wins, n, z = 1.96) {
  if (!Number.isFinite(wins) || !Number.isFinite(n) || n <= 0) return null;
  const p = wins / n; const z2 = z * z;
  const denom = 1 + z2 / n;
  const centre = p + z2 / (2 * n);
  const spread = z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n);
  return {lo: (centre - spread) / denom, hi: (centre + spread) / denom};
}

// Aggregate a list of selections ({date, push, correct, pnl:{worst,cons,best},
// dec:{worst,cons,best}}) into the reporting row used everywhere below.
export function aggregate(sel) {
  for (const s of sel) {
    if (typeof s.push !== 'boolean' || (s.push ? s.correct !== null : typeof s.correct !== 'boolean')) {
      throw new Error('Incomplete grade. Refusing to score.');
    }
    for (const key of ['worst', 'cons', 'best']) {
      const price = s.dec?.[key];
      const expected = s.push ? 0 : s.correct ? Math.round((price - 1) * 100) / 100 : -1;
      if (!Number.isFinite(price) || price <= 1 || !Number.isFinite(s.pnl?.[key]) ||
          Math.abs(s.pnl[key] - expected) > 1e-8) {
        throw new Error(`Invalid ${key} price or flat-unit return. Refusing to score.`);
      }
    }
    if (s.dec.worst > s.dec.cons || s.dec.cons > s.dec.best) throw new Error('Invalid price ordering.');
  }
  const graded = sel.filter((s) => !s.push && s.correct != null);
  const pushes = sel.filter((s) => s.push).length;
  const wins = graded.filter((s) => s.correct === true).length;
  const sum = (k) => Math.round(sel.reduce((a, s) => a + s.pnl[k], 0) * 100) / 100;
  const meanDec = (k) => {
    const ds = graded.map((s) => s.dec[k]);
    return ds.length ? ds.reduce((a, b) => a + b, 0) / ds.length : null;
  };
  const winRate = graded.length ? wins / graded.length : null;
  return {
    selected: sel.length, graded: graded.length, pushes, wins, winRate,
    ci: wilson(wins, graded.length),
    pnl: {worst: sum('worst'), cons: sum('cons'), best: sum('best')},
    meanDec: {worst: meanDec('worst'), cons: meanDec('cons'), best: meanDec('best')},
    roiConsPct: sel.length ? Math.round((sum('cons') / sel.length) * 10000) / 100 : null,
  };
}

// The five gates of registration §4, operationalised per the header.
export function evaluateGates(sel) {
  const agg = aggregate(sel);
  if (!agg.graded) return {agg, breakeven: null, gates: null, pass: false, reason: 'no graded selections'};
  const breakeven = Math.max(BREAKEVEN_110, 1 / agg.meanDec.worst);
  const ordered = sel.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const mid = Math.floor(ordered.length / 2);
  const halves = [ordered.slice(0, mid), ordered.slice(mid)].map(aggregate);
  const halfOk = (h) => h.graded > 0 && h.winRate > breakeven && h.pnl.worst > 0;
  const gates = {
    g1_accuracy: agg.winRate > breakeven,
    g2_ev: agg.pnl.cons > 0,
    g3_sample: !!agg.ci && agg.ci.lo > breakeven,
    g4_stability: halfOk(halves[0]) && halfOk(halves[1]),
    g5_robustness: agg.pnl.worst > 0,
  };
  return {agg, breakeven, halves, gates, pass: Object.values(gates).every(Boolean)};
}

const pct = (x) => (x == null ? 'n/a' : (x * 100).toFixed(1) + '%');
const ciStr = (ci) => (ci ? `${(ci.lo * 100).toFixed(1)} - ${(ci.hi * 100).toFixed(1)}` : 'n/a');

// ─── self-test (no Firestore, synthetic fixtures only) ────────────────────────
function selfTest() {
  let failures = 0;
  const check = (name, got, want, tol = 0) => {
    const ok = tol ? Math.abs(got - want) <= tol : got === want;
    if (!ok) { failures++; console.error(`FAIL ${name}: got ${got}, want ${want}`); } else console.log(`ok   ${name}`);
  };

  // impliedOverProb: symmetric prices -> exactly 0.5; null on junk.
  check('iop even', impliedOverProb(1.91, 1.91), 0.5);
  check('iop null', impliedOverProb(null, 1.91), null);
  check('iop favours over', impliedOverProb(1.8, 2.0) > 0.5, true);

  // wilson: cross-checked against the published sandbox row — F0_all, 138/268
  // wins (51.5%), CI 45.5-57.4 per MLB_BET_SELECTION_FINDINGS.md 2026-09-10.
  const w = wilson(138, 268);
  check('wilson lo (F0 row)', w.lo, 0.455, 0.003);
  check('wilson hi (F0 row)', w.hi, 0.574, 0.003);
  check('wilson narrows with n', wilson(550, 1000).hi - wilson(550, 1000).lo < w.hi - w.lo, true);
  check('wilson null on n=0', wilson(0, 0), null);

  // aggregate: 3 wins at 2.0, 1 loss, 1 push -> pnl +2, winRate .75
  const mk = (correct, push, dec = 2.0) => ({
    date: '2026-08-20', correct, push,
    pnl: {worst: push ? 0 : correct ? dec - 1 : -1, cons: push ? 0 : correct ? dec - 1 : -1, best: push ? 0 : correct ? dec - 1 : -1},
    dec: {worst: dec, cons: dec, best: dec},
  });
  const agg = aggregate([mk(true, false), mk(true, false), mk(true, false), mk(false, false), mk(null, true)]);
  check('agg graded', agg.graded, 4);
  check('agg pushes', agg.pushes, 1);
  check('agg winRate', agg.winRate, 0.75);
  check('agg pnl cons', agg.pnl.cons, 2);

  // gates: a clearly winning set passes all five; one bad half fails G4 only.
  const winner = (date) => ({...mk(true, false, 1.95), date});
  const loser = (date) => ({...mk(false, false, 1.95), date});
  const good = [];
  for (let i = 0; i < 300; i++) good.push(i % 5 === 4 ? loser(`2026-08-${(i % 28) + 1}`) : winner(`2026-08-${(i % 28) + 1}`));
  const gw = evaluateGates(good);
  check('gates all pass on 80% winner', gw.pass, true);
  const skew = [];
  for (let i = 0; i < 150; i++) skew.push(winner('2026-08-01'));
  for (let i = 0; i < 150; i++) skew.push(i % 2 ? winner('2026-09-01') : loser('2026-09-01'));
  const gs = evaluateGates(skew);
  check('G4 fails on one-half edge', gs.gates.g4_stability, false);
  check('G1 still passes on skewed set', gs.gates.g1_accuracy, true);

  // breakeven: at exactly -110 (decimal 21/11) the floor binds; worse odds raise it.
  check('breakeven value', BREAKEVEN_110, 0.5238, 0.0001);
  check('breakeven floor', Math.max(BREAKEVEN_110, 1 / (21 / 11)), BREAKEVEN_110, 1e-9);
  check('breakeven raised at -120', 1 / 1.833 > BREAKEVEN_110, true);

  console.log(failures ? `\nSELF-TEST FAILED: ${failures} failure(s)` : '\nSELF-TEST PASSED: all checks ok');
  process.exit(failures ? 1 : 0);
}

// Keep forward and sandbox modes mutually exclusive, before Firebase starts.
export function options(args, today = todayNY()) {
  const {values: v} = parseArgs({args, options: {
    'self-test': {type: 'boolean'}, 'counts-only': {type: 'boolean'},
    'evaluate-gate': {type: 'string'}, 'i-understand-one-shot': {type: 'boolean'},
    confirm: {type: 'string'}, 'opener-resolution': {type: 'string'}, 'split-date': {type: 'string'},
  }});
  if (v['self-test'] || v['counts-only']) {
    if (args.length !== 1) throw new Error('Use --self-test or --counts-only alone.');
    return {mode: v['self-test'] ? 'self-test' : 'counts'};
  }
  const target = v['evaluate-gate'];
  if (target !== undefined || v.confirm !== undefined || v['i-understand-one-shot']) {
    if (!['f2', 'f4b'].includes(target) || !v['i-understand-one-shot'] ||
        v.confirm !== `SPEND THE ${target.toUpperCase()} FORWARD TEST` ||
        args.some((a) => a.startsWith('--opener-resolution') || a.startsWith('--split-date')) ||
        args.filter((a) => a.startsWith('--evaluate-gate')).length !== 1) {
      throw new Error('REFUSED. A forward test is ONE-SHOT. Use the exact confirmation flags for one target, without sandbox overrides. Nothing was read.');
    }
    if (today < EARLIEST_RUN) {
      throw new Error(`REFUSED. The single evaluation opens on ${EARLIEST_RUN} New York time, after games through ${SCORING_END} are settled (D-SITE-134). Nothing was read.`);
    }
    return {mode: target};
  }
  const openerResolution = v['opener-resolution'] ?? 'earliest-prepitch';
  if (!['earliest-prepitch', 'pick-record'].includes(openerResolution)) throw new Error('Unknown opener resolution.');
  return {mode: 'sandbox', openerResolution, splitDate: v['split-date']};
}

const FILTERS = {
  F0_all: () => true,
  F1_revision: (r) => r.sidesDiffer,
  F2_pmove: (r) => r.deltaP >= THETA,
  F3_pitcher: (r) => r.pitcherChanged,
  F4_conf: (r) => r.conf >= PHI,
  F5_combo: (r) => r.deltaP >= THETA && r.conf >= PHI,
};
const f4b = (r) => r.conf >= PHI_B;
const hourET = new Intl.DateTimeFormat('en-US', {timeZone: 'America/New_York', hour: '2-digit', hourCycle: 'h23'});

export function predictors(g, snapshots, openerResolution = 'earliest-prepitch') {
  const snaps = snapshots.filter((s) => s.preGame !== false && Number.isFinite(s.minutesToFirstPitch) && s.minutesToFirstPitch >= 0 &&
    Number.isFinite(Date.parse(s.capturedAtIso))).sort((a, b) => a.capturedAtIso.localeCompare(b.capturedAtIso));
  const probability = (s) => impliedOverProb(s?.consensus?.overDec, s?.consensus?.underDec);
  const matches = snaps.filter((s) => s.capturedAtIso === g.t2hPick.capturedAtIso);
  const t = matches[0];
  if (matches.length !== 1 || t.minutesToFirstPitch < 100 || t.minutesToFirstPitch > 140) return {error: 't2h_snapshot'};
  const pT = probability(t);
  if (pT == null || pT === 0.5 || g.t2hPick.side !== (pT > 0.5 ? 'over' : 'under') ||
      t.consensus.line !== g.t2hPick.line) return {error: 't2h_consensus'};
  const open = openerResolution === 'pick-record' ?
    snaps.find((s) => s.capturedAtIso === g.openerPick?.capturedAtIso) :
    snaps.find((s) => probability(s) != null);
  const pO = probability(open);
  if (pO == null || open.capturedAtIso > t.capturedAtIso) return {error: 'opener'};
  const lineMove = t.consensus.line - open.consensus.line;
  // Use pre-game book quotes only. This diagnostic must never ask for the
  // stored settlement, even to remove pushes from its price estimate.
  const quotes = Object.values(t.books || {}).filter((b) => b?.line === t.consensus.line)
    .map((b) => b[g.t2hPick.side]).filter((d) => Number.isFinite(d) && d > 1);
  const pitch = Date.parse(g.scheduledFirstPitch);
  return {
    date: g.date, gameType: g.gameType || null,
    earlyPitch: Number.isFinite(pitch) ? Number(hourET.format(pitch)) < 14 : null,
    deltaP: Math.abs(pT - pO), conf: Math.abs(pT - 0.5),
    sidesDiffer: !!g.openerPick?.side && g.openerPick.side !== g.t2hPick.side,
    pitcherChanged: g.pitcherChangedBeforeT2h === true,
    lineChanged: lineMove !== 0,
    probabilityOpposesMove: lineMove * (pT - pO) < 0,
    sideOpposesMove: lineMove * (g.t2hPick.side === 'over' ? 1 : -1) < 0,
    worstQuote: quotes.length ? Math.min(...quotes) : null,
    sameCapture: open.capturedAtIso === t.capturedAtIso,
  };
}

// Firestore projections matter. Filtering full game documents in memory would
// retrieve every protected grade even on an ordinary sandbox or counts run.
export async function readPredictors(db, mode, openerResolution) {
  const games = db.collection('mlb_games');
  const query = mode === 'sandbox' ? games.where('date', '<=', SANDBOX_END) :
    games.where('date', '>=', mode === 'f4b' ? F4B_START : F2_START).where('date', '<=', SCORING_END);
  const snap = await query.select('tenantId', 'date', 'status', 'gameType', 'scheduledFirstPitch',
    't2hPick.evGradeable', 't2hPick.capturedAtIso', 't2hPick.line', 't2hPick.side',
    'openerPick.capturedAtIso', 'openerPick.side', 'pitcherChangedBeforeT2h').get();
  const excluded = {not_final: 0, not_ev_gradeable: 0};
  const eligible = [];
  for (const d of snap.docs) {
    const g = d.data();
    if (g.tenantId !== 'FqhckqMaorJMAQ6B29mP' || !/^\d{4}-\d{2}-\d{2}$/.test(g.date) ||
        outsideWindow(g.date, mode)) {
      throw new Error('Unexpected tenant or game date. Refusing to score.');
    }
    if (g.status !== 'final') { excluded.not_final++; continue; }
    if (g.t2hPick?.evGradeable !== true) { excluded.not_ev_gradeable++; continue; }
    eligible.push({ref: d.ref, g});
  }
  const records = [];
  const unresolved = {t2h_snapshot: 0, t2h_consensus: 0, opener: 0};
  for (let i = 0; i < eligible.length; i += 30) {
    const group = eligible.slice(i, i + 30);
    const snaps = await db.collection('mlb_line_snapshots').where('gameId', 'in', group.map(({ref}) => ref.id))
      .select('gameId', 'capturedAtIso', 'minutesToFirstPitch', 'preGame', 'consensus',
        ...(mode === 'counts' ? ['books'] : [])).get();
    const byGame = new Map(group.map(({ref}) => [ref.id, []]));
    for (const d of snaps.docs) {
      const s = d.data();
      byGame.get(s.gameId).push(s);
    }
    for (const {ref, g} of group) {
      const r = predictors(g, byGame.get(ref.id), openerResolution);
      if (r.error) { unresolved[r.error]++; continue; }
      records.push({...r, ref, capture: g.t2hPick.capturedAtIso});
    }
  }
  console.log(`eligible: ${eligible.length} | excluded within window: ${JSON.stringify(excluded)}`);
  console.log(`resolvable: ${records.length} | unresolved: ${JSON.stringify(unresolved)}`);
  if (records.length !== eligible.length && openerResolution !== 'pick-record') {
    throw new Error('Resolve missing predictors before reading grades.');
  }
  return records;
}

// Illustrative Wilson hurdle only. The registered gates still use graded
// selections and their own prices after the authorised one-shot evaluation.
export function priceScenario(selected, n) {
  if (!selected.length) return null;
  if (selected.some((r) => !Number.isFinite(r.worstQuote) || r.worstQuote <= 1)) {
    throw new Error('Missing same-line quote. Cannot estimate the price hurdle.');
  }
  const mean = selected.reduce((sum, r) => sum + r.worstQuote, 0) / selected.length;
  const hurdle = Math.max(BREAKEVEN_110, 1 / mean);
  let wins = Math.ceil(n * hurdle);
  while (wins <= n && wilson(wins, n).lo <= hurdle) wins++;
  return {mean, hurdle, wins: wins <= n ? wins : null};
}

export function reportCounts(records) {
  const later = records.filter((r) => r.date >= F4B_START);
  for (const [name, population, filter] of [['F2_pmove', records, FILTERS.F2_pmove], ['F4b_conf', later, f4b]]) {
    const selected = population.filter(filter);
    const dates = new Set(population.map((r) => r.date));
    console.log(`${name}: ${selected.length}/${population.length} (${pct(population.length ? selected.length / population.length : null)}), ` +
      `${dates.size} dates with eligible games, ${selected.filter((r) => r.lineChanged).length} changed totals, ` +
      `${population.filter((r) => r.sameCapture).length} openers first observed at T-2h`);
    console.log(`  Opposite to total movement: ${selected.filter((r) => r.probabilityOpposesMove).length} probability changes, ` +
      `${selected.filter((r) => r.sideOpposesMove).length} T-2h sides`);
    const scenario = priceScenario(selected, 250);
    if (scenario) {
      const needed = scenario.wins == null ? 'unreachable' : `${scenario.wins} wins (${pct(scenario.wins / 250)})`;
      console.log(`  Planning only, all selections before push exclusions: mean worst quote ${scenario.mean.toFixed(5)}, ` +
        `estimated break-even ${(100 * scenario.hurdle).toFixed(2)}%, Wilson hurdle at 250 graded: ${needed}`);
    }
    for (const [type, label] of [['S', 'Spring training'], ['E', 'Exhibition'], [null, 'Type unrecorded']]) {
      const games = population.filter((r) => r.gameType === type);
      console.log(`  ${label} (included): ${games.filter(filter).length} selected / ${games.length} eligible`);
    }
  }
  console.log(`Common selections: ${later.filter((r) => f4b(r) && FILTERS.F2_pmove(r)).length}. No outcomes queried.`);
}

// A confirmed F4b run must never re-score F2 or its exploratory filters.
export async function loadGrades(db, records, mode) {
  if (!['sandbox', 'f2', 'f4b'].includes(mode)) throw new Error('This mode cannot load outcomes.');
  if (records.some((r) => !r.date || outsideWindow(r.date, mode))) throw new Error('Game outside scoring window.');
  const selected = mode === 'f4b' ? records.filter(f4b) : records;
  for (let i = 0; i < selected.length; i += 100) {
    const group = selected.slice(i, i + 100);
    const docs = await db.getAll(...group.map((r) => r.ref), {fieldMask: [
      'date', 'status', 't2hPick.capturedAtIso', 't2hPick.evGradeable', 't2hPick.push', 't2hPick.correct', 't2hPick.ev',
    ]});
    for (const [j, d] of docs.entries()) {
      const r = group[j];
      const g = d.data();
      const t = g?.t2hPick;
      if (d.id !== r.ref.id || g?.date !== r.date || g.status !== 'final' || t?.evGradeable !== true ||
          t.capturedAtIso !== r.capture || t.ev?.stakeUnits !== 1) throw new Error('Grade missing or changed during evaluation.');
      const {worst, consensus, best} = t.ev;
      Object.assign(r, {
        push: t.push, correct: t.correct,
        pnl: {worst: worst?.pnlUnits, cons: consensus?.pnlUnits, best: best?.pnlUnits},
        dec: {worst: worst?.priceDecimal, cons: consensus?.priceDecimal, best: best?.priceDecimal},
      });
    }
  }
  // Validate the full requested sample before printing any result.
  aggregate(selected);
}

async function main() {
  const {mode, openerResolution = 'earliest-prepitch', splitDate} = options(process.argv.slice(2));
  if (mode === 'self-test') return selfTest();
  const admin = createRequire(import.meta.url)('firebase-admin');
  admin.initializeApp({projectId: process.env.MLB_PROJECT_ID || 'stea-775cd'});
  const db = admin.firestore();
  try {
    console.log(`window: ${mode} | opener resolution: ${openerResolution}`);
    const records = await readPredictors(db, mode, openerResolution);
    if (mode === 'counts') return reportCounts(records);
    if (mode !== 'sandbox') console.log('*** THIS RUN SPENDS THE FORWARD TEST. Results go verbatim into MLB_BET_SELECTION_FINDINGS.md. ***');
    await loadGrades(db, records, mode);
    reportScores(records, mode, splitDate);
  } finally {
    await db.terminate();
  }
}

function reportScores(records, mode, splitDate) {
  const primary = mode === 'f4b' ? 'F4b_conf' : 'F2_pmove';
  const filters = mode === 'f4b' ? {F4b_conf: f4b} : FILTERS;
  console.log('\n--- correct-side accuracy, T-2h pick (breakeven 52.4% at -110) ---');
  console.log('filter | selected | graded | pushes | win% | 95% CI (Wilson) | selectivity');
  const selections = {};
  for (const [name, fn] of Object.entries(filters)) {
    const sel = records.filter(fn);
    selections[name] = sel;
    const a = aggregate(sel);
    console.log(`${name} | ${a.selected} | ${a.graded} | ${a.pushes} | ${pct(a.winRate)} | ${ciStr(a.ci)} | ${pct(records.length ? a.selected / records.length : null)}`);
  }

  console.log('\n--- realized P&L, flat 1u, real prices after vig ---');
  console.log('filter | bets | worst | consensus | best | mean dec (cons) | ROI% (cons)');
  for (const [name, sel] of Object.entries(selections)) {
    const a = aggregate(sel);
    console.log(`${name} | ${a.selected} | ${a.pnl.worst > 0 ? '+' : ''}${a.pnl.worst} | ${a.pnl.cons > 0 ? '+' : ''}${a.pnl.cons} | ${a.pnl.best > 0 ? '+' : ''}${a.pnl.best} | ${a.meanDec.cons ? a.meanDec.cons.toFixed(3) : 'n/a'} | ${a.roiConsPct}`);
  }

  // Split-table semantics match the published 2026-09-10 table: n is the GRADED
  // count, and with --split-date D, H1 is games strictly before D (the published
  // "split date 2026-08-04" assigned 08-04 itself to H2).
  console.log(`\n--- stability split${splitDate ? ` (fixed date ${splitDate}, H1 < date)` : ' (equal halves by date order)'} ---`);
  console.log('filter | H1 n(graded) | H1 win% | H1 pnl(cons) | H2 n(graded) | H2 win% | H2 pnl(cons) | H1 / H2 Wilson 95% CI | H1 / H2 pnl(worst)');
  for (const [name, sel] of Object.entries(selections)) {
    const ordered = sel.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
    let h1; let h2;
    if (splitDate) { h1 = ordered.filter((s) => s.date < splitDate); h2 = ordered.filter((s) => s.date >= splitDate); } else {
      const mid = Math.floor(ordered.length / 2);
      h1 = ordered.slice(0, mid); h2 = ordered.slice(mid);
    }
    const [a1, a2] = [aggregate(h1), aggregate(h2)];
    console.log(`${name} | ${a1.graded} | ${pct(a1.winRate)} | ${a1.pnl.cons} | ${a2.graded} | ${pct(a2.winRate)} | ${a2.pnl.cons}` +
      ` | ${ciStr(a1.ci)} / ${ciStr(a2.ci)} | ${a1.pnl.worst} / ${a2.pnl.worst}`);
  }

  // Primary with/without early first pitches (registration 2026-09-26 note).
  const primarySel = selections[primary] || [];
  console.log(`\n--- ${primary}: first-pitch composition (registration 2026-09-26 note) ---`);
  for (const [label, subset] of [
    ['all', primarySel],
    ['first pitch >= 14:00 ET', primarySel.filter((s) => s.earlyPitch === false)],
    ['first pitch < 14:00 ET', primarySel.filter((s) => s.earlyPitch === true)],
    ['first pitch time unknown', primarySel.filter((s) => s.earlyPitch == null)],
  ]) {
    const a = aggregate(subset);
    console.log(`${label}: n=${a.selected}, graded=${a.graded}, win% ${pct(a.winRate)}, CI ${ciStr(a.ci)}, pnl(cons) ${a.pnl.cons}`);
  }

  if (mode !== 'sandbox') {
    console.log(`\n=== GATE EVALUATION — ${primary} (ONE-SHOT, now spent) ===`);
    const res = evaluateGates(primarySel);
    console.log(`breakeven (max of 52.38% and 1/mean worst dec): ${pct(res.breakeven)}`);
    if (res.gates) {
      for (const [k, v] of Object.entries(res.gates)) console.log(`${k}: ${v ? 'PASS' : 'FAIL'}`);
      console.log(`\nVERDICT: ${res.pass ? 'ALL FIVE GATES PASS — a staking DISCUSSION may begin (spec §6); nothing is authorised by this output.' : 'DO NOT BET — at least one gate failed. Per spec §7 this is a successful result.'}`);
    } else {
      console.log(`VERDICT: DO NOT BET — ${res.reason}.`);
    }
    console.log('Paste this output verbatim into MLB_BET_SELECTION_FINDINGS.md with the run date.');
  } else {
    console.log('\nNo gate evaluated (sandbox is permanently gate-ineligible, registration §1).');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => { console.error(err); process.exitCode = 1; });
}
