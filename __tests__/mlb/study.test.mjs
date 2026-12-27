import test from 'node:test';
import assert from 'node:assert/strict';
import {aggregate, evaluateGates, loadGrades, options, predictors, priceScenario, readPredictors, wilson} from '../../scripts/mlb-evaluate-gates.mjs';
import {sandboxDates, studyView} from '../../src/app/apps/stea/mlb/study.mjs';

test('viewer shows only the 30 sandbox dates and pairs only two settled picks', () => {
  assert.equal(sandboxDates.length, 30);
  assert.equal(sandboxDates[0], '2026-07-18');
  assert.equal(sandboxDates.at(-1), '2026-08-16');
  const pick = {side: 'over', correct: true, push: false};
  const game = {date: '2026-08-16', status: 'final', openerPick: pick, t2hPick: pick};
  const view = studyView([
    game, {...game, t2hPick: {...pick, correct: null, push: true}},
    {...game, openerPick: null, t2hPick: null}, {...game, date: '2026-07-17'},
    {...game, date: '2026-08-17', get t2hPick() { throw new Error('protected'); }},
    {status: 'Preview', gamePk: 2, opener: {}, scheduledFirstPitch: '2027-04-02T12:00:00Z'},
    {status: 'Preview', gamePk: 3, opener: {}, scheduledFirstPitch: '2027-03-20T12:00:00Z'},
  ], Date.parse('2027-04-02'));
  assert.equal(view.pickGraded.length, 2);
  assert.equal(view.excludedCount, 1);
  assert.equal(view.summary.paired, 1);
  assert.equal(view.summary.openerGraded, 2);
  assert.equal(view.summary.t2hGraded, 1);
  assert.deepEqual(view.upcoming.map((g) => g.gamePk), [2]);
});

test('counts, sandbox reproduction and one-shot flags cannot be mixed', () => {
  assert.equal(options([]).mode, 'sandbox');
  assert.equal(options(['--counts-only']).mode, 'counts');
  const flags = ['--evaluate-gate', 'f2', '--i-understand-one-shot', '--confirm', 'SPEND THE F2 FORWARD TEST'];
  assert.equal(options(flags, '2027-09-28').mode, 'f2');
  for (const extra of [['--counts-only'], ['--split-date', '2026-08-04'], ['--opener-resolution', 'pick-record'],
    ['--evaluate-gate', 'f4b'], ['--unknown']]) assert.throws(() => options([...flags, ...extra], '2027-09-28'));
  assert.throws(() => options(['--evaluate-gate'], '2027-09-28'));
  assert.throws(() => options(flags.slice(0, 2), '2027-09-28'));
  assert.throws(() => options([...flags.slice(0, -1), 'SPEND THE F4B FORWARD TEST'], '2027-09-28'));
});

test('neither primary can be scored before the locked cutoff has settled', () => {
  for (const id of ['f2', 'f4b']) {
    const flags = ['--evaluate-gate', id, '--i-understand-one-shot', '--confirm', `SPEND THE ${id.toUpperCase()} FORWARD TEST`];
    for (const day of ['2026-12-27', '2027-09-26', '2027-09-27']) {
      assert.throws(() => options(flags, day), /opens on 2027-09-28.*Nothing was read/);
    }
    assert.equal(options(flags, '2027-09-28').mode, id);
  }
  assert.equal(options([], '2026-12-27').mode, 'sandbox');
  assert.equal(options(['--counts-only'], '2026-12-27').mode, 'counts');
});

