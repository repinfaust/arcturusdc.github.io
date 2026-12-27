'use client';

/*
 * MLB Line-Movement Study — read-only viewer (D-SITE-008).
 * The market price alone determines the side. Forward results remain blind
 * until the registered offline evaluations (D-SITE-022, D-SITE-023, D-SITE-090).
 */

import { useEffect, useMemo, useState } from 'react';
import { useTenant } from '@/contexts/TenantContext';
import { collection, doc, getCountFromServer, getDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { sandboxDates, studyView } from './study.mjs';

const ARCTURUSDC_TENANT_ID = 'FqhckqMaorJMAQ6B29mP';

/* ── data load ─────────────────────────────────────────────────────────────── */
async function loadStudyData() {
  if (!db) throw new Error('Firebase client database is unavailable in this environment.');
  const tf = where('tenantId', '==', ARCTURUSDC_TENANT_ID);
  const gamesRef = collection(db, 'mlb_games');
  const finals = query(gamesRef, tf, where('status', '==', 'final'));
  // Only counts cross the forward boundary. Use the 30 exact sandbox dates
  // so the read stays tenant-scoped using the existing Firestore indexes.
  const countType = (type) => getCountFromServer(query(finals, where('gameType', '==', type)));
  const [sandbox, pending, total, eligible, spring, exhibition, metaDoc] = await Promise.all([
    getDocs(query(gamesRef, tf, where('date', 'in', sandboxDates))),
    getDocs(query(gamesRef, tf, where('status', 'in', ['Preview', 'Live', 'Final']))),
    getCountFromServer(finals),
    getCountFromServer(query(finals, where('t2hPick.evGradeable', '==', true))),
    countType('S'),
    countType('E'),
    getDoc(doc(db, 'mlb_meta', 'collector')),
  ]);
  const games = [...sandbox.docs, ...pending.docs].map((d) => ({ id: d.id, ...d.data() }));
  const meta = metaDoc.exists() ? metaDoc.data() : null;
  return {
    games, meta, finals: total.data().count, priced: eligible.data().count,
    spring: spring.data().count, exhibition: exhibition.data().count,
  };
}

/* ── helpers ───────────────────────────────────────────────────────────────── */
const fmtLine = (v) => (Number.isFinite(v) ? String(v) : '—');
const pct = (n, d) => (d > 0 ? `${((n / d) * 100).toFixed(1)}%` : '—');

function pitcherLabel(pitchers) {
  if (!pitchers) return 'SP not yet known';
  const away = pitchers.away?.name || 'TBD';
  const home = pitchers.home?.name || 'TBD';
  return `${away} vs ${home}`;
}

function PickCell({ pick }) {
  if (!pick) return <span className="text-neutral-400">—</span>;
  if (pick.push) return <span className="text-neutral-500">push</span>;
  if (typeof pick.correct !== 'boolean') return <span className="text-neutral-500">ungraded</span>;
  return (
    <span className={pick.correct ? 'text-emerald-600' : 'text-rose-600'}>
      {pick.side} {fmtLine(pick.line)} ({pick.correct ? 'correct' : 'wrong'})
    </span>
  );
}

const revisionLabel = {
  unchanged: { text: 'unchanged', tone: 'text-neutral-500' },
  improved: { text: 'helped', tone: 'text-emerald-600 font-medium' },
  worsened: { text: 'hurt', tone: 'text-rose-600 font-medium' },
};

/* ── page ──────────────────────────────────────────────────────────────────── */
export default function MLBClient() {
  return (
    <AccessGate>
      <Study />
    </AccessGate>
  );
}

function AccessGate({ children }) {
  const { availableTenants, loading, error, isSuperAdmin } = useTenant();
  const hasAccess = isSuperAdmin || availableTenants?.some((tenant) => tenant.id === ARCTURUSDC_TENANT_ID);

  if (loading) {
    return (
      <Shell>
        <p className="text-sm uppercase tracking-widest text-neutral-500">STEa Access</p>
        <h1 className="mt-1 text-2xl font-extrabold">Checking access</h1>
        <p className="mt-2 text-neutral-600">Confirming your STEa membership.</p>
      </Shell>
    );
  }
  if (!hasAccess) {
    return (
      <Shell>
        <p className="text-sm uppercase tracking-widest text-neutral-500">STEa Access Required</p>
        <h1 className="mt-1 text-2xl font-extrabold">MLB Line-Movement Study</h1>
        <p className="mt-2 text-neutral-600">
          This study requires ArcturusDC workspace access.
          {error ? ` Access lookup returned: ${error}` : ' Sign in with an authorised account to continue.'}
        </p>
        <a
          className="mt-4 inline-block rounded-lg bg-neutral-900 px-4 py-2 text-white"
          href="/apps/stea?next=/apps/stea/mlb"
        >
          Open STEa sign-in
        </a>
      </Shell>
    );
  }
  return children;
}

function Shell({ children }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="rounded-2xl border border-black/10 bg-white p-6">{children}</div>
    </main>
  );
}

