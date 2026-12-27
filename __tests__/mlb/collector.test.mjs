import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import service from '../../functions/mlb/service.js';

const admin = createRequire(new URL('../../functions/mlb/service.js', import.meta.url))('firebase-admin');
const start = '2027-04-03T18:00:00Z';
const fixture = (gamePk = 1, gameDate = start) => ({
  gamePk, gameDate, status: {abstractGameState: 'Preview'},
  teams: {home: {team: {name: 'Home'}, probablePitcher: {id: 2, fullName: 'Starter'}}, away: {team: {name: 'Away'}}},
});
const odds = (underLine = 8.5) => ({
  home_team: 'Home', away_team: 'Away', commence_time: start,
  bookmakers: [{key: 'a', markets: [{key: 'totals', outcomes: [
    {name: 'Over', point: 8.5, price: 1.81}, {name: 'Under', point: underLine, price: 2.02},
  ]}]}],
});
const meta = 'mlb_meta/collector';
const game = 'mlb_games/1';
const day = '2027-04-03';

// Hermetic fake. No initialized Firebase app, network request or production key.
function collector(t, counters = {}, at = '2027-04-03T16:00:00Z') {
  t.mock.timers.enable({apis: ['Date'], now: Date.parse(at)});
  const docs = new Map([[meta, {day, ...counters}]]);
  const state = {docs, games: [fixture()], odds: [odds()], calls: 0, remaining: 100, status: 200};
  const batch = {
    get: (ref) => ref.get(),
    getAll: (...refs) => Promise.all(refs.map((ref) => ref.get())),
    set: (ref, value) => ref.set(value),
    create(ref, value) { assert.ok(!docs.has(ref.path)); ref.set(value); },
    commit: async () => {},
  };
  let queue = Promise.resolve();
  let counter = 0;
  const db = {
    batch: () => batch,
    runTransaction(fn) { queue = queue.then(() => fn(batch)); return queue; },
    collection(name) {
      return {
        doc(id = ++counter) {
          const path = name + '/' + id;
          return {
            path,
            get: async () => ({exists: docs.has(path), data: () => structuredClone(docs.get(path))}),
            set(data) { docs.set(path, {...docs.get(path), ...structuredClone(data)}); },
          };
        },
        where(key, op, value) {
          assert.equal(op, '==');
          return {get: async () => ({docs: [...docs].filter(([k, v]) => k.startsWith(name + '/') && v[key] === value)
            .map(([, v]) => ({data: () => structuredClone(v)}))})};
        },
      };
    },
  };
  const firestore = Object.assign(() => db, {FieldValue: {serverTimestamp: () => Date.now()}});
  t.mock.getter(Object.getPrototypeOf(admin), 'firestore', () => firestore);
  const old = process.env.MLB_ODDS_API_KEY;
  process.env.MLB_ODDS_API_KEY = 'offline-test';
  t.after(() => {
    if (old === undefined) delete process.env.MLB_ODDS_API_KEY;
    else process.env.MLB_ODDS_API_KEY = old;
  });
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url.startsWith('https://statsapi.mlb.com/')) {
      if (state.scheduleError) return new Response('failed', {status: 503});
      return Response.json({dates: [{games: state.games}]});
    }
    assert.match(url, /apiKey=offline-test/);
    state.calls++;
    const headers = state.remaining == null ? {} : {'x-requests-remaining': String(state.remaining)};
    return Response.json(state.odds, {headers, status: state.status});
  });
  return state;
}

test('doubleheaders require unique exact first pitch, series respect the NY date', () => {
  const event = service.consensusTotals(odds());
  const first = fixture();
  const second = fixture(2, '2027-04-04T00:00:00Z');
  const third = fixture(3, '2027-04-04T18:00:00Z');
  assert.equal(service.matchSchedule([first, second, third], event), first);
  assert.equal(service.matchSchedule([first, second], {...event, commenceTime: second.gameDate}), second);
  assert.equal(service.matchSchedule([first, second], {...event, commenceTime: '2027-04-03T19:00:00Z'}), null);
  assert.equal(service.matchSchedule([first, fixture(4)], event), null);
  assert.equal(service.matchSchedule([first], {...event, commenceTime: null}), null);
});