test('games after 26 September 2027 are never queried, counted or graded', async () => {
  const forward = (date) => {
    const conditions = [];
    const query = {
      where(...c) { conditions.push(c); return this; }, select() { return this; },
      get: async () => ({docs: date ? [{ref: {id: '1'}, data: () => ({...game, status: 'Preview', date})}] : []}),
    };
    return {conditions, db: {collection: () => query}};
  };
  for (const [mode, start] of [['counts', '2026-08-17'], ['f2', '2026-08-17'], ['f4b', '2026-09-11']]) {
    const empty = forward();
    await readPredictors(empty.db, mode);
    assert.deepEqual(empty.conditions, [['date', '>=', start], ['date', '<=', '2027-09-26']]);
    await readPredictors(forward('2027-09-26').db, mode);
    await assert.rejects(readPredictors(forward('2027-09-27').db, mode), /Unexpected tenant or game date/);
  }
  const db = {getAll: () => assert.fail('no outcome read expected')};
  for (const mode of ['f2', 'f4b']) {
    await assert.rejects(loadGrades(db, [{date: '2027-09-27', conf: 0.03}], mode), /outside scoring window/);
  }
});

const t2h = {capturedAtIso: '2026-09-11T15:00:00Z', minutesToFirstPitch: 120,
  consensus: {overDec: 1.80, underDec: 2.02, line: 9}};
const open = {capturedAtIso: '2026-09-11T11:00:00Z', minutesToFirstPitch: 360,
  consensus: {overDec: 1.91, underDec: 1.91, line: 8.5}};
const game = {date: '2026-09-11', status: 'final', tenantId: 'FqhckqMaorJMAQ6B29mP',
  scheduledFirstPitch: '2026-09-11T17:00:00Z',
  t2hPick: {side: 'over', line: 9, evGradeable: true, capturedAtIso: t2h.capturedAtIso}};

test('even openers count for F2, never F1. T-2h must be exact, unique and in-window', () => {
  const r = predictors(game, [t2h, open]);
  assert.ok(r.deltaP >= 0.0274);
  assert.equal(r.conf, r.deltaP);
  assert.equal(r.sidesDiffer, false);
  assert.equal(r.earlyPitch, true);
  assert.equal(r.lineChanged, true);
  assert.equal(predictors(game, [open, t2h], 'pick-record').error, 'opener');
  assert.equal(predictors(game, [open, {...t2h, minutesToFirstPitch: 141}]).error, 't2h_snapshot');
  assert.equal(predictors(game, [open, t2h, t2h]).error, 't2h_snapshot');
  assert.equal(predictors(game, [open, {...t2h, preGame: false}]).error, 't2h_snapshot');
  assert.equal(predictors(game, [open, {...t2h, capturedAtIso: open.capturedAtIso}]).error, 't2h_snapshot');
});

test('counts project predictors only and sandbox query is bounded before get()', async () => {
  const queries = [];
  const db = {collection: (name) => ({
    where(...conditions) { queries.push([name, ...conditions]); return this; },
    select(...fields) {
      for (const field of fields) assert.doesNotMatch(field, /correct|push|pnl|finalTotal|\.ev$|^t2hPick$|^openerPick$/i);
      return this;
    },
    async get() {
      if (name === 'mlb_line_snapshots') return {docs: [t2h, open].map((s) => ({data: () => ({...s, gameId: '123'})}))};
      return {docs: queries.at(-1)[3] === '2026-08-16' ? [] : [{ref: {id: '123'}, data: () => game}]};
    },
  })};
  const rows = await readPredictors(db, 'counts');
  assert.equal(rows.length, 1);
  assert.deepEqual(queries[0], ['mlb_games', 'date', '>=', '2026-08-17']);
  await readPredictors(db, 'sandbox');
  assert.deepEqual(queries.at(-1), ['mlb_games', 'date', '<=', '2026-08-16']);
});

test('F4b loads only its own qualifying games, including the exact threshold', async () => {
  const rows = [0.02219, 0.0222].map((conf, i) => ({conf, ref: {id: String(i)}, date: game.date, capture: t2h.capturedAtIso}));
  const price = {pnlUnits: -1, priceDecimal: 1.91};
  const db = {getAll: async (...args) => {
    assert.deepEqual(args.slice(0, -1), [{id: '1'}]);
    return [{id: '1', data: () => ({...game, t2hPick: {...game.t2hPick, push: false, correct: false,
      ev: {stakeUnits: 1, best: price, worst: price, consensus: price}}})}];
  }};
  await loadGrades(db, rows, 'f4b');
  assert.equal(rows[0].correct, undefined);
  assert.equal(rows[1].correct, false);
});