function Study() {
  const [state, setState] = useState({ status: 'loading', games: [], meta: null, error: null });

  useEffect(() => {
    let alive = true;
    loadStudyData()
      .then((data) => alive && setState({ status: 'ready', ...data, error: null }))
      .catch((err) => alive && setState({ status: 'error', games: [], meta: null, error: err.message }));
    return () => { alive = false; };
  }, []);

  const { pickGraded, excludedCount, upcoming, summary } = useMemo(() => studyView(state.games), [state.games]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-4">
        <p className="text-xs uppercase tracking-widest text-neutral-500">STEa · Research</p>
        <h1 className="text-3xl font-extrabold tracking-tight">MLB T-2h Pick Study</h1>
        <p className="mt-2 max-w-3xl text-sm text-neutral-600">
          Does the market identify the correct side of the total more often two hours before
          first pitch than at the open? Prices determine the pick. Probable starters provide context.
        </p>
      </header>

      {state.status === 'loading' && <Note>Loading study data…</Note>}
      {state.status === 'error' && <Note tone="error">Could not load data: {state.error}</Note>}

      {state.status === 'ready' && (
        <>
          <section className="mb-5 rounded-xl border border-black/10 p-4">
            <h2 className="font-bold">Study coverage · all dates</h2>
            <p className="mt-1 text-sm tabular-nums">
              {state.finals} final games · {state.priced} with a T-2h pick priced at its own line
            </p>
            <p className="mt-1 text-sm tabular-nums">
              Flagged for review · {state.spring} spring training · {state.exhibition} exhibition
            </p>
            <p className="text-xs text-neutral-600">
              Both stay in the study. These counts include only finals with a recorded MLB game type.
            </p>
            <p className="mt-2 text-sm text-neutral-600">
              Forward results stay hidden for the two registered tests. F2 tracks price movement
              from 17 August 2026. F4b tracks the strength of the market’s lean from 11 September 2026.
            </p>
          </section>
          <CollectorHealth meta={state.meta} />
          <UpcomingList games={upcoming} />
          <SummaryPanel s={summary} />
          <PickTable games={pickGraded} />
          {excludedCount > 0 && (
            <p className="mt-3 text-xs text-neutral-400">
              {excludedCount} sandbox {excludedCount === 1 ? 'final had' : 'finals had'} no pick at either time.
            </p>
          )}
        </>
      )}
    </main>
  );
}

function SummaryPanel({ s }) {
  return (
    <div className="mt-8 mb-6 rounded-xl border border-black/10 bg-neutral-50 p-4">
      <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
        Exploratory sandbox · 18 July – 16 August 2026 ({s.total} pick-graded {s.total === 1 ? 'game' : 'games'})
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Opener pick" value={pct(s.openerCorrect, s.openerGraded)} sub={`${s.openerCorrect}/${s.openerGraded}`} />
        <Stat label="T-2h pick" value={pct(s.t2hCorrect, s.t2hGraded)} sub={`${s.t2hCorrect}/${s.t2hGraded}`} />
        <Stat label="Switching sides helped" value={s.improved} sub={`vs ${s.worsened} hurt, ${s.unchanged} unchanged`} tone={s.improved > s.worsened ? 'text-emerald-600' : s.improved < s.worsened ? 'text-rose-600' : ''} />
        <Stat label="Pitcher changed pre-T2h" value={s.pitcherChanged} sub={`of ${s.total} games`} />
      </div>
      <p className="mt-3 text-xs text-neutral-500">
        Each rate excludes pushes and missing picks. On the {s.paired} games graded at both times,
        the opener was correct {s.pairedOpener} times and T-2h was correct {s.pairedT2h} times.
        These games cannot count towards either forward test.
      </p>
    </div>
  );
}

function Stat({ label, value, sub, tone }) {
  return (
    <div>
      <div className="text-xs text-neutral-500">{label}</div>
      <div className={`text-2xl font-bold ${tone || ''}`}>{value}</div>
      {sub && <div className="text-xs text-neutral-400">{sub}</div>}
    </div>
  );
}