test('reject mismatched or malformed quotes and never grade a price at a different total', () => {
  assert.equal(service.consensusTotals(odds(9)), null);
  for (const price of [null, 0, 1, 1.001, '1.9', NaN]) {
    const event = odds();
    event.bookmakers[0].markets[0].outcomes[1].price = price;
    assert.equal(service.consensusTotals(event), null);
  }
  const quote = service.consensusTotals(odds());
  const pick = service.buildPick(quote, 9);
  assert.equal(service.buildPickEv(quote, {...pick, line: 9}), null);
  assert.equal(service.buildPickEv(quote, pick).worst.pnlUnits, 0.81);
});

test('only valid pregame snapshots qualify, with inclusive 100–140 and earlier tie break', () => {
  const snap = (m) => ({minutesToFirstPitch: m, capturedAtIso: new Date(Date.parse(start) - m * 60000).toISOString(),
    consensus: {line: 9, overDec: 1.9, underDec: 1.9}});
  const picks = service.pickSnapshots([snap(100), snap(-1), snap(140), snap(99), snap(141), {...snap(0), preGame: false}]);
  assert.equal(picks.openerSnap.minutesToFirstPitch, 141);
  assert.equal(picks.closeSnap.minutesToFirstPitch, 99);
  assert.equal(picks.t2hSnap.minutesToFirstPitch, 140);
  assert.equal(service.pickSnapshots([snap(100)]).t2hSnap.minutesToFirstPitch, 100);
  assert.equal(service.pickSnapshots([snap(99), snap(141)]).t2hSnap, null);
  assert.equal(service.buildPick(picks.t2hSnap, 10), null);
});

test('no schedule means no credit, malformed schedule reports an error', async (t) => {
  const state = collector(t);
  state.games = [];
  assert.equal((await service.snapshotLinesImpl()).skipped, 'no-games');
  state.games = [fixture(null)];
  assert.equal((await service.snapshotLinesImpl()).skipped, 'schedule-fetch-failed');
  assert.match(state.docs.get(meta).lastError, /identity/);
  assert.equal(state.calls, 0);
});

test('reserve before spending, retain paid response at threshold, allow close to detect refill', async (t) => {
  const s = collector(t, {requestsRemaining: 50});
  s.remaining = 49;
  assert.equal((await service.snapshotLinesImpl()).written, 1);
  for (const trigger of ['cron', 'burst:material_event', 'cron:t2h']) {
    assert.equal((await service.snapshotLinesImpl({trigger})).throttled, true);
  }
  assert.equal(s.calls, 1);
  s.remaining = 499;
  await service.snapshotLinesImpl({trigger: 'cron:close'});
  assert.equal(s.docs.get(meta).requestsRemaining, 499);
  assert.equal(s.docs.get(meta).oddsCalls, 2);
  assert.equal(s.docs.get(game).t2hSnapshotTaken, true);
  assert.equal((await service.t2hCheckImpl()).skipped, 'no-game-in-t2h-window');
  assert.equal(s.calls, 2);
});

test('concurrent bursts respect the cap and simultaneous snapshots cannot replace the opener', async (t) => {
  const s = collector(t, {burstsUsed: 2});
  const burst = () => service.snapshotLinesImpl({trigger: 'burst:material_event'});
  const results = await Promise.all([burst(), burst(), service.snapshotLinesImpl()]);
  assert.equal(results.filter((v) => v.skipped === 'burst-cap-reached').length, 1);
  assert.equal(s.calls, 2);
  assert.equal(s.docs.get(meta).burstsUsed, 3);
  assert.equal(s.docs.get(meta).oddsCalls, 2);
  assert.equal(results.filter((v) => v.written === 1).length, 1);
  assert.equal([...s.docs.keys()].filter((k) => k.startsWith('mlb_line_snapshots/')).length, 1);
});

test('no fabricated zero credits, and no second call on permanent 4xx errors', async (t) => {
  const s = collector(t);
  s.remaining = null;
  await service.snapshotLinesImpl();
  assert.equal(s.docs.get(meta).requestsRemaining, undefined);
  s.status = 401;
  assert.equal((await service.snapshotLinesImpl()).skipped, 'odds-fetch-failed');
  assert.equal(s.calls, 2);
  s.status = 503;
  await service.snapshotLinesImpl();
  assert.equal(s.calls, 4);
  assert.equal(s.docs.get(meta).oddsCalls, 4);
});

