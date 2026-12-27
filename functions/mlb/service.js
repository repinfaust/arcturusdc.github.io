/* eslint-disable require-jsdoc, indent, max-len, operator-linebreak */
/*
 * MLB Line-Movement Study — collector service (research instrument, NOT a betting model).
 * Spec: planning/MLB_LINE_STUDY_SPEC.md (D-SITE-008).
 *
 * Collects sequenced pre-game data that history cannot buy: timestamped total-line
 * snapshots (The Odds API) + game events (MLB Stats API: lineups, pitcher scratches,
 * status/time changes). Grades the market's own lean. Functions write, clients read.
 *
 * Founding rules (inherited from WC26, DECISIONS D-SITE-007 / 2026-06-21):
 *  - No fabricated data, ever. Reject malformed rows; never write a guessed value.
 *  - Fail-closed: on API failure, log to meta and skip; single retry max, no storms.
 *  - Budget guard: reserve the dedicated MLB key's last credits for closes.
 */
const admin = require('firebase-admin');

const ARCTURUSDC_TENANT_ID = 'FqhckqMaorJMAQ6B29mP';

const collections = {
  games: 'mlb_games',
  snapshots: 'mlb_line_snapshots',
  events: 'mlb_game_events',
  meta: 'mlb_meta',
};

// The Odds API — dedicated MLB key since D-SITE-010.
const ODDS_BASE = 'https://api.the-odds-api.com/v4';
const MLB_SPORT_KEY = 'baseball_mlb';
const MLB_STATS_BASE = 'https://statsapi.mlb.com/api/v1';

const RESERVE_CREDITS = 50; // below this remaining, skip non-close passes
const BURST_CAP_PER_DAY = 3; // max event-triggered extra odds passes per day
const LINE_MIN = 4; // reject absurd totals (suspended/garbage)
const LINE_MAX = 18;

// ─── helpers ────────────────────────────────────────────────────────────────
const ts = () => admin.firestore.FieldValue.serverTimestamp();
const nowIso = () => new Date().toISOString();
const todayNY = () => new Date().toLocaleDateString('en-CA', {timeZone: 'America/New_York'}); // YYYY-MM-DD
// The NY calendar day a game is actually played, derived from its first pitch.
// Must be used for the `date` field instead of the collection date: the odds
// feed surfaces games 1-2 days early, and filing those under the day they were
// first seen orphans them from the finalizer and the T-2h pass (D-SITE-011).
const dayNY = (iso) => (Number.isFinite(Date.parse(iso)) ?
  new Date(iso).toLocaleDateString('en-CA', {timeZone: 'America/New_York'}) : null);