function PickTable({ games }) {
  if (games.length === 0) {
    return <Note>No graded sandbox games available.</Note>;
  }
  return (
    <section className="mt-2">
      <h2 className="mb-3 text-xl font-bold">Sandbox picks vs actual</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-500">
              <th className="py-2 pr-3">Date</th>
              <th className="py-2 pr-3">Matchup</th>
              <th className="py-2 pr-3">SP at open</th>
              <th className="py-2 pr-3">SP at T-2h</th>
              <th className="py-2 pr-3 text-right">Opener pick</th>
              <th className="py-2 pr-3 text-right">T-2h pick</th>
              <th className="py-2 pr-3 text-right">Actual</th>
              <th className="py-2 pr-3 text-right">Revision</th>
            </tr>
          </thead>
          <tbody>
            {games.map((g) => {
              const rev = g.revisionOutcome ? revisionLabel[g.revisionOutcome] : null;
              return (
                <tr key={g.id} className="border-t border-black/5 align-top">
                  <td className="py-2 pr-3 text-neutral-500">{g.date}</td>
                  <td className="py-2 pr-3">{g.away} @ {g.home}</td>
                  <td className="py-2 pr-3 text-xs text-neutral-600">{pitcherLabel(g.pitchersAtOpener)}</td>
                  <td className="py-2 pr-3 text-xs text-neutral-600">
                    {pitcherLabel(g.pitchersAtT2h)}
                    {g.pitcherChangedBeforeT2h && <span className="ml-1 text-amber-600">(changed)</span>}
                  </td>
                  <td className="py-2 pr-3 text-right"><PickCell pick={g.openerPick} /></td>
                  <td className="py-2 pr-3 text-right"><PickCell pick={g.t2hPick} /></td>
                  <td className="py-2 pr-3 text-right font-semibold">{Number.isFinite(g.finalTotal) ? g.finalTotal : '—'}</td>
                  <td className={`py-2 pr-3 text-right ${rev ? rev.tone : 'text-neutral-400'}`}>{rev ? rev.text : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function UpcomingList({ games }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-bold">Upcoming ({games.length})</h2>
      {games.length === 0 ? (
        <Note>No upcoming games with lines captured yet.</Note>
      ) : (
        <div className="space-y-2">
          {games.map((g) => (
            <div key={g.id} className="rounded-lg border border-black/10 bg-white p-3 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-medium">
                  {g.away} @ {g.home}
                  {g.gameType === 'S' && <span className="ml-2 text-amber-800">Spring training</span>}
                  {g.gameType === 'E' && <span className="ml-2 text-amber-800">Exhibition</span>}
                </span>
                <span className="text-xs text-neutral-500">
                  {g.scheduledFirstPitch ? new Date(g.scheduledFirstPitch).toLocaleString() : 'TBD'}
                </span>
              </div>
              <div className="mt-1 text-xs text-neutral-500">{pitcherLabel(g.probablePitchers)}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function CollectorHealth({ meta }) {
  if (!meta) return null;
  const items = [
    ['Day', meta.day || '—'],
    ['Odds calls today', meta.oddsCalls ?? '—'],
    ['Bursts used', `${meta.burstsUsed ?? 0} / 3`],
    ['Last reported credits', meta.requestsRemaining ?? '—'],
    ['Last run', meta.lastRun ? new Date(meta.lastRun).toLocaleString() : '—'],
    ['Last poll', meta.lastPoll ? new Date(meta.lastPoll).toLocaleString() : '—'],
    ['Last finalisation', meta.lastFinalize ? new Date(meta.lastFinalize).toLocaleString() : '—'],
  ];
  return (
    <details open={!!(meta.lastError || meta.lastPollError || meta.lastFinalizeError)} className="rounded-xl border border-black/10 bg-neutral-50 p-4 text-sm">
      <summary className="cursor-pointer text-xs font-semibold uppercase tracking-widest text-neutral-500">
        Collector health
      </summary>
      {meta.lastRunNote && <p className="mt-2">{meta.lastRunNote}</p>}
      <div className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
        {items.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <span className="text-neutral-500">{k}</span>
            <span className="font-medium">{String(v)}</span>
          </div>
        ))}
      </div>
      {meta.lastPollError && <p className="mt-2 text-xs text-rose-600">Poll failed · {meta.lastPollError}</p>}
      {meta.lastFinalizeError && <p className="mt-2 text-xs text-rose-600">Finalisation failed · {meta.lastFinalizeError}</p>}
      {meta.lastError && <p className="mt-2 text-xs text-rose-600">Last error: {meta.lastError}</p>}
    </details>
  );
}

function Note({ children, tone }) {
  return (
    <p className={`rounded-lg border p-3 text-sm ${tone === 'error' ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-black/10 bg-neutral-50 text-neutral-600'}`}>
      {children}
    </p>
  );
}