test('no live-only opener, close or grade at or just after first pitch', async (t) => {
  const s = collector(t, {}, start);
  await service.snapshotLinesImpl();
  t.mock.timers.tick(15000);
  s.games[0].status.abstractGameState = 'Final';
  s.games[0].teams.home.score = 6;
  s.games[0].teams.away.score = 3;
  assert.equal(s.docs.get(game).opener, undefined);
  await service.finalizeDayImpl();
  const g = s.docs.get(game);
  assert.equal(g.close, null);
  assert.equal(g.openerPick, null);
  assert.equal(g.moveSummary, null);
  assert.equal(s.docs.get(meta).oddsCalls, 1);
});

test('two odds events mapped to one MLB game are both rejected', async (t) => {
  const s = collector(t);
  s.odds.push(odds());
  assert.equal((await service.snapshotLinesImpl()).rejected, 2);
  assert.equal(s.docs.has(game), false);
});

test('first announcement is tracked without a change event or burst, then a replacement spends one', async (t) => {
  const s = collector(t, {}, '2027-04-03T14:00:00Z');
  const away = s.games[0].teams.away;
  await service.snapshotLinesImpl();
  await service.pollGameDataImpl();
  away.probablePitcher = {id: 3, fullName: 'First starter'};
  t.mock.timers.tick(3600000);
  const announcement = await service.pollGameDataImpl();
  assert.equal(announcement.events, 0);
  assert.equal(announcement.burst, null);
  assert.equal(s.docs.get(game).tracking.pitchers.away.id, 3);
  assert.equal(s.docs.get(meta).burstsUsed, 0);
  assert.equal(s.calls, 1);
  t.mock.timers.tick(3600000);
  await service.t2hCheckImpl();
  t.mock.timers.tick(1800000);
  away.probablePitcher = {id: 4, fullName: 'Late replacement'};
  const replacement = await service.pollGameDataImpl();
  assert.equal(replacement.events, 1);
  assert.equal(replacement.burst.written, 1);
  assert.equal((await service.pollGameDataImpl()).events, 0);
  assert.equal(s.docs.get(meta).burstsUsed, 1);
  const events = [...s.docs.values()].filter((v) => v.type === 'pitcher_change');
  assert.equal(events.length, 1);
  assert.equal(events[0].payload.old.id, 3);
  assert.equal(events[0].payload.new.id, 4);
  s.games[0].status.abstractGameState = 'Final';
  s.games[0].teams.home.score = 5;
  away.score = 1;
  await service.finalizeDayImpl();
  const final = s.docs.get(game);
  assert.equal(final.pitchersAtOpener.away, null);
  assert.equal(final.pitchersAtT2h.away.id, 3);
  assert.equal(final.pitcherChangedBeforeT2h, false);
});

test('scratch followed by a new starter is one material event and one burst', async (t) => {
  const s = collector(t, {}, '2027-04-03T14:00:00Z');
  await service.snapshotLinesImpl();
  t.mock.timers.tick(1800000);
  s.games[0].teams.home.probablePitcher = null;
  assert.equal((await service.pollGameDataImpl()).events, 1);
  assert.equal((await service.pollGameDataImpl()).events, 0);
  s.games[0].teams.home.probablePitcher = {id: 4, fullName: 'New starter'};
  t.mock.timers.tick(1800000);
  assert.equal((await service.pollGameDataImpl()).events, 0);
  assert.equal(s.docs.get(meta).burstsUsed, 1);
  t.mock.timers.tick(3600000);
  await service.t2hCheckImpl();
  s.games[0].status.abstractGameState = 'Final';
  s.games[0].teams.home.score = 2;
  s.games[0].teams.away.score = 1;
  await service.finalizeDayImpl();
  assert.equal(s.docs.get(game).pitchersAtT2h.home.id, 4);
  assert.equal(s.docs.get(game).pitcherChangedBeforeT2h, true);
});