test('no partial verdict on a missing, non-real or inconsistent price or grade', () => {
  const r = {push: false, correct: true, dec: {best: 2, worst: 2, cons: 2}, pnl: {best: 1, worst: 1, cons: 1}};
  for (const invalid of [{push: null}, {correct: null}, {pnl: {...r.pnl, cons: null}}, {pnl: {...r.pnl, worst: 0}},
    {dec: {...r.dec, worst: NaN}}, {dec: {...r.dec, best: 1}}]) {
    assert.throws(() => aggregate([{...r, ...invalid}]));
  }
  assert.equal(evaluateGates([]).pass, false);
  assert.equal(evaluateGates([{...r, push: true, correct: null, pnl: {best: 0, worst: 0, cons: 0}}]).pass, false);
});

test('Wilson sample gate is a bound, not a count milestone', () => {
  assert.ok(wilson(146, 250).lo < 110 / 210);
  assert.ok(wilson(147, 250).lo > 110 / 210);
  assert.ok(wilson(770, 1400).lo > 110 / 210);
  assert.ok(wilson(770, 1400).lo < 1 / 1.85);
});

test('direction of a probability change is distinct from the side chosen at the new total', () => {
  const higher = {...t2h, consensus: {line: 9, overDec: 2.02, underDec: 1.8}, books: {
    a: {line: 9, over: 2, under: 1.83}, b: {line: 9, over: 2, under: 1.77}, c: {line: 8.5, under: 1.5},
  }};
  const under = {...game, t2hPick: {...game.t2hPick, side: 'under'}};
  const against = predictors(under, [open, higher]);
  assert.equal(against.probabilityOpposesMove, true);
  assert.equal(against.sideOpposesMove, true);
  assert.equal(against.worstQuote, 1.77);
  const downButStillOver = predictors(game, [{...open, consensus: {line: 8.5, overDec: 1.6, underDec: 2.3}}, t2h]);
  assert.equal(downButStillOver.probabilityOpposesMove, true);
  assert.equal(downButStillOver.sideOpposesMove, false);
  const flat = predictors(under, [{...open, consensus: {...open.consensus, line: 9}}, higher]);
  assert.equal(flat.sideOpposesMove, false);
  assert.equal(flat.probabilityOpposesMove, false);
});

test('price scenarios use every selected quote without reading a grade', () => {
  const f2 = [{worstQuote: 1.81637, get push() { throw new Error('protected'); }}];
  assert.equal(priceScenario(f2, 250).wins, 154);
  assert.equal(priceScenario(f2, 600).wins, 355);
  assert.equal(priceScenario([{worstQuote: 1.78609}], 250).wins, 156);
  assert.equal(priceScenario([{worstQuote: 2}], 250).wins, 147);
  assert.equal(priceScenario([], 250), null);
  assert.throws(() => priceScenario([...f2, {worstQuote: null}], 250), /missing same-line quote/i);
});

test('prices that round to the displayed F4b cutoff stay below the exact threshold', async () => {
  const rows = ['over', 'under'].map((side) => {
    const consensus = {line: 9, overDec: side === 'over' ? 1.83 : 2, underDec: side === 'over' ? 2 : 1.83};
    const r = predictors({...game, t2hPick: {...game.t2hPick, side}}, [open, {...t2h, consensus}]);
    assert.equal(r.conf.toFixed(4), '0.0222');
    assert.ok(r.conf < 0.0222);
    return r;
  });
  const db = {getAll: () => assert.fail('no outcome read expected')};
  await loadGrades(db, rows, 'f4b');
  await assert.rejects(loadGrades(db, rows, 'counts'), /cannot load outcomes/);
  await assert.rejects(loadGrades(db, rows, 'sandbox'), /outside scoring window/);
});