const addDaysNY = (date, n) => {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

function slug(v) {
  return String(v || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
// Canonical doc id: MLB Stats gamePk when known, else matchup+date fallback.
function gameKey(gamePk, home, away, date) {
  return gamePk ? String(gamePk) : `${slug(away)}-at-${slug(home)}-${date}`;
}
// Pure median of finite numbers. Range validation is applied by callers where the
// meaning is known (totals lines are gated to LINE_MIN..LINE_MAX; odds are not).
function median(nums) {
  const s = nums.filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
  if (!s.length) return null;
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
// Median restricted to plausible totals lines (rejects suspended/garbage points).
function medianLine(pts) {
  return median(pts.filter((n) => Number.isFinite(n) && n > LINE_MIN && n < LINE_MAX));
}
const round2 = (n) => (Number.isFinite(n) ? Math.round(n * 100) / 100 : null);

// De-vigged P(Over): normalize 1/overDec, 1/underDec to sum to 1, removing the book's margin.
function impliedOverProb(overDec, underDec) {
  if (!Number.isFinite(overDec) || !Number.isFinite(underDec) || overDec <= 1 || underDec <= 1) return null;
  const po = 1 / overDec; const pu = 1 / underDec;
  const total = po + pu;
  return total > 0 ? po / total : null;
}

// Correct-side pick (pure fn, no I/O): given any line snapshot and the real final
// total, records which side the market favored at that snapshot and whether that
// side was actually correct. Push (total === line) is recorded but excluded from
// correct/incorrect grading — neither side wins a push. Used for both the opener
// pick and the T-2h pick — same logic, different snapshot. Accuracy only — no
// value/EV claim, no recommendation.
function buildPick(snap, finalTotal) {
  if (!snap || !snap.consensus || !Number.isFinite(finalTotal)) return null;
  const {line, overDec, underDec} = snap.consensus;
  const pOver = impliedOverProb(overDec, underDec);
  if (!Number.isFinite(line) || pOver == null) return null;
  const side = pOver > 0.5 ? 'over' : pOver < 0.5 ? 'under' : null;
  if (!side) return null;
  const push = finalTotal === line;
  const correct = push ? null : (side === 'over' ? finalTotal > line : finalTotal < line);
  return {
    side, pOver: round2(pOver), line, minutesToFirstPitch: snap.minutesToFirstPitch,
    capturedAtIso: snap.capturedAtIso, push, correct,
  };
}

// Decimal -> American odds. +N for underdogs (dec >= 2), -N for favourites.
function toAmerican(dec) {
  if (!Number.isFinite(dec) || dec <= 1) return null;
  return dec >= 2 ? Math.round((dec - 1) * 100) : Math.round(-100 / (dec - 1));
}

// Realized P&L in units for a settled pick at a given price (spec §3).
// push -> 0, correct -> stake * (priceDecimal - 1), wrong -> -stake.
function pnlUnits(correct, push, priceDecimal, stakeUnits = 1) {
  if (push) return 0;
  if (!Number.isFinite(priceDecimal) || priceDecimal <= 1 || correct == null) return null;
  return round2(correct ? stakeUnits * (priceDecimal - 1) : -stakeUnits);
}

// Per-pick price + realized EV, from the per-book prices already stored on every
// snapshot (`books: {key: {line, over, under}}`) — no new API calls (D-SITE-015).
//
// Three variants are recorded per pick, because the go/no-go gates need different ones:
//   best      — most favourable real price for the picked side (gate 2 upper bound)
//   worst     — least favourable (gate 5: does the edge survive bad pricing?)
//   consensus — median across books at the consensus line; the honest headline
// Logging only `best` would flatter EV and assume you always get on at the top book;
// logging only `worst` would understate it. All three removes the temptation to choose
// the flattering one after seeing results.
//
// NO-FABRICATION RULE (spec §3): if no real book price exists for the picked side, the
// pick is not EV-gradeable — `null` is returned and the caller records evGradeable:false.
// A price is never imputed, interpolated, or defaulted.
function buildPickEv(snap, pick, stakeUnits = 1) {
  if (!snap || !pick || !pick.side) return null;
  const side = pick.side;
  const books = snap.books && typeof snap.books === 'object' ? snap.books : null;
  if (!books) return null;

  // Only books quoting the pick's own line are comparable — a price at a different
  // total is a different bet, so it must not enter best/worst selection.
  const quotes = Object.entries(books)
    .filter(([, b]) => b && b.line === pick.line && Number.isFinite(b[side]) && b[side] > 1)
    .map(([key, b]) => ({book: key, priceDecimal: round2(b[side])}));
  if (!quotes.length) return null;

  const sorted = quotes.slice().sort((a, b) => a.priceDecimal - b.priceDecimal);
  const worst = sorted[0];
  const best = sorted[sorted.length - 1];
  const consensusDec = round2(median(quotes.map((q) => q.priceDecimal)));

  const variant = (priceDecimal, book) => {
    if (!Number.isFinite(priceDecimal) || priceDecimal <= 1) return null;
    return {
      priceDecimal,
      priceAmerican: toAmerican(priceDecimal),
      book: book || null,
      impliedProb: round2(1 / priceDecimal), // vigged, at the actual price
      pnlUnits: pnlUnits(pick.correct, pick.push, priceDecimal, stakeUnits),
    };
  };

  return {
    side, line: pick.line, stakeUnits, nBooks: quotes.length,
    best: variant(best.priceDecimal, best.book),
    worst: variant(worst.priceDecimal, worst.book),
    consensus: variant(consensusDec, 'consensus'),
  };
}

// Reconstructs which pitcher was probable for each side as of a given timestamp,
// by starting from the pitchers known at the opener and replaying pitcher_change
// events (payload: {side, old, new}) that occurred strictly before cutoffIso.
// Pure fn given the event list — no I/O. Returns null for a side with no known
// starter at that point (e.g. game not yet far enough along for MLB to post one).
function pitchersAsOf(openerPitchers, pitcherChangeEvents, cutoffIso) {
  const result = {
    home: (openerPitchers && openerPitchers.home) || null,
    away: (openerPitchers && openerPitchers.away) || null,
  };
  const ordered = (pitcherChangeEvents || [])
    .filter((e) => e.detectedAtIso && e.detectedAtIso <= cutoffIso)
    .sort((a, b) => String(a.detectedAtIso).localeCompare(String(b.detectedAtIso)));
  for (const e of ordered) {
    const side = e.payload && e.payload.side;
    if (side === 'home' || side === 'away') {
      result[side] = (e.payload && e.payload.new) || null;
    }
  }
  return result;
}

// Did waiting for T-2h information and re-picking actually help, vs. sticking with
// the opener pick? null when there's nothing to compare (either pick missing/push).
// 'unchanged': same side both times (revision was a no-op). 'improved': picks
// differed and T-2h was the correct one. 'worsened': picks differed and opener
// would have been correct instead.
function buildRevisionOutcome(openerPick, t2hPick) {
  if (!openerPick || !t2hPick || openerPick.push || t2hPick.push) return null;
  if (openerPick.correct == null || t2hPick.correct == null) return null;
  if (openerPick.side === t2hPick.side) return 'unchanged';
  if (t2hPick.correct && !openerPick.correct) return 'improved';
  if (!t2hPick.correct && openerPick.correct) return 'worsened';
  return 'unchanged'; // both sides graded the same way despite differing (shouldn't normally happen on a single line)
}

async function readMeta(db) {
  const snap = await db.collection(collections.meta).doc('collector').get();
  return snap.exists ? snap.data() : {};
}
// Reset per-day burst counter when the date rolls over.
function metaForToday(meta) {
  const day = todayNY();
  if (meta.day !== day) return {day, oddsCalls: 0, burstsUsed: 0, lastReset: nowIso()};
  return {day, oddsCalls: meta.oddsCalls || 0, burstsUsed: meta.burstsUsed || 0};
}

// ─── MLB Stats API (free, unlimited, no key) ─────────────────────────────────
// `throughDate` widens the fetch to an inclusive date range (same single free
// call). The Odds API returns events 1-2 days ahead of the current NY date, so
// a single-day schedule index cannot resolve them — see D-SITE-011.
async function fetchSchedule(date, {lineups = false, throughDate = null} = {}) {
  const hydrate = ['probablePitcher', 'team', 'venue', 'linescore', lineups ? 'lineups' : null]
    .filter(Boolean).join(',');
  const range = throughDate && throughDate !== date ?
    `startDate=${date}&endDate=${throughDate}` : `date=${date}`;
  const url = `${MLB_STATS_BASE}/schedule?sportId=1&${range}&hydrate=${hydrate}`;
  const res = await fetch(url, {cache: 'no-store'});
  if (!res.ok) throw new Error(`MLB schedule HTTP ${res.status}`);
  const j = await res.json();
  const out = [];
  if (!Array.isArray(j?.dates)) throw new Error('Invalid MLB schedule');
  for (const d of j.dates) {
    if (!Array.isArray(d.games)) throw new Error('Invalid MLB schedule day');
    for (const g of d.games) {
      if (!g?.gamePk || !g.teams?.home?.team?.name || !g.teams?.away?.team?.name || !dayNY(g.gameDate)) {
        throw new Error('Missing MLB game identity or first pitch');
      }
      out.push(g);
    }
  }
  return out;
}

// ─── The Odds API (metered) ──────────────────────────────────────────────────
async function fetchMlbTotals(apiKey) {
  const url = `${ODDS_BASE}/sports/${MLB_SPORT_KEY}/odds/` +
    `?apiKey=${encodeURIComponent(apiKey)}&regions=us&markets=totals&oddsFormat=decimal`;
  const res = await fetch(url, {cache: 'no-store'});
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    const error = new Error(`Odds API HTTP ${res.status}: ${body.slice(0, 160)}`);
    error.status = res.status;
    throw error;
  }
  const raw = res.headers.get('x-requests-remaining');
  const remaining = raw?.trim() ? Number(raw) : null;
  const events = await res.json();
  if (!Array.isArray(events)) throw new Error('Invalid odds response');
  return {events, remaining: Number.isFinite(remaining) ? remaining : null};
}

/* Reduce one Odds API event to consensus + per-book totals. Rejects incomplete/absurd. */
function consensusTotals(ev) {
  if (!ev || !ev.home_team || !ev.away_team || !Array.isArray(ev.bookmakers)) return null;
  const books = {};
  const linePts = [];
  for (const bm of ev.bookmakers) {
    if (!bm?.key || !Array.isArray(bm.markets) || books[bm.key]) continue;
    for (const m of bm.markets) {
      if (m?.key !== 'totals' || !Array.isArray(m.outcomes)) continue;
      const over = m.outcomes.find((o) => o?.name === 'Over');
      const under = m.outcomes.find((o) => o?.name === 'Under');
      const overPrice = round2(over?.price);
      const underPrice = round2(under?.price);
      if (!Number.isFinite(over?.point) || over.point <= LINE_MIN || over.point >= LINE_MAX ||
          under?.point !== over.point || impliedOverProb(overPrice, underPrice) == null) continue;
      books[bm.key] = {line: over.point, over: overPrice, under: underPrice};
      linePts.push(over.point);
      break;
    }
  }
  const line = medianLine(linePts);
  if (line == null) return null; // no valid book — reject, never guess
  // Consensus prices from the books nearest the consensus line. When books split
  // (e.g. 9.0 vs 9.5 -> median 9.25) no book sits exactly on the median, so take
  // the nearest quoted line (first in feed order for a tie). Such a midpoint
  // is not EV-gradeable. buildPickEv requires a quote at the pick's own line.
  const allBooks = Object.values(books);
  let priceBooks = allBooks.filter((b) => b.line === line);
  if (!priceBooks.length) {
    const nearest = allBooks.reduce((best, b) =>
      Math.abs(b.line - line) < Math.abs(best - line) ? b.line : best, allBooks[0].line);
    priceBooks = allBooks.filter((b) => b.line === nearest);
  }
  const overDec = round2(median(priceBooks.map((b) => b.over)));
  const underDec = round2(median(priceBooks.map((b) => b.under)));
  return {
    home: ev.home_team, away: ev.away_team, commenceTime: ev.commence_time,
    consensus: {line, overDec, underDec}, books,
  };
}

// A matchup can have two MLB gamePks on the same NY date. Only an exact,
// unique start time can disambiguate a doubleheader. Never guess by proximity.
function matchSchedule(scheduled, event) {
  const day = dayNY(event.commenceTime);
  if (!day) return null;
  const matches = scheduled.filter((g) => g.teams.away.team.name === event.away &&
    g.teams.home.team.name === event.home && dayNY(g.gameDate) === day);
  if (matches.length === 1) return matches[0];
  const exact = matches.filter((g) => Date.parse(g.gameDate) === Date.parse(event.commenceTime));
  return exact.length === 1 ? exact[0] : null;
}

// MLB can label a cancellation as abstractGameState "Final". The detailed
// status takes precedence. Game type is for review only, never eligibility.
function gameStatus(g) {
  if (g.status?.detailedState === 'Cancelled') return 'Cancelled';
  return g.status?.abstractGameState || null;
}

// Reserve BEFORE the metered request, not after discarding a paid response.
// Cron, T-2h and bursts can run together. Never overwrite another pass's counters.
async function reserveCall(db, metaRef, trigger, retry) {
  return db.runTransaction(async (tx) => {
    const meta = (await tx.get(metaRef)).data() || {};
    const counters = metaForToday(meta);
    const burst = trigger.startsWith('burst') && !retry;
    if (burst && counters.burstsUsed >= BURST_CAP_PER_DAY) return {skipped: 'burst-cap-reached'};
    const remaining = meta.requestsRemaining;
    if (trigger !== 'cron:close' && Number.isFinite(remaining) && remaining < RESERVE_CREDITS) {
      tx.set(metaRef, {...counters, lastRun: nowIso(), lastRunNote: `budget_throttle (remaining ${remaining})`,
        updatedAt: ts()}, {merge: true});
      return {throttled: true, remaining};
    }
    counters.oddsCalls++;
    if (burst) counters.burstsUsed++;
    tx.set(metaRef, {tenantId: ARCTURUSDC_TENANT_ID, ...counters, updatedAt: ts()}, {merge: true});
    return null;
  });
}

// ─── T-2h targeted check: free Firestore read; spends an odds credit only when ──
// at least one tracked, non-final game is currently 100-140 minutes from first
// pitch and hasn't had a T-2h snapshot yet. One odds pass (1 credit) covers every
// in-window game simultaneously — The Odds API returns the whole slate per call,
// so this is NOT a per-game cost. Designed to run every ~15 min during the slate
// window without polling-cost blowup: the check itself is free, spend is targeted.
async function t2hCheckImpl() {
  const db = admin.firestore();
  const date = todayNY();
  const gamesSnap = await db.collection(collections.games).where('date', '==', date).get();
  const now = Date.now();
  let dueCount = 0;
  for (const doc of gamesSnap.docs) {
    const g = doc.data();
    if (g.status !== 'Preview' || !g.gamePk || !g.opener || g.t2hSnapshotTaken) continue;
    if (!g.scheduledFirstPitch) continue;
    const minsToFP = Math.round((new Date(g.scheduledFirstPitch) - now) / 60000);
    if (minsToFP >= 100 && minsToFP <= 140) dueCount++;
  }
  if (dueCount === 0) return {skipped: 'no-game-in-t2h-window'};
  return snapshotLinesImpl({trigger: 'cron:t2h'});
}

// ─── Snapshot pass: 1 odds call, write a snapshot per game ────────────────────
async function snapshotLinesImpl({trigger = 'cron'} = {}) {
  const db = admin.firestore();
  const apiKey = process.env.MLB_ODDS_API_KEY;
  const metaRef = db.collection(collections.meta).doc('collector');

  // Free gate: no games today AND none tomorrow -> spend nothing.
  // Range covers today..+2d because the Odds API lists events 1-2 days ahead;
  // anything outside this window cannot be resolved to a gamePk (D-SITE-011).
  const date = todayNY();
  let scheduled;
  try {
    scheduled = await fetchSchedule(date, {throughDate: addDaysNY(date, 2)});
  } catch (err) {
    await metaRef.set({tenantId: ARCTURUSDC_TENANT_ID, lastError: `schedule: ${err.message}`, lastErrorAt: nowIso(), updatedAt: ts()}, {merge: true});
    return {skipped: 'schedule-fetch-failed'};
  }
  if (!scheduled.length) {
    await metaRef.set({tenantId: ARCTURUSDC_TENANT_ID, lastRun: nowIso(), lastRunNote: 'no games today — no credit spent', updatedAt: ts()}, {merge: true});
    return {skipped: 'no-games'};
  }
  if (!apiKey) {
    await metaRef.set({tenantId: ARCTURUSDC_TENANT_ID, lastError: 'MLB_ODDS_API_KEY not set', lastErrorAt: nowIso(), updatedAt: ts()}, {merge: true});
    return {skipped: 'no-api-key'};
  }

  let fetched;
  for (let attempt = 0; attempt < 2; attempt++) {
    const blocked = await reserveCall(db, metaRef, trigger, attempt > 0);
    if (blocked) return blocked;
    try {
      fetched = await fetchMlbTotals(apiKey);
      break;
    } catch (err) {
      if (!attempt && (!err.status || err.status >= 500)) continue;
      await metaRef.set({tenantId: ARCTURUSDC_TENANT_ID, lastError: `odds: ${err.message}`, lastErrorAt: nowIso(), updatedAt: ts()}, {merge: true});
      return {skipped: 'odds-fetch-failed'};
    }
  }

  const capturedAtIso = nowIso();
  const capturedMs = Date.parse(capturedAtIso);
  const matches = new Map();
  let rejected = 0; let unmatched = 0;
  for (const ev of fetched.events) {
    const c = consensusTotals(ev);
    if (!c) {
      rejected++; continue;
    }
    const sched = matchSchedule(scheduled, c);
    if (!sched) {
      rejected++; unmatched++; continue;
    }
    const id = String(sched.gamePk);
    if (matches.has(id)) {
      // Multiple odds events mapped to one fixture. Neither is trustworthy.
      rejected += matches.get(id) ? 2 : 1;
      matches.set(id, null);
      continue;
    }
    matches.set(id, {id, c, sched});
  }

  // One time basis for the entire response. Concurrent passes can share a
  // minute, but must never replace a frozen opener or its source snapshot.
  const results = await Promise.all([...matches.values()].filter(Boolean).map(({id, c, sched}) => {
    const gamePk = sched.gamePk;
    const firstPitch = sched.gameDate;
    const gameDate = dayNY(firstPitch);
    const minsToFP = Math.round((Date.parse(firstPitch) - capturedMs) / 60000);
    const status = gameStatus(sched);
    const preGame = capturedMs < Date.parse(firstPitch) && status === 'Preview';
    const inT2hWindow = preGame && minsToFP >= 100 && minsToFP <= 140;
    const pitchers = probablePitchers(sched);
    const snapId = `${id}_${Math.floor(capturedMs / 60000)}`;
    const snapRef = db.collection(collections.snapshots).doc(snapId);
    const gRef = db.collection(collections.games).doc(id);
    return db.runTransaction(async (tx) => {
      const [existing, game] = await tx.getAll(snapRef, gRef);
      const prev = game.data();
      if (existing.exists || prev?.status === 'final') return false;
      tx.create(snapRef, {
        tenantId: ARCTURUSDC_TENANT_ID, gamePk, gameId: id,
        home: c.home, away: c.away, capturedAt: ts(), capturedAtIso,
        minutesToFirstPitch: minsToFP, preGame, trigger,
        // A first announcement needs no burst. Preserve the schedule as known
        // at each candidate T-2h capture, before any later replacements.
        ...(inT2hWindow ? {pitchers} : {}),
        consensus: c.consensus, books: c.books, requestsRemaining: fetched.remaining,
      });
      const quote = {...c.consensus, capturedAt: capturedAtIso};
      const gamePayload = {
        tenantId: ARCTURUSDC_TENANT_ID, gamePk, gameId: id,
        date: gameDate, gameType: sched.gameType || null, home: c.home, away: c.away,
        venue: sched.venue?.name || null, scheduledFirstPitch: firstPitch,
        probablePitchers: pitchers, status, latest: quote, updatedAt: ts(),
      };
      if (preGame && !prev?.opener) {
        gamePayload.opener = {...quote, pitchers: gamePayload.probablePitchers};
      }
      if (inT2hWindow) gamePayload.t2hSnapshotTaken = true;
      tx.set(gRef, gamePayload, {merge: true});
      return true;
    });
  }));
  const written = results.filter(Boolean).length;
  const skipped = results.length - written;
  await metaRef.set({
    tenantId: ARCTURUSDC_TENANT_ID, lastRun: nowIso(),
    lastRunNote: `${trigger}: ${written} games, ${rejected} rejected, ${unmatched} unmatched, ${skipped} already captured or final`,
    lastUnmatched: unmatched, updatedAt: ts(), lastError: null,
    ...(fetched.remaining != null ? {requestsRemaining: fetched.remaining} : {}),
  }, {merge: true});
  return {written, rejected, unmatched, skipped, trigger, remaining: fetched.remaining};
}

function probablePitchers(g) {
  const pitcher = (p) => p?.id ? {id: p.id, name: p.fullName || null} : null;
  return {home: pitcher(g.teams.home.probablePitcher), away: pitcher(g.teams.away.probablePitcher)};
}

// ─── Event poll: free MLB Stats API; detect lineups / scratches / status ──────
function lineupNames(boxLineups, side) {
  // MLB lineups hydrate: game.lineups.{homePlayers|awayPlayers} -> [{fullName}]
  const arr = boxLineups && boxLineups[side === 'home' ? 'homePlayers' : 'awayPlayers'];
  if (Array.isArray(arr) && arr.length) return arr.map((p) => p.fullName);
  return null;
}

async function pollGameDataImpl() {
  const db = admin.firestore();
  const date = todayNY();
  let games;
  try {
    games = await fetchSchedule(date, {lineups: true});
  } catch (err) {
    await db.collection(collections.meta).doc('collector').set(
      {tenantId: ARCTURUSDC_TENANT_ID, lastPollError: err.message, lastPollErrorAt: nowIso(), updatedAt: ts()}, {merge: true});
    return {skipped: 'schedule-failed'};
  }

  let events = 0;
  let material = false; // lineup posted or pitcher change -> burst candidate
  const batch = db.batch();
  for (const g of games) {
    const id = gameKey(g.gamePk, g.teams.home.team.name, g.teams.away.team.name, date);
    const gRef = db.collection(collections.games).doc(id);
    const snap = await gRef.get();
    const prev = snap.exists ? snap.data() : {};
    const track = prev.tracking || {};

    if (prev.status === 'final') continue;
    // Keep the poll's baseline separate from latest odds. Otherwise the next
    // snapshot can swallow a scratch, or every poll can repeat the same one.
    const pitchers = probablePitchers(g);
    const previous = track.pitchers || prev.opener?.pitchers || prev.probablePitchers;
    for (const side of ['home', 'away']) {
      const cur = pitchers[side];
      // Only a previously named starter can be scratched or replaced.
      // A first announcement advances tracking below without spending a burst.
      const old = previous?.[side];
      if (old?.id != null && old.id !== cur?.id) {
        batch.set(db.collection(collections.events).doc(), {
          tenantId: ARCTURUSDC_TENANT_ID, gameId: id, gamePk: g.gamePk, type: 'pitcher_change',
          detectedAt: ts(), detectedAtIso: nowIso(), granularityMin: 30,
          payload: {side, old, new: cur},
        });
        events++; material = true;
      }
    }
    // lineup posted (first time we see a batting order)
    for (const side of ['home', 'away']) {
      const names = lineupNames(g.lineups, side);
      const already = track[`lineup_${side}`];
      if (names && !already) {
        batch.set(db.collection(collections.events).doc(), {
          tenantId: ARCTURUSDC_TENANT_ID, gameId: id, gamePk: g.gamePk, type: 'lineup_posted',
          detectedAt: ts(), detectedAtIso: nowIso(), granularityMin: 30,
          payload: {side, lineup: names},
        });
        track[`lineup_${side}`] = nowIso();
        events++; material = true;
      }
    }
    // status / first-pitch time change
    const curStatus = gameStatus(g);
    if (prev.status && curStatus && curStatus !== prev.status) {
      batch.set(db.collection(collections.events).doc(), {
        tenantId: ARCTURUSDC_TENANT_ID, gameId: id, gamePk: g.gamePk, type: 'status_change',
        detectedAt: ts(), detectedAtIso: nowIso(), granularityMin: 30,
        payload: {old: prev.status, new: curStatus},
      });
      events++;
    }
    track.pitchers = pitchers;
    const statusPayload = {
      tenantId: ARCTURUSDC_TENANT_ID, gameId: id, gamePk: g.gamePk,
      date: dayNY(g.gameDate), gameType: g.gameType || null, home: g.teams.home.team.name, away: g.teams.away.team.name,
      scheduledFirstPitch: g.gameDate, tracking: track, probablePitchers: pitchers, updatedAt: ts(),
    };
    if (curStatus) statusPayload.status = curStatus;
    batch.set(gRef, statusPayload, {merge: true});
  }
  await batch.commit();

  // Trigger one burst snapshot if material news landed and cap allows.
  let burst = null;
  if (material) {
    const meta = metaForToday(await readMeta(db));
    if (meta.burstsUsed < BURST_CAP_PER_DAY) {
      burst = await snapshotLinesImpl({trigger: 'burst:material_event'});
    }
  }
  await db.collection(collections.meta).doc('collector').set(
    {tenantId: ARCTURUSDC_TENANT_ID, lastPoll: nowIso(), lastPollError: null, lastPollEvents: events, updatedAt: ts()}, {merge: true});
  return {events, burst};
}

// ─── Finalizer: yesterday's finals + close + move summary ─────────────────────
function pickSnapshots(snapDocs) {
  // Old snapshots have minutes only. For new ones also require the exact
  // capture-time check: Math.round(-0.4) is -0, which passes >= 0.
  const pre = snapDocs.filter((s) => s.preGame !== false && Number.isFinite(s.minutesToFirstPitch) &&
    s.minutesToFirstPitch >= 0 && Number.isFinite(Date.parse(s.capturedAtIso)) &&
    Number.isFinite(s.consensus?.line) && impliedOverProb(s.consensus.overDec, s.consensus.underDec) != null)
    .sort((a, b) => a.capturedAtIso.localeCompare(b.capturedAtIso));
  const t2hSnap = pre.filter((s) => s.minutesToFirstPitch >= 100 && s.minutesToFirstPitch <= 140)
    .sort((a, b) => Math.abs(a.minutesToFirstPitch - 120) - Math.abs(b.minutesToFirstPitch - 120))[0];
  return {openerSnap: pre[0] || null, closeSnap: pre.at(-1) || null, t2hSnap: t2hSnap || null};
}

async function finalizeDayImpl() {
  const db = admin.firestore();
  const y = addDaysNY(todayNY(), -1);
  const metaRef = db.collection(collections.meta).doc('collector');
  let games;
  try {
    games = await fetchSchedule(y);
  } catch (err) {
    await metaRef.set({tenantId: ARCTURUSDC_TENANT_ID, lastFinalizeError: err.message,
      lastFinalizeErrorAt: nowIso(), updatedAt: ts()}, {merge: true});
    return {skipped: `schedule ${err.message}`};
  }

  let finalized = 0;
  for (const g of games) {
    if (gameStatus(g) !== 'Final') continue;
    const ar = g.teams.away.score; const hr = g.teams.home.score;
    if (!Number.isInteger(ar) || !Number.isInteger(hr) || ar < 0 || hr < 0) continue;
    const id = gameKey(g.gamePk, g.teams.home.team.name, g.teams.away.team.name, y);
    const gRef = db.collection(collections.games).doc(id);
    const snap = await gRef.get();
    const prev = snap.exists ? snap.data() : null;

    // close = last snapshot before first pitch.
    // "Closing line" = the last price the market offered BEFORE first pitch, i.e. as the
    // pre-game market closed (the horse-racing SP analogue). It is NOT the game's final
    // price: the Odds API keeps pricing a game live once underway, and that in-play
    // total is a different quantity entirely — it reprices as runs go in or don't, and
    // can land far from the pre-game number. Filtering on minutesToFirstPitch >= 0 is
    // therefore mandatory, not defensive (D-SITE-014).
    const allSnaps = await db.collection(collections.snapshots).where('gameId', '==', id).get();
    const snapDocs = allSnaps.docs.map((d) => d.data());
    const {openerSnap, closeSnap, t2hSnap} = pickSnapshots(snapDocs);
    const nSnaps = snapDocs.length;
    const eventsSnap = await db.collection(collections.events).where('gameId', '==', id).get();
    const gameEvents = eventsSnap.docs.map((d) => d.data());
    const nEvents = gameEvents.length;
    const pitcherChangeEvents = gameEvents.filter((e) => e.type === 'pitcher_change' &&
      openerSnap && e.detectedAtIso > openerSnap.capturedAtIso);

    const openerPick = buildPick(openerSnap, ar + hr);
    const t2hPick = buildPick(t2hSnap, ar + hr);
    const revisionOutcome = buildRevisionOutcome(openerPick, t2hPick);

    // Per-pick price + realized EV at real book prices (D-SITE-015). Accuracy alone
    // cannot clear the go/no-go gates — you bet into a price, so a 53% pick at -120
    // still loses. Recorded for measurement only: no filter is applied, no gate is
    // evaluated, and no bet is implied or authorised by this data existing.
    const openerEv = buildPickEv(openerSnap, openerPick);
    const t2hEv = buildPickEv(t2hSnap, t2hPick);

    // Never use today's latest pitchers for a historical capture. Legacy
    // snapshots lack pitchers and still use the original as-of event replay.
    const openerPitchers = (prev && prev.opener && prev.opener.pitchers) || null;
    const pitchersAtOpener = openerSnap ? pitchersAsOf(openerPitchers, pitcherChangeEvents, openerSnap.capturedAtIso) : openerPitchers;
    const pitchersAtT2h = t2hSnap ? t2hSnap.pitchers ??
      pitchersAsOf(openerPitchers, pitcherChangeEvents, t2hSnap.capturedAtIso) : null;
    const pitcherChangedBeforeT2h = !!(pitchersAtT2h && pitchersAtOpener && (
      (pitchersAtT2h.home && pitchersAtOpener.home && pitchersAtT2h.home.id !== pitchersAtOpener.home.id) ||
      (pitchersAtT2h.away && pitchersAtOpener.away && pitchersAtT2h.away.id !== pitchersAtOpener.away.id)
    ));

    const opener = openerSnap?.consensus.line;
    // D-SITE-014: latest can be live. Only a stored close may survive a retry.
    const close = closeSnap ? {line: closeSnap.consensus.line, capturedAt: closeSnap.capturedAtIso} : prev?.close || null;
    await gRef.set({
      tenantId: ARCTURUSDC_TENANT_ID, gameId: id, gamePk: g.gamePk, status: 'final',
      date: prev?.date || dayNY(g.gameDate), gameType: g.gameType || prev?.gameType || null,
      home: g.teams.home.team.name, away: g.teams.away.team.name,
      scheduledFirstPitch: prev?.scheduledFirstPitch || g.gameDate,
      finalTotal: ar + hr, awayRuns: ar, homeRuns: hr,
      close,
      moveSummary: (opener != null && Number.isFinite(close?.line)) ? {
        delta: round2(close.line - opener), nSnapshots: nSnaps, nEvents,
        openerToActual: round2(ar + hr - opener),
      } : null,
      openerPick: openerPick ? {...openerPick, ev: openerEv, evGradeable: !!openerEv} : null,
      t2hPick: t2hPick ? {...t2hPick, ev: t2hEv, evGradeable: !!t2hEv} : null,
      revisionOutcome,
      pitchersAtOpener,
      pitchersAtT2h,
      pitcherChangedBeforeT2h,
      finalizedAt: ts(), updatedAt: ts(),
    }, {merge: true});
    finalized++;
  }
  // A retry during today's slate must not reset the budget a second time.
  await db.runTransaction(async (tx) => {
    const meta = (await tx.get(metaRef)).data() || {};
    tx.set(metaRef, {tenantId: ARCTURUSDC_TENANT_ID, ...metaForToday(meta), lastFinalize: nowIso(),
      lastFinalizeError: null, lastFinalized: finalized, updatedAt: ts()}, {merge: true});
  });
  return {finalized};
}

// ─── scheduled wrappers (v1 firebase-functions, wired in index.js) ────────────
async function snapshotLinesScheduled() {
 return snapshotLinesImpl({trigger: 'cron'});
}
async function snapshotLinesCloseScheduled() {
 return snapshotLinesImpl({trigger: 'cron:close'});
}
async function pollGameDataScheduled() {
 return pollGameDataImpl();
}
async function finalizeDayScheduled() {
 return finalizeDayImpl();
}
async function t2hCheckScheduled() {
 return t2hCheckImpl();
}

module.exports = {
  ARCTURUSDC_TENANT_ID,
  collections,
  medianLine,
  median,
  gameKey,
  consensusTotals,
  matchSchedule,
  pickSnapshots,
  impliedOverProb,
  buildPick,
  toAmerican,
  pnlUnits,
  buildPickEv,
  pitchersAsOf,
  buildRevisionOutcome,
  snapshotLinesImpl,
  pollGameDataImpl,
  finalizeDayImpl,
  t2hCheckImpl,
  snapshotLinesScheduled,
  snapshotLinesCloseScheduled,
  pollGameDataScheduled,
  finalizeDayScheduled,
  t2hCheckScheduled,
};