test('legacy F3 snapshots replay only changes observed before the selected capture', async (t) => {
  const s = collector(t, {burstsUsed: 3}, '2027-04-03T14:00:00Z');
  const home = s.games[0].teams.home;
  await service.snapshotLinesImpl();
  t.mock.timers.tick(3600000);
  home.probablePitcher = {id: 3, fullName: 'Pre-capture replacement'};
  await service.pollGameDataImpl();
  t.mock.timers.tick(3600000);
  await service.t2hCheckImpl();
  const legacy = [...s.docs.values()].find((d) => d.minutesToFirstPitch === 120);
  delete legacy.pitchers;
  t.mock.timers.tick(1800000);
  home.probablePitcher = {id: 4, fullName: 'Post-capture replacement'};
  await service.pollGameDataImpl();
  s.games[0].status.abstractGameState = 'Final';
  home.score = 3;
  s.games[0].teams.away.score = 2;
  await service.finalizeDayImpl();
  const final = s.docs.get(game);
  assert.equal(final.pitchersAtOpener.home.id, 2);
  assert.equal(final.pitchersAtT2h.home.id, 3);
  assert.equal(final.pitcherChangedBeforeT2h, true);
});

test('poll tracks starter changes independently of latest odds, once even at burst cap', async (t) => {
  const s = collector(t, {burstsUsed: 3});
  await service.snapshotLinesImpl();
  s.games[0].teams.home.probablePitcher = {id: 3, fullName: 'Replacement'};
  t.mock.timers.tick(60000);
  await service.snapshotLinesImpl();
  assert.equal((await service.pollGameDataImpl()).events, 1);
  assert.equal((await service.pollGameDataImpl()).events, 0);
  assert.equal(s.docs.get(game).opener.pitchers.home.id, 2);
  assert.equal(s.docs.get(game).probablePitchers.home.id, 3);
  assert.equal(s.calls, 2);
});

test('finalizer surfaces an API failure and recovers without losing the prior counters', async (t) => {
  const s = collector(t, {oddsCalls: 4, burstsUsed: 2});
  s.scheduleError = true;
  await service.finalizeDayImpl();
  assert.match(s.docs.get(meta).lastFinalizeError, /503/);
  s.scheduleError = false;
  await service.finalizeDayImpl();
  assert.equal(s.docs.get(meta).lastFinalizeError, null);
  assert.equal(s.docs.get(meta).burstsUsed, 2);
});

for (const gameType of ['S', 'E', 'R', 'W']) {
  test(`MLB type ${gameType} stays in the study from capture to final`, async (t) => {
    const s = collector(t);
    const fixture = s.games[0];
    fixture.gameType = gameType;
    const result = await service.snapshotLinesImpl();
    assert.equal(result.written, 1);
    assert.equal(s.docs.get(game).gameType, gameType);
    fixture.status.abstractGameState = 'Live';
    t.mock.timers.tick(2 * 3600000 + 15000);
    s.odds[0].bookmakers[0].markets[0].outcomes.forEach((o) => { o.point = 11; });
    await service.snapshotLinesImpl();
    fixture.status.abstractGameState = 'Final';
    fixture.teams.home.score = 6;
    fixture.teams.away.score = 3;
    t.mock.timers.tick(14 * 3600000);
    await service.finalizeDayImpl();
    const final = s.docs.get(game);
    assert.equal(final.gameType, gameType);
    assert.equal(final.status, 'final');
    assert.equal(final.t2hPick.evGradeable, true);
    assert.equal(final.close.line, 8.5);
    assert.equal(final.latest.line, 11);
    assert.equal(final.openerPick.line, 8.5);
    assert.equal(final.t2hPick.ev.consensus.pnlUnits, 0.81);
    assert.equal(s.docs.get(meta).oddsCalls, 0);
  });
}

test('MLB cancellation with abstract status Final and placeholder scores cannot be graded', async (t) => {
  const s = collector(t);
  await service.snapshotLinesImpl();
  s.games[0].status = {abstractGameState: 'Final', detailedState: 'Cancelled'};
  s.games[0].teams.home.score = 0;
  s.games[0].teams.away.score = 0;
  await service.pollGameDataImpl();
  assert.equal(s.docs.get(game).status, 'Cancelled');
  assert.equal((await service.finalizeDayImpl()).finalized, 0);
  assert.equal(s.docs.get(game).finalTotal, undefined);
});
