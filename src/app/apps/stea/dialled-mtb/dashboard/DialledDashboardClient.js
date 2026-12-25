'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';

import { dashboardPath, dashboardTab } from '@/lib/dialledDashboardRoute';
import TenantSwitcher from '@/components/TenantSwitcher';
import { useTenant } from '@/contexts/TenantContext';
import { auth, firebaseInitError } from '@/lib/firebase';

const ALLOWED_WORKSPACES = ['dialled mtb', 'arcturusdc'];

// Chart palette validated (dataviz six checks, dark surface #12161A):
// free = #F72585, premium = #0284C7. Fixed assignment — never repaint on filter.
const COLOR_FREE = '#F72585';
const COLOR_PREMIUM = '#0284C7';

const numberFormat = new Intl.NumberFormat('en-GB');

const TREND_RANGES = [
  { key: 'week', label: 'Week', days: 7 },
  { key: 'month', label: 'Month', days: 30 },
  { key: 'year', label: 'Year', days: 365 },
  { key: 'lifetime', label: 'Lifetime', days: null },
];

const DAY_MS = 24 * 60 * 60 * 1000;

// GA4 auto-collected noise, excluded from the Top events table (raw counts stay
// in the snapshot for the Ask panel).
const GA4_DEFAULT_EVENTS = new Set(['screen_view', 'user_engagement']);

function workspaceAllowed(tenant) {
  return ALLOWED_WORKSPACES.includes(String(tenant?.name || '').trim().toLowerCase());
}

function formatDateTime(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function pctOf(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

// Sortable table headers: click toggles the active column (always starts
// descending — that's the useful direction for these count/rate tables),
// click again on the same column flips direction.
function useSortableRows(rows, defaultKey, accessors) {
  const [sort, setSort] = useState({ key: defaultKey, direction: 'desc' });

  const sortedRows = useMemo(() => {
    const accessor = accessors[sort.key];
    if (!accessor) return rows;
    const withValues = rows.map((row) => ({ row, value: accessor(row) }));
    withValues.sort((a, b) => {
      const av = a.value;
      const bv = b.value;
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      let cmp;
      if (typeof av === 'string' && typeof bv === 'string') cmp = av.localeCompare(bv);
      else cmp = av > bv ? 1 : av < bv ? -1 : 0;
      return sort.direction === 'desc' ? -cmp : cmp;
    });
    return withValues.map((entry) => entry.row);
  }, [rows, sort, accessors]);

  function toggleSort(key) {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'desc' ? 'asc' : 'desc',
    }));
  }

  return { sortedRows, sort, toggleSort };
}

function SortableTh({ label, sortKey, sort, onSort, align = 'left', className = '' }) {
  const active = sort.key === sortKey;
  return (
    <th className={`${align === 'right' ? 'text-right' : 'text-left'} font-bold ${className}`}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={`inline-flex items-center gap-1 uppercase tracking-[0.14em] transition hover:text-[#F4F6F8] ${
          align === 'right' ? 'flex-row-reverse' : ''
        } ${active ? 'text-[#FF6EAF]' : 'text-[#68717A]'}`}
      >
        {label}
        <span className="text-[9px]">{active ? (sort.direction === 'desc' ? '▼' : '▲') : ''}</span>
      </button>
    </th>
  );
}

function StatTile({ label, value, hint }) {
  return (
    <div className="bg-[#0D1013] px-4 py-5" title={hint || undefined}>
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#68717A]">{label}</p>
      <p className="mt-2 font-mono text-2xl font-bold text-[#F4F6F8]">{value}</p>
      {hint ? <p className="mt-1 text-[10px] leading-4 text-[#68717A]">{hint}</p> : null}
    </div>
  );
}

function NotifToggle({ permission, onRequest }) {
  if (typeof window === 'undefined' || !('Notification' in window)) return null;

  if (permission === 'granted') {
    return (
      <div
        title="Browser notifications on — polls every 30 min"
        className="flex h-10 items-center gap-2 rounded-lg border border-[#34D399]/40 bg-[#34D399]/10 px-3 text-xs font-bold text-[#6EE7B7]"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 2a6 6 0 0 0-6 6v2.586l-.707.707A1 1 0 0 0 4 13h12a1 1 0 0 0 .707-1.707L16 10.586V8a6 6 0 0 0-6-6ZM10 18a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2Z" />
        </svg>
        Notifications on
      </div>
    );
  }

  if (permission === 'denied') {
    return (
      <div
        title="Notifications blocked in browser settings"
        className="flex h-10 items-center gap-2 rounded-lg border border-[#6A7680]/40 px-3 text-xs font-bold text-[#6A7680]"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 2a6 6 0 0 0-6 6v2.586l-.707.707A1 1 0 0 0 4 13h12a1 1 0 0 0 .707-1.707L16 10.586V8a6 6 0 0 0-6-6ZM10 18a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2Z" />
        </svg>
        Notifications blocked
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onRequest}
      title="Enable browser notifications for Strava sync errors"
      className="flex h-10 items-center gap-2 rounded-lg border border-[#333840] px-3 text-xs font-bold text-[#8A939D] transition hover:border-[#F72585] hover:text-[#E8ECF0]"
    >
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M10 2a6 6 0 0 0-6 6v2.586l-.707.707A1 1 0 0 0 4 13h12a1 1 0 0 0 .707-1.707L16 10.586V8a6 6 0 0 0-6-6ZM10 18a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2Z" />
      </svg>
      Enable notifications
    </button>
  );
}

function StravaSyncErrorsBanner({ users, notifPermission, onRequestNotifPermission }) {
  return (
    <SectionCard
      eyebrow="Strava"
      title="Sync errors"
      subtitle="Users whose Strava sync is currently failing (lastStravaSyncStatus === 'error'), polled every 30 min directly from Firestore — independent of the daily dashboard snapshot."
    >
      <div className="mb-4 flex justify-end">
        <NotifToggle permission={notifPermission} onRequest={onRequestNotifPermission} />
      </div>
      {users.length === 0 ? (
        <p className="text-xs leading-5 text-[#68717A]">No Strava sync errors right now.</p>
      ) : (
        <div className="space-y-2">
          {[...users]
            .sort((a, b) => String(b.lastStravaSyncAt || '').localeCompare(String(a.lastStravaSyncAt || '')))
            .map((u) => (
              <div
                key={u.uid}
                className="rounded-lg border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-xs leading-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono font-bold text-[#F4A6A6]">{u.uid}</p>
                  <p className="shrink-0 font-mono text-[10px] text-[#B98F8F]">{formatDateTime(u.lastStravaSyncAt)}</p>
                </div>
                <p className="mt-1 break-words font-mono text-[11px] text-[#D7A8A8]">{u.lastStravaSyncMessage || '(no message)'}</p>
              </div>
            ))}
        </div>
      )}
    </SectionCard>
  );
}

function SectionCard({ eyebrow, title, subtitle, children }) {
  return (
    <section className="rounded-xl border border-white/10 bg-[#12161A] p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F72585]">{eyebrow}</p>
      <h2 className="mt-2 text-xl font-black text-[#F4F6F8]">{title}</h2>
      {subtitle ? <p className="mt-1 max-w-3xl text-xs leading-5 text-[#8A939D]">{subtitle}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

// --- Journeys & events tab -------------------------------------------------
// Annotated screen walkthrough for stakeholders: each new/changed screen with
// the analytics event(s) that fire on it overlaid in place. Presentational only
// — no data fetch. Two axes are colour-coded so it is legible that the one-bike
// lock and the Premium-feature gate are SEPARATE systems (see D-176).
const JOURNEY_AXIS = {
  onboarding: { label: 'Onboarding', dot: '#4CC9F0', chip: 'border-[#4CC9F0]/40 bg-[#4CC9F0]/10 text-[#9BE0F6]' },
  lock: { label: 'One-bike lock', dot: '#F72585', chip: 'border-[#F72585]/40 bg-[#F72585]/10 text-[#FF9CCB]' },
  paywall: { label: 'Contextual paywall', dot: '#B5179E', chip: 'border-[#B5179E]/40 bg-[#B5179E]/10 text-[#E4A5D8]' },
  premium: { label: 'Premium-feature gate', dot: '#F9A03F', chip: 'border-[#F9A03F]/40 bg-[#F9A03F]/10 text-[#F7C48A]' },
};

function JourneyEventPill({ event, axis, note, top, left }) {
  const tone = JOURNEY_AXIS[axis] ?? JOURNEY_AXIS.lock;
  return (
    <div className="absolute z-10 -translate-x-1/2" style={{ top: `${top}%`, left: `${left}%` }}>
      <div className={`rounded-md border px-2 py-1 font-mono text-[10px] font-bold shadow-lg ${tone.chip}`}>
        {event}
      </div>
      {note ? <p className="mt-1 max-w-[150px] text-center text-[9px] leading-tight text-[#A8B0B8]">{note}</p> : null}
    </div>
  );
}

function JourneyFigure({ src, screen, axis, caption, pills = [] }) {
  const tone = JOURNEY_AXIS[axis] ?? JOURNEY_AXIS.lock;
  return (
    <figure className="flex flex-col">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={screen} className="block w-full" />
        {pills.map((p) => (
          <JourneyEventPill key={`${p.event}-${p.top}-${p.left}`} {...p} />
        ))}
      </div>
      <figcaption className="mt-3">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: tone.dot }} />
          <p className="text-sm font-black text-[#F4F6F8]">{screen}</p>
        </div>
        <p className="mt-1 text-xs leading-5 text-[#8A939D]">{caption}</p>
      </figcaption>
    </figure>
  );
}

function AxisLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {Object.values(JOURNEY_AXIS).map((a) => (
        <div key={a.label} className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: a.dot }} />
          <span className="text-xs font-semibold text-[#A8B0B8]">{a.label}</span>
        </div>
      ))}
      <div className="flex items-center gap-2">
        <span className="rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#D7DCE0]">event_name</span>
        <span className="text-xs text-[#68717A]">= GA4 event fired at this point</span>
      </div>
    </div>
  );
}

const JOURNEY_BASE = '/apps/dialled-mtb/journeys';

function JourneysTab() {
  return (
    <div className="space-y-7">
      <SectionCard
        eyebrow="Read me first"
        title="How to read these journeys"
        subtitle="Each phone screen below is a real build capture with the analytics events that fire on it pinned in place. Two enforcement systems run in parallel and are deliberately separate: the one-bike lock (which bike a free rider may edit) and the Premium-feature gate (whole features like the maintenance tab). Colour tells you which axis a screen belongs to."
      >
        <AxisLegend />
      </SectionCard>

      <SectionCard
        eyebrow="Journey 1 — Onboarding"
        title="From empty garage to a saved baseline"
        subtitle="A new free rider's first two minutes. The activation funnel these events feed is on the Engagement tab; here you can see where each one fires."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <JourneyFigure
            src={`${JOURNEY_BASE}/01-empty-garage.png`}
            screen="Empty garage prompt"
            axis="onboarding"
            caption="Shown when a signed-in rider has no bike. Three routes out: guided setup, direct add, or dismiss."
            pills={[
              { event: 'empty_garage_prompt_shown', axis: 'onboarding', top: 58, left: 50 },
              { event: 'empty_garage_prompt_cta_tapped', axis: 'onboarding', note: 'Get my setup numbers / add directly', top: 80, left: 50 },
              { event: 'empty_garage_prompt_dismissed', axis: 'onboarding', top: 93, left: 50 },
            ]}
          />
          <JourneyFigure
            src={`${JOURNEY_BASE}/02-quick-setup-save.png`}
            screen="Quick setup — save to garage"
            axis="onboarding"
            caption="Calculator output for a first-time rider. 'Save to my garage' creates the bike and starts its service history."
            pills={[
              { event: 'quick_setup', axis: 'onboarding', note: "params: terrain, riding_style, applied_to='new_bike'", top: 12, left: 50 },
            ]}
          />
          <JourneyFigure
            src={`${JOURNEY_BASE}/03-capability-checklist.png`}
            screen="Capability checklist"
            axis="onboarding"
            caption="Post-setup next-steps. Checked state is derived from real actions, never fabricated."
            pills={[
              { event: 'capability_checklist_shown', axis: 'onboarding', top: 46, left: 50 },
              { event: 'capability_checklist_item_tapped', axis: 'onboarding', note: "param: item", top: 66, left: 50 },
              { event: 'capability_checklist_dismissed', axis: 'onboarding', top: 44, left: 82 },
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Journey 2 — The one-bike lock"
        title="What a lapsed multi-bike rider sees"
        subtitle="A free rider keeps every bike, fully readable — but only their one active bike is editable. Lapsing loses capability, never data (D-168–176). The lock reads a server-trusted premium field, not the store SDK, so the UI never offers an edit the rules would reject."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <JourneyFigure
            src={`${JOURNEY_BASE}/05-bikes-list-locked.png`}
            screen="Bike list — one active, rest locked"
            axis="lock"
            caption="Exactly one bike is editable. The others show a Locked pill and a free, unlimited 'Set active' switch."
            pills={[
              { event: 'Active pill', axis: 'lock', note: 'the one editable bike', top: 34, left: 82 },
              { event: 'Locked pill', axis: 'lock', top: 55, left: 82 },
              { event: 'active_bike_switched', axis: 'lock', note: "'Set active' — free, no cooldown", top: 66, left: 24 },
            ]}
          />
          <JourneyFigure
            src={`${JOURNEY_BASE}/06-locked-bike-detail.png`}
            screen="Locked bike detail"
            axis="lock"
            caption="Status reads 'Locked (view-only)'. Edit & Setup are disabled with a lock glyph; Log ride stays free. The maintenance CTA is demoted so the lock message is not out-shouted."
            pills={[
              { event: 'Status: Locked (view-only)', axis: 'lock', top: 55, left: 32 },
              { event: 'locked_bike_edit_attempted', axis: 'lock', note: "field_group='metadata' (Edit) / 'setup' (Setup)", top: 78, left: 30 },
            ]}
          />
          <JourneyFigure
            src={`${JOURNEY_BASE}/07-paywall-locked-edit.png`}
            screen="Paywall — editing a locked bike"
            axis="paywall"
            caption="Reached from a disabled Edit/Setup tap. Copy names the exact blocked action and surfaces the free active-bike switch right here — the escape hatch at the point of friction."
            pills={[
              { event: 'paywall_shown', axis: 'paywall', note: "source='locked_bike_edit'", top: 20, left: 50 },
              { event: 'active_bike_switched', axis: 'lock', note: "'Make this my active bike — free' on the paywall", top: 40, left: 50 },
              { event: 'paywall_dismissed', axis: 'paywall', top: 14, left: 88 },
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Journey 3 — Contextual paywalls"
        title="One paywall, copy driven by where it was reached"
        subtitle="Every blocked action lands on a paywall that names the thing the rider was trying to do. The source param drives both the copy (config-tunable from Firestore, no release) and the conversion funnel per source."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <JourneyFigure
            src={`${JOURNEY_BASE}/04-quick-setup-apply.png`}
            screen="Quick setup — Apply to active bike"
            axis="lock"
            caption="For a free rider with a bike, quick setup applies to the ACTIVE bike (named), or offers a second bike behind Premium."
            pills={[
              { event: 'quick_setup', axis: 'onboarding', note: "applied_to='existing_bike'", top: 60, left: 50 },
              { event: 'paywall_shown', axis: 'paywall', note: "source='add_bike' — 'Add a new bike instead'", top: 90, left: 50 },
            ]}
          />
          <JourneyFigure
            src={`${JOURNEY_BASE}/08-paywall-add-bike.png`}
            screen="Paywall — add a second bike"
            axis="paywall"
            caption="Reached when a free rider tries to add bike #2. Copy sells 'the second bike', not 'unlimited bikes'."
            pills={[
              { event: 'paywall_shown', axis: 'paywall', note: "source='add_bike'", top: 22, left: 50 },
              { event: 'paywall_converted', axis: 'paywall', note: "on purchase — param: source", top: 84, left: 50 },
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Journey 4 — Premium-feature gate (a separate axis)"
        title="Whole features that are Premium regardless of active bike"
        subtitle="Distinct from the one-bike lock: these gate an entire capability (the maintenance tab, full service history) on premium status, not on which bike is active. A free rider hits these on ANY bike, including their active one."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <JourneyFigure
            src={`${JOURNEY_BASE}/09-maintenance-gate.png`}
            screen="Maintenance tab — Premium gate"
            axis="premium"
            caption="Reminders and due alerts are Premium. Free riders get service logging, history and interval counters on their active bike, but no reminders."
            pills={[
              { event: 'paywall_shown', axis: 'premium', note: "source='log_service' on upgrade tap", top: 66, left: 50 },
            ]}
          />
          <JourneyFigure
            src={`${JOURNEY_BASE}/10-service-history-gate.png`}
            screen="Service history — Premium gate"
            axis="premium"
            caption="The kept record — every DIY log and shop receipt — is Premium. Data a rider already logged stays viewable and exportable; the retention surface is the paid product."
            pills={[
              { event: 'paywall_shown', axis: 'premium', note: "source='log_service'", top: 44, left: 50 },
            ]}
          />
        </div>
      </SectionCard>
    </div>
  );
}

function FunnelChart({ funnel }) {
  const max = Math.max(1, ...funnel.map((step) => step.count));
  const registered = funnel.find((step) => step.stage === 'registered')?.count || 0;
  return (
    <div className="space-y-2.5">
      {funnel.map((step, index) => {
        const share = registered ? Math.round((step.count / registered) * 100) : 0;
        const prev = index > 0 ? funnel[index - 1].count : null;
        const drop = prev && prev > 0 ? Math.round(((prev - step.count) / prev) * 100) : 0;
        const bigDrop = index === 1 && drop >= 40;
        return (
          <div key={step.stage} className="grid grid-cols-[130px_1fr] items-center gap-3 sm:grid-cols-[160px_1fr]">
            <p className="text-xs font-semibold text-[#A8B0B8]">{step.label}</p>
            <div className="flex items-center gap-3">
              <div className="h-5 flex-1 overflow-hidden rounded-r-[4px] bg-white/[0.04]">
                <div
                  className="h-full rounded-r-[4px]"
                  style={{ width: `${Math.max(1.5, (step.count / max) * 100)}%`, background: COLOR_FREE }}
                  title={`${step.label}: ${step.count} users (${share}% of registered)`}
                />
              </div>
              <p className="w-28 shrink-0 font-mono text-xs text-[#F4F6F8]">
                {numberFormat.format(step.count)}
                <span className="ml-1.5 text-[#68717A]">{share}%</span>
              </p>
              {bigDrop ? (
                <span className="shrink-0 rounded-full border border-red-400/30 bg-red-400/10 px-2 py-0.5 text-[10px] font-black text-red-300">
                  −{drop}% cliff
                </span>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Keep GA4 cohorts separate from Firestore record timestamps.
function ReturnReport({ ga4 }) {
  const report = ga4?.retention;
  const events = new Map((ga4?.eventCounts || []).map(row => [row.eventName, row]));
  return (
    <SectionCard eyebrow="App use" title="Who came back?"
      subtitle="GA4 active users on each exact day after their first session. Includes pre-registration use and reflects analytics consent. Separate from saved records and subscription status.">
      {report?.days ? (
        <>
          <p className="mb-3 text-sm">First sessions from {report.start} to {report.end}. {report.thresholded && 'GA4 privacy thresholds may apply.'}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {report.days.map(({day, active, total, reported}) => (
              <StatTile key={day} label={`Day ${day}`}
                value={total ? `${active} / ${total}` : '—'}
                hint={`${total ? (100 * active / total).toFixed(1) + '% · ' : ''}${reported}/7 daily cohorts reported`} />
            ))}
          </div>
          <p className="mt-2 text-xs">Only reported dates contribute. Missing days are unknown. Small groups can fluctuate sharply.</p>
        </>
      ) : <p>{report?.error || ga4?.error || 'Refresh for a new snapshot. No retention data in this snapshot.'}</p>}
      <h3 className="mt-6 mb-2 font-bold">Screen visits · 30 complete days</h3>
      {ga4?.screens?.length ? ga4.screens.map(screen => (
        <p className="text-sm" key={screen.name}>{screen.name.replaceAll('_', ' ')} · {screen.users} users · {screen.views} views</p>
      )) : <p>{ga4?.screens ? 'No matching screens reported.' : 'Screen report unavailable.'}</p>}
      <p className="text-xs mt-2">Opening a screen requires no save. Screen totals include first visits and cannot identify which rider returned.</p>
      <h3 className="mt-6 mb-2 font-bold">Actions · 30 complete days</h3>
      <table className="w-full text-left text-sm">
        <thead><tr><th>Action</th><th>Users</th><th>Events</th></tr></thead>
        <tbody>{[
          ['quick_setup_saved', 'Quick setup saved'], ['setup_save', 'Setup saved'],
          ['ride_create', 'Ride creation events'], ['maintenance_counter_viewed', 'Counters viewed'],
          ['maintenance_complete', 'Task completed'], ['service_logged', 'Service logged'],
          ['advisor_generate', 'Advisor request'], ['paywall_shown', 'Paywall opened'],
          ['paywall_converted', 'Purchase callback'],
        ].map(([name, label]) => {
          const row = events.get(name);
          return <tr key={name}><td>{label}</td><td>{row?.users30d ?? '—'}</td><td>{row?.users30d == null ? '—' : row.last30d}</td></tr>;
        })}</tbody>
      </table>
      <p className="mt-2 text-xs">A dash means no reported row. Users overlap across actions. Purchase callbacks do not establish paid revenue.</p>
    </SectionCard>
  );
}

// Compact horizontal breakdown bars — same visual language as DistributionChart
// but for a plain labelled list rather than a numeric bucket histogram.
function BreakdownBars({ rows, totalHint }) {
  const max = Math.max(1, ...rows.map((row) => row.count));
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <div className="space-y-2">
      {rows.map((row) => {
        const share = total ? Math.round((row.count / total) * 100) : 0;
        return (
          <div key={row.label} className="grid grid-cols-[110px_1fr_auto] items-center gap-2.5">
            <p className="truncate text-[11px] font-semibold text-[#A8B0B8]" title={row.label}>{row.label}</p>
            <div className="h-4 overflow-hidden rounded-r-[4px] bg-white/[0.04]">
              <div
                className="h-full rounded-r-[4px]"
                style={{ width: `${Math.max(1.5, (row.count / max) * 100)}%`, background: COLOR_FREE }}
                title={`${row.label}: ${row.count} (${share}%)`}
              />
            </div>
            <p className="w-20 shrink-0 text-right font-mono text-[11px] text-[#F4F6F8]">
              {numberFormat.format(row.count)} <span className="text-[#68717A]">{share}%</span>
            </p>
          </div>
        );
      })}
      {totalHint ? <p className="mt-1 text-[10px] text-[#68717A]">{totalHint}</p> : null}
    </div>
  );
}

function Sparkline({ points, width = 560, height = 96 }) {
  if (!points?.length) return null;
  const max = Math.max(1, ...points.map((point) => point.sessions));
  const stepX = points.length > 1 ? width / (points.length - 1) : width;
  const coords = points.map((point, index) => ({
    x: index * stepX,
    y: height - 8 - (point.sessions / max) * (height - 20),
    ...point,
  }));
  const path = coords.map((coord, index) => `${index ? 'L' : 'M'}${coord.x.toFixed(1)},${coord.y.toFixed(1)}`).join(' ');
  const ga4Date = (value) => `${value.slice(6, 8)}/${value.slice(4, 6)}`;
  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="Sessions per day, last 30 days">
        <path d={path} fill="none" stroke={COLOR_FREE} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {coords.map((coord) => (
          <circle key={coord.date} cx={coord.x} cy={coord.y} r="7" fill="transparent">
            <title>{`${ga4Date(coord.date)} — ${coord.sessions} sessions`}</title>
          </circle>
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-[#68717A]">
        <span>{ga4Date(points[0].date)}</span>
        <span>peak {max}/day</span>
        <span>{ga4Date(points[points.length - 1].date)}</span>
      </div>
    </div>
  );
}

function CountryBars({ countries, limit = 8 }) {
  if (!Array.isArray(countries)) {
    return (
      <div className="rounded-lg border border-white/10 bg-[#0D1013] px-4 py-4 text-xs leading-5 text-[#8A939D]">
        Country data was added after this snapshot. Hit Refresh now to populate it.
      </div>
    );
  }
  const grouped = countries.reduce((totals, row) => {
    const country = String(row.country || 'Unknown').trim() || 'Unknown';
    const activeUsers = Number(row.activeUsers || 0);
    if (activeUsers > 0) totals.set(country, (totals.get(country) || 0) + activeUsers);
    return totals;
  }, new Map());
  const rows = [...grouped.entries()]
    .map(([country, activeUsers]) => ({ country, activeUsers }))
    .sort((a, b) => b.activeUsers - a.activeUsers);
  if (!rows.length) return <p className="text-xs text-[#68717A]">No country rows returned by GA4 yet.</p>;

  const total = rows.reduce((sum, row) => sum + row.activeUsers, 0);
  const visible = rows.slice(0, limit);
  const remainder = rows.slice(limit).reduce((sum, row) => sum + row.activeUsers, 0);
  const chartRows = remainder ? [...visible, { country: 'Other countries', activeUsers: remainder }] : visible;

  return (
    <div className="space-y-3">
      {chartRows.map((row, index) => {
        const share = (row.activeUsers / total) * 100;
        const label = share >= 10 ? `${share.toFixed(0)}%` : `${share.toFixed(1)}%`;
        return (
        <div key={row.country} className="grid grid-cols-[24px_minmax(88px,150px)_1fr_46px] items-center gap-3">
          <span className="font-mono text-[10px] text-[#68717A]">{String(index + 1).padStart(2, '0')}</span>
          <span className="truncate text-xs font-bold text-[#D7DCE0]" title={row.country}>{row.country}</span>
          <div className="h-3 overflow-hidden rounded-r bg-white/[0.04]">
            <div
              className="h-full rounded-r bg-[#F72585]"
              style={{ width: `${share}%` }}
              role="img"
              aria-label={`${row.country}: ${label} of GA4 country observations`}
            />
          </div>
          <span className="text-right font-mono text-xs font-bold text-[#F4F6F8]">{label}</span>
        </div>
        );
      })}
    </div>
  );
}

function dateKey(time) {
  return new Date(time).toISOString().slice(0, 10);
}

function enumerateDays(startTime, endTime) {
  const days = [];
  for (let time = startTime; time <= endTime; time += DAY_MS) days.push(dateKey(time));
  return days;
}

function carryForwardDaily(points, startTime, endTime, toTime) {
  const sorted = [...points].sort((a, b) => a.date.localeCompare(b.date));
  let pointIndex = 0;
  let latest = null;
  while (pointIndex < sorted.length && toTime(sorted[pointIndex].date) < startTime) {
    latest = sorted[pointIndex];
    pointIndex += 1;
  }
  return enumerateDays(startTime, endTime).flatMap((date) => {
    while (pointIndex < sorted.length && sorted[pointIndex].date <= date) {
      latest = sorted[pointIndex];
      pointIndex += 1;
    }
    return latest ? [{ date, value: latest.value }] : [];
  });
}

function integerScale(minValue, maxValue, { includeZero = false, targetSteps = 5 } = {}) {
  const scaleMin = includeZero ? 0 : minValue;
  const rawStep = Math.max(1, (maxValue - scaleMin) / targetSteps);
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const normalized = rawStep / magnitude;
  const nice = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  const step = Math.max(1, nice * magnitude);
  const min = includeZero ? 0 : Math.max(0, Math.floor(minValue / step) * step - step);
  const roundedMax = Math.ceil(maxValue / step) * step;
  const max = Math.max(min + step, roundedMax === maxValue ? roundedMax + step : roundedMax);
  const ticks = [];
  for (let value = min; value <= max; value += step) ticks.push(value);
  return { min, max, ticks };
}

function xAxisTicks(minT, maxT, rangeKey) {
  const allDays = enumerateDays(minT, maxT);
  if (rangeKey === 'week') return allDays;
  if (rangeKey === 'month') return allDays;

  const monthStarts = allDays.filter((day, index) => index === 0 || day.slice(0, 7) !== allDays[index - 1].slice(0, 7));
  if (rangeKey === 'year' || monthStarts.length <= 12) {
    return [...new Set([allDays[0], ...monthStarts, allDays[allDays.length - 1]])];
  }

  const stride = Math.max(1, Math.ceil(monthStarts.length / 10));
  return [...new Set([
    allDays[0],
    ...monthStarts.filter((_, index) => index % stride === 0),
    allDays[allDays.length - 1],
  ])];
}

function axisDate(date, rangeKey) {
  const options = rangeKey === 'year' || rangeKey === 'lifetime'
    ? { month: 'short', year: '2-digit' }
    : { day: 'numeric', month: 'short' };
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });
}

function TrendChart({ series, ariaLabel, carryForward = false, width = 560, height = 194 }) {
  const [rangeKey, setRangeKey] = useState('lifetime');
  const available = (series || []).filter((entry) => entry.points?.length);
  const allAvailablePoints = available.flatMap((entry) => entry.points);
  if (!allAvailablePoints.length) return null;

  const toTime = (date) => new Date(`${date}T00:00:00Z`).getTime();
  const availableTimes = allAvailablePoints.map((point) => toTime(point.date));
  const earliestT = Math.min(...availableTimes);
  const maxT = Math.max(...availableTimes);
  const selectedRange = TREND_RANGES.find((range) => range.key === rangeKey) || TREND_RANGES[3];
  const requestedMinT = selectedRange.days ? maxT - (selectedRange.days - 1) * DAY_MS : earliestT;
  const minT = Math.max(earliestT, requestedMinT);

  const drawn = available.map((entry) => ({
    ...entry,
    points: carryForward
      ? carryForwardDaily(entry.points, minT, maxT, toTime)
      : entry.points.filter((point) => {
        const time = toTime(point.date);
        return time >= minT && time <= maxT;
      }),
  })).filter((entry) => entry.points.length);
  const allPoints = drawn.flatMap((entry) => entry.points);
  const visibleValues = allPoints.map((point) => point.value);
  const { min: axisMin, max: axisMax, ticks: yTicks } = integerScale(
    Math.min(...visibleValues),
    Math.max(1, ...visibleValues),
    { includeZero: drawn.length > 1 },
  );
  const ticksX = xAxisTicks(minT, maxT, rangeKey);
  const padTop = 10;
  const padBottom = rangeKey === 'month' ? 52 : 38;
  const padRight = 44;
  const padLeft = 34;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const x = (date) => (maxT === minT ? padLeft + plotWidth / 2 : padLeft + ((toTime(date) - minT) / (maxT - minT)) * plotWidth);
  const y = (value) => padTop + plotHeight - ((value - axisMin) / (axisMax - axisMin)) * plotHeight;

  // Nudge end-of-line labels apart when two series finish close together.
  const endLabels = drawn.map((entry) => {
    const last = entry.points[entry.points.length - 1];
    return { name: entry.name, color: entry.color, x: x(last.date), y: y(last.value), value: last.value };
  }).sort((a, b) => a.y - b.y);
  for (let i = 1; i < endLabels.length; i += 1) {
    if (endLabels[i].y - endLabels[i - 1].y < 12) endLabels[i].y = endLabels[i - 1].y + 12;
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex rounded-lg border border-white/10 bg-[#0D1013] p-1"
          role="group"
          aria-label={`${ariaLabel} time range`}
        >
          {TREND_RANGES.map((range) => (
            <button
              key={range.key}
              type="button"
              onClick={() => setRangeKey(range.key)}
              aria-pressed={rangeKey === range.key}
              className={`rounded-md px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F72585] ${
                rangeKey === range.key
                  ? 'bg-[#F72585] text-white'
                  : 'text-[#7E8790] hover:bg-white/[0.05] hover:text-[#D7DCE0]'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
        <p className="font-mono text-[10px] text-[#68717A]">
          {formatDate(dateKey(minT))}–{formatDate(dateKey(maxT))}
        </p>
      </div>
      {drawn.length > 1 ? (
        <div className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-[#A8B0B8]">
          {drawn.map((entry) => (
            <span key={entry.name} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
              {entry.name}
              <span className="font-mono text-[#F4F6F8]">{numberFormat.format(entry.points[entry.points.length - 1].value)}</span>
            </span>
          ))}
        </div>
      ) : null}
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={ariaLabel}>
        {yTicks.map((value) => (
          <g key={value}>
            <line
              x1={padLeft}
              x2={padLeft + plotWidth}
              y1={y(value)}
              y2={y(value)}
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1"
            />
            <text
              x={padLeft - 7}
              y={y(value) + 3.5}
              textAnchor="end"
              fontSize="9"
              fontFamily="ui-monospace, monospace"
              fill="#68717A"
            >
              {numberFormat.format(value)}
            </text>
          </g>
        ))}
        {ticksX.map((date) => (
          <g key={date}>
            <line
              x1={x(date)}
              x2={x(date)}
              y1={padTop}
              y2={padTop + plotHeight}
              stroke="rgba(255,255,255,0.035)"
              strokeWidth="1"
            />
            <text
              x={x(date)}
              y={padTop + plotHeight + 14}
              textAnchor={rangeKey === 'month' ? 'end' : 'middle'}
              transform={rangeKey === 'month' ? `rotate(-50 ${x(date)} ${padTop + plotHeight + 14})` : undefined}
              fontSize={rangeKey === 'month' ? '7.5' : '8.5'}
              fontFamily="ui-monospace, monospace"
              fill="#68717A"
            >
              {axisDate(date, rangeKey)}
            </text>
          </g>
        ))}
        {drawn.map((entry) => (
          <path
            key={entry.name}
            d={entry.points.map((point, index) => `${index ? 'L' : 'M'}${x(point.date).toFixed(1)},${y(point.value).toFixed(1)}`).join(' ')}
            fill="none"
            stroke={entry.color}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
        {drawn.map((entry) =>
          entry.points.map((point) => (
            <circle
              key={`${entry.name}-${point.date}`}
              cx={x(point.date)}
              cy={y(point.value)}
              r={rangeKey === 'week' ? 2.5 : 1.75}
              fill={entry.color}
              stroke="#12161A"
              strokeWidth="1"
            >
              <title>{`${formatDate(point.date)} — ${numberFormat.format(point.value)} ${entry.name.toLowerCase()}`}</title>
            </circle>
          )),
        )}
        {endLabels.map((label) => (
          <text
            key={label.name}
            x={label.x + 6}
            y={label.y + 3.5}
            fontSize="11"
            fontFamily="ui-monospace, monospace"
            fill="#D7DCE0"
          >
            {numberFormat.format(label.value)}
          </text>
        ))}
      </svg>
    </div>
  );
}

function DistributionChart({ title, unitLabel, distribution }) {
  if (!distribution) return null;
  const { buckets, summary } = distribution;
  const max = Math.max(1, ...buckets.map((bucket) => bucket.count));
  const total = buckets.reduce((sum, bucket) => sum + bucket.count, 0);
  return (
    <div className="rounded-lg border border-white/10 bg-[#0D1013] p-4">
      <p className="text-xs font-bold text-[#D7DCE0]">{title}</p>
      <div className="mt-3 space-y-2">
        {buckets.map((bucket) => {
          const share = total ? Math.round((bucket.count / total) * 100) : 0;
          return (
            <div key={bucket.label} className="grid grid-cols-[52px_1fr_auto] items-center gap-2.5">
              <p className="text-right text-[11px] font-mono text-[#68717A]">{bucket.label}</p>
              <div className="h-4 overflow-hidden rounded-r-[4px] bg-white/[0.04]">
                <div
                  className="h-full rounded-r-[4px]"
                  style={{ width: `${Math.max(1.5, (bucket.count / max) * 100)}%`, background: COLOR_FREE }}
                  title={`${bucket.count} riders (${share}%)`}
                />
              </div>
              <p className="w-16 shrink-0 text-right font-mono text-[11px] text-[#F4F6F8]">{bucket.count}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/5 pt-3 text-[10px] text-[#68717A]">
        <span>Median <span className="text-[#D7DCE0]">{summary.median}</span> {unitLabel}</span>
        <span>Mean <span className="text-[#D7DCE0]">{summary.mean}</span></span>
        <span>P90 <span className="text-[#D7DCE0]">{summary.p90}</span></span>
        <span>Max <span className="text-[#D7DCE0]">{summary.max}</span></span>
      </div>
    </div>
  );
}

function SegmentBar({ pctValue, color }) {
  return (
    <div className="h-3.5 w-full overflow-hidden rounded-r-[3px] bg-white/[0.04]">
      <div className="h-full rounded-r-[3px]" style={{ width: `${Math.min(100, Math.max(pctValue > 0 ? 1.5 : 0, pctValue))}%`, background: color }} />
    </div>
  );
}

const EMPTY_GARAGE_PROMPT_EVENTS = {
  shown: 'empty_garage_prompt_shown',
  dismissed: 'empty_garage_prompt_dismissed',
  ctaTapped: 'empty_garage_prompt_cta_tapped',
};

function EmptyGaragePromptFunnel({ ga4, ga4Ready, bikesCreatedLast30d }) {
  if (!ga4Ready) {
    return (
      <SectionCard
        eyebrow="Onboarding"
        title="Empty-garage home prompt"
        subtitle="Shown → dismissed / tapped, plus platform-wide bike creation over the same window."
      >
        <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-4 py-4 text-xs leading-5 text-[#B9A98C]">
          GA4 access pending — {ga4?.error || 'not configured yet.'} This funnel needs GA4 event data to render.
        </div>
      </SectionCard>
    );
  }

  const eventMap = new Map((ga4.eventCounts || []).map((event) => [event.eventName, event]));
  const shown = eventMap.get(EMPTY_GARAGE_PROMPT_EVENTS.shown);
  const dismissed = eventMap.get(EMPTY_GARAGE_PROMPT_EVENTS.dismissed);
  const ctaTapped = eventMap.get(EMPTY_GARAGE_PROMPT_EVENTS.ctaTapped);

  if (!shown && !dismissed && !ctaTapped) {
    return (
      <SectionCard
        eyebrow="Onboarding"
        title="Empty-garage home prompt"
        subtitle="Shown → dismissed / tapped, plus platform-wide bike creation over the same window."
      >
        <div className="rounded-lg border border-white/10 bg-[#0D1013] px-4 py-4 text-xs leading-5 text-[#8A939D]">
          No {Object.values(EMPTY_GARAGE_PROMPT_EVENTS).join(' / ')} events in GA4 yet — this section fills in once the prompt has fired at least once.
        </div>
      </SectionCard>
    );
  }

  const shownLifetime = shown?.lifetime || 0;
  const dismissedLifetime = dismissed?.lifetime || 0;
  const ctaTappedLifetime = ctaTapped?.lifetime || 0;
  const shown30d = shown?.last30d || 0;
  const dismissed30d = dismissed?.last30d || 0;
  const ctaTapped30d = ctaTapped?.last30d || 0;
  const tapRate = pctOf(ctaTappedLifetime, shownLifetime);
  const dismissRate = pctOf(dismissedLifetime, shownLifetime);

  const rows = [
    { label: 'Shown', lifetime: shownLifetime, last30d: shown30d, pctOfShown: 100 },
    { label: 'Dismissed', lifetime: dismissedLifetime, last30d: dismissed30d, pctOfShown: dismissRate },
    { label: 'CTA tapped ("Add my bike")', lifetime: ctaTappedLifetime, last30d: ctaTapped30d, pctOfShown: tapRate },
  ];

  return (
    <SectionCard
      eyebrow="Onboarding"
      title="Empty-garage home prompt"
      subtitle="Shown → dismissed / tapped (GA4, aggregate). Platform-wide bikes created is shown alongside as a correlational signal, not per-tapper attribution — GA4 events can't be joined to individual users here."
    >
      <div className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[170px_1fr] items-center gap-3 sm:grid-cols-[200px_1fr]">
            <p className="text-xs font-semibold text-[#A8B0B8]">{row.label}</p>
            <div className="flex items-center gap-3">
              <SegmentBar pctValue={row.pctOfShown} color={COLOR_FREE} />
              <p className="w-40 shrink-0 font-mono text-xs text-[#F4F6F8]">
                {numberFormat.format(row.lifetime)}
                <span className="ml-1.5 text-[#68717A]">{row.pctOfShown}% of shown</span>
              </p>
              <p className="w-24 shrink-0 font-mono text-[11px] text-[#68717A]">{numberFormat.format(row.last30d)} / 30d</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg border border-white/10 bg-[#0D1013] px-4 py-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#68717A]">Bikes created, last 30 days (platform-wide)</p>
        <p className="mt-1.5 font-mono text-xl font-bold text-[#F4F6F8]">{numberFormat.format(bikesCreatedLast30d)}</p>
      </div>
    </SectionCard>
  );
}

function FeatureMatrix({ featureMatrix, freeTotal, premiumTotal }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-xs">
        <thead>
          <tr className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68717A]">
            <th className="pb-3 pr-4 font-bold">Feature</th>
            <th className="pb-3 pr-4 font-bold">
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: COLOR_FREE }} />
              Free ({freeTotal})
            </th>
            <th className="pb-3 pr-4 font-bold">
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: COLOR_PREMIUM }} />
              Premium ({premiumTotal})
            </th>
            <th className="pb-3 font-bold text-right">Events free / premium</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {featureMatrix.map((row) => (
            <tr key={row.feature}>
              <td className="py-2.5 pr-4 font-semibold text-[#A8B0B8]">{row.label || row.feature}</td>
              <td className="py-2.5 pr-4">
                <div className="flex items-center gap-2">
                  <SegmentBar pctValue={row.free.pctOfSegment} color={COLOR_FREE} />
                  <span className="w-20 shrink-0 font-mono text-[#F4F6F8]">{row.free.users} · {row.free.pctOfSegment}%</span>
                </div>
              </td>
              <td className="py-2.5 pr-4">
                <div className="flex items-center gap-2">
                  <SegmentBar pctValue={row.premium.pctOfSegment} color={COLOR_PREMIUM} />
                  <span className="w-20 shrink-0 font-mono text-[#F4F6F8]">{row.premium.users} · {row.premium.pctOfSegment}%</span>
                </div>
              </td>
              <td className="py-2.5 text-right font-mono text-[#8A939D]">
                {numberFormat.format(row.free.events)} / {numberFormat.format(row.premium.events)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const WEEKLY_COHORT_ACCESSORS = {
  weekStart: (row) => row.weekStart,
  registered: (row) => row.registered,
  bikeCreated: (row) => row.bikeCreated,
  setupComplete: (row) => row.setupComplete,
  stravaConnected: (row) => row.stravaConnected,
  rideLogged: (row) => row.rideLogged,
  premium: (row) => row.premium,
};

function WeeklyCohortsTable({ cohorts }) {
  const { sortedRows, sort, toggleSort } = useSortableRows(cohorts, 'registered', WEEKLY_COHORT_ACCESSORS);
  return (
    <div className="mt-6 overflow-x-auto">
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#68717A]">Weekly signup cohorts</p>
      <table className="w-full min-w-[640px] text-left text-xs">
        <thead>
          <tr className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68717A]">
            <SortableTh label="Week" sortKey="weekStart" sort={sort} onSort={toggleSort} className="pb-2.5 pr-4" />
            <SortableTh label="Registered" sortKey="registered" sort={sort} onSort={toggleSort} align="right" className="pb-2.5 pr-4" />
            <SortableTh label="Bike" sortKey="bikeCreated" sort={sort} onSort={toggleSort} align="right" className="pb-2.5 pr-4" />
            <SortableTh label="Setup" sortKey="setupComplete" sort={sort} onSort={toggleSort} align="right" className="pb-2.5 pr-4" />
            <SortableTh label="Strava" sortKey="stravaConnected" sort={sort} onSort={toggleSort} align="right" className="pb-2.5 pr-4" />
            <SortableTh label="Ride" sortKey="rideLogged" sort={sort} onSort={toggleSort} align="right" className="pb-2.5 pr-4" />
            <SortableTh label="Premium" sortKey="premium" sort={sort} onSort={toggleSort} align="right" className="pb-2.5" />
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {sortedRows.map((cohort) => (
            <tr key={cohort.weekStart}>
              <td className="py-2 pr-4 font-mono text-[#A8B0B8]">{formatDate(cohort.weekStart)}</td>
              <td className="py-2 pr-4 text-right font-mono text-[#F4F6F8]">{cohort.registered}</td>
              <td className="py-2 pr-4 text-right font-mono text-[#D7DCE0]">{cohort.bikeCreated}</td>
              <td className="py-2 pr-4 text-right font-mono text-[#D7DCE0]">{cohort.setupComplete}</td>
              <td className="py-2 pr-4 text-right font-mono text-[#D7DCE0]">{cohort.stravaConnected}</td>
              <td className="py-2 pr-4 text-right font-mono text-[#D7DCE0]">{cohort.rideLogged}</td>
              <td className="py-2 text-right font-mono text-[#D7DCE0]">{cohort.premium}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const RECENT_REGISTRANTS_ACCESSORS = {
  createdAt: (row) => row.createdAt,
  daysSinceSignup: (row) => row.daysSinceSignup,
  stravaConnected: (row) => (row.stravaConnected ? 1 : 0),
  aiUsed: (row) => (row.aiUsed ? 1 : 0),
};

function RecentRegistrantsTable({ registrants }) {
  const { sortedRows, sort, toggleSort } = useSortableRows(registrants, 'createdAt', RECENT_REGISTRANTS_ACCESSORS);
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-xs">
        <thead>
          <tr className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68717A]">
            <th className="pb-2.5 pr-4 font-bold">User</th>
            <SortableTh label="Signed up" sortKey="createdAt" sort={sort} onSort={toggleSort} className="pb-2.5 pr-4" />
            <SortableTh label="Days ago" sortKey="daysSinceSignup" sort={sort} onSort={toggleSort} align="right" className="pb-2.5 pr-4" />
            <SortableTh label="Strava" sortKey="stravaConnected" sort={sort} onSort={toggleSort} className="pb-2.5 pr-4" />
            <SortableTh label="Used AI" sortKey="aiUsed" sort={sort} onSort={toggleSort} className="pb-2.5" />
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {sortedRows.map((registrant) => (
            <tr key={registrant.uid}>
              <td className="py-2 pr-4 font-mono text-[#A8B0B8]" title={registrant.uid}>{registrant.uid.slice(0, 10)}…</td>
              <td className="py-2 pr-4 text-[#D7DCE0]">{formatDate(registrant.createdAt)}</td>
              <td className="py-2 pr-4 text-right font-mono text-[#F4F6F8]">{registrant.daysSinceSignup}</td>
              <td className="py-2 pr-4 text-[#D7DCE0]">{registrant.stravaConnected ? 'Yes' : '—'}</td>
              <td className="py-2 text-[#D7DCE0]">{registrant.aiUsed ? 'Yes' : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const TOP_EVENTS_ACCESSORS = {
  eventName: (row) => row.eventName,
  lifetime: (row) => row.lifetime,
  last30d: (row) => row.last30d,
};

function TopEventsTable({ events }) {
  const { sortedRows, sort, toggleSort } = useSortableRows(events, 'lifetime', TOP_EVENTS_ACCESSORS);
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] text-left text-xs">
        <thead>
          <tr className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68717A]">
            <SortableTh label="Event" sortKey="eventName" sort={sort} onSort={toggleSort} className="pb-3 pr-4" />
            <SortableTh label="Lifetime" sortKey="lifetime" sort={sort} onSort={toggleSort} align="right" className="pb-3 pr-4" />
            <SortableTh label="Last 30d" sortKey="last30d" sort={sort} onSort={toggleSort} align="right" className="pb-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {sortedRows.map((event) => (
            <tr key={event.eventName}>
              <td className="py-2 pr-4 font-mono text-[#A8B0B8]">{event.eventName}</td>
              <td className="py-2 pr-4 text-right font-mono text-[#F4F6F8]">{numberFormat.format(event.lifetime)}</td>
              <td className="py-2 text-right font-mono text-[#8A939D]">{numberFormat.format(event.last30d)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const RIDER_DETAIL_ACCESSORS = {
  uid: (row) => row.uid,
  plan: (row) => (row.isPremium ? 1 : 0),
  createdAt: (row) => row.createdAt,
  bikes: (row) => row.bikes,
  rides: (row) => row.rides,
  maintenanceEntries: (row) => row.maintenanceEntries,
  aiConversations: (row) => row.aiConversations,
  stravaConnected: (row) => (row.stravaConnected ? 1 : 0),
  daysToFirstBike: (row) => row.daysToFirstBike,
  lastActiveAt: (row) => row.lastActiveAt,
};

function RiderDetailTable({ users }) {
  const { sortedRows, sort, toggleSort } = useSortableRows(users, 'lastActiveAt', RIDER_DETAIL_ACCESSORS);
  return (
    <div className="overflow-x-auto border-t border-white/10 px-5 py-5 sm:px-6">
      <table className="w-full min-w-[860px] text-left text-xs">
        <thead>
          <tr className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68717A]">
            <SortableTh label="User" sortKey="uid" sort={sort} onSort={toggleSort} className="pb-3 pr-3" />
            <SortableTh label="Plan" sortKey="plan" sort={sort} onSort={toggleSort} className="pb-3 pr-3" />
            <SortableTh label="Signed up" sortKey="createdAt" sort={sort} onSort={toggleSort} className="pb-3 pr-3" />
            <SortableTh label="Bikes" sortKey="bikes" sort={sort} onSort={toggleSort} align="right" className="pb-3 pr-3" />
            <SortableTh label="Rides" sortKey="rides" sort={sort} onSort={toggleSort} align="right" className="pb-3 pr-3" />
            <SortableTh label="Maint." sortKey="maintenanceEntries" sort={sort} onSort={toggleSort} align="right" className="pb-3 pr-3" />
            <SortableTh label="AI" sortKey="aiConversations" sort={sort} onSort={toggleSort} align="right" className="pb-3 pr-3" />
            <SortableTh label="Strava" sortKey="stravaConnected" sort={sort} onSort={toggleSort} className="pb-3 pr-3" />
            <SortableTh label="Days to bike" sortKey="daysToFirstBike" sort={sort} onSort={toggleSort} align="right" className="pb-3 pr-3" />
            <SortableTh label="Last recorded action" sortKey="lastActiveAt" sort={sort} onSort={toggleSort} className="pb-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {sortedRows.map((row) => (
            <tr key={row.uid}>
              <td className="py-2 pr-3 font-mono text-[#A8B0B8]" title={row.uid}>{row.uid.slice(0, 10)}…</td>
              <td className="py-2 pr-3">
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase"
                  style={row.isPremium
                    ? { background: 'rgba(2,132,199,0.15)', color: '#7DC8F0', border: '1px solid rgba(2,132,199,0.4)' }
                    : { background: 'rgba(247,37,133,0.1)', color: '#FF6EAF', border: '1px solid rgba(247,37,133,0.3)' }}
                >
                  {row.isPremium ? 'Premium' : 'Free'}
                </span>
              </td>
              <td className="py-2 pr-3 text-[#D7DCE0]">{formatDate(row.createdAt)}</td>
              <td className="py-2 pr-3 text-right font-mono text-[#F4F6F8]">{row.bikes}</td>
              <td className="py-2 pr-3 text-right font-mono text-[#F4F6F8]">{row.rides}</td>
              <td className="py-2 pr-3 text-right font-mono text-[#F4F6F8]">{row.maintenanceEntries}</td>
              <td className="py-2 pr-3 text-right font-mono text-[#F4F6F8]">{row.aiConversations}</td>
              <td className="py-2 pr-3 text-[#D7DCE0]">{row.stravaConnected ? 'Yes' : '—'}</td>
              <td className="py-2 pr-3 text-right font-mono text-[#D7DCE0]">{row.daysToFirstBike ?? '—'}</td>
              <td className="py-2 text-[#D7DCE0]">{row.lastActiveAt ? formatDate(row.lastActiveAt) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AskPanel({ authenticatedFetch, tenantId, generatedAt }) {
  const [question, setQuestion] = useState('');
  const [thread, setThread] = useState([]);
  const [asking, setAsking] = useState(false);
  const [askError, setAskError] = useState('');
  const threadEndRef = useRef(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [thread, asking]);

  async function ask() {
    const trimmed = question.trim();
    if (!trimmed || asking) return;
    setAsking(true);
    setAskError('');
    const history = thread.slice(-6);
    setThread((current) => [...current, { role: 'user', content: trimmed }]);
    setQuestion('');
    try {
      const response = await authenticatedFetch('/api/stea/dialled-mtb/dashboard/ask', {
        method: 'POST',
        body: JSON.stringify({ tenantId, question: trimmed, history }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'The assistant could not answer.');
      setThread((current) => [...current, { role: 'assistant', content: payload.answer }]);
    } catch (error) {
      setAskError(error.message || 'The assistant could not answer.');
    } finally {
      setAsking(false);
    }
  }

  return (
    <SectionCard
      eyebrow="Ask the data"
      title="Interrogate the numbers in plain English"
      subtitle={`Answers come from the latest snapshot (${formatDateTime(generatedAt)}) — hit Refresh first if you want live numbers.`}
    >
      {thread.length > 0 ? (
        <div className="mb-4 max-h-96 space-y-3 overflow-y-auto rounded-lg border border-white/10 bg-[#0D1013] p-4">
          {thread.map((turn, index) => (
            <div key={`${turn.role}-${index}`} className={turn.role === 'user' ? 'text-right' : ''}>
              <div
                className={`inline-block max-w-[92%] whitespace-pre-wrap rounded-lg px-3.5 py-2.5 text-left text-sm leading-6 ${
                  turn.role === 'user'
                    ? 'border border-[#F72585]/30 bg-[#F72585]/10 text-[#F4F6F8]'
                    : 'border border-white/10 bg-[#12161A] text-[#C9D1D7]'
                }`}
              >
                {turn.content}
              </div>
            </div>
          ))}
          {asking ? <p className="text-xs text-[#68717A]">Analysing…</p> : null}
          <div ref={threadEndRef} />
        </div>
      ) : null}

      {askError ? (
        <div className="mb-3 rounded-lg border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-200">{askError}</div>
      ) : null}

      <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0D1013]">
        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
              event.preventDefault();
              void ask();
            }
          }}
          rows={3}
          placeholder="e.g. Which free users were active in the last 30 days, and what did they do?"
          className="w-full resize-vertical border-none bg-transparent px-4 py-3 text-sm text-[#F4F6F8] outline-none placeholder:text-[#68717A]"
        />
        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-3.5 py-2.5">
          <span className="text-[11px] text-[#68717A]">Snapshot data only — no PII beyond pseudonymous user ids. Cmd+Enter to send.</span>
          <button
            type="button"
            onClick={ask}
            disabled={asking || question.trim().length === 0}
            className={`rounded-lg px-4 py-2 text-xs font-black uppercase tracking-[0.1em] transition ${
              asking || question.trim().length === 0
                ? 'bg-white/10 text-[#68717A]'
                : 'bg-[#F72585] text-white hover:bg-[#FF6EAF]'
            }`}
          >
            {asking ? 'Analysing…' : 'Ask'}
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

export default function DialledDashboardClient() {
  const router = useRouter();
  const { currentTenant, loading: tenantLoading, isSuperAdmin, isWorkspaceAdmin } = useTenant();
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [snapshot, setSnapshot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('exec');
  const [stravaErrors, setStravaErrors] = useState([]);
  const [notifPermission, setNotifPermission] = useState('default');
  const knownStravaErrorUidsRef = useRef(null);

  const canAdmin = Boolean(isSuperAdmin || isWorkspaceAdmin);
  const hasWorkspace = workspaceAllowed(currentTenant);

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get('tab');
    setActiveTab(dashboardTab(tab));
  }, []);

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      setError(
        firebaseInitError
          ? 'The dashboard is unavailable because Firebase client configuration is invalid in this environment.'
          : 'The dashboard is unavailable in this environment.',
      );
      return undefined;
    }
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        const tab = new URLSearchParams(window.location.search).get('tab');
        router.replace('/apps/stea?next=' + encodeURIComponent(dashboardPath(tab)));
      }
    });
    return unsubscribe;
  }, [router]);

  const authenticatedFetch = useCallback(async (url, options = {}) => {
    if (!user) throw new Error('Sign in again to continue.');
    const token = await user.getIdToken();
    return fetch(url, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    });
  }, [user]);

  const loadSnapshot = useCallback(async () => {
    if (!user || !currentTenant?.id || !hasWorkspace || !canAdmin) return;
    setLoading(true);
    setError('');
    try {
      const response = await authenticatedFetch(`/api/stea/dialled-mtb/dashboard?tenantId=${encodeURIComponent(currentTenant.id)}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Could not load the dashboard.');
      setSnapshot(payload.snapshot || null);
    } catch (loadError) {
      setError(loadError.message || 'Could not load the dashboard.');
    } finally {
      setLoading(false);
    }
  }, [authenticatedFetch, canAdmin, currentTenant?.id, hasWorkspace, user]);

  useEffect(() => {
    void loadSnapshot();
  }, [loadSnapshot]);

  const loadStravaErrors = useCallback(async () => {
    if (!user || !currentTenant?.id || !hasWorkspace || !canAdmin) return;
    try {
      const response = await authenticatedFetch(`/api/stea/dialled-mtb/dashboard/strava-errors?tenantId=${encodeURIComponent(currentTenant.id)}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Could not load Strava sync errors.');
      setStravaErrors(payload.users || []);
    } catch {
      // Silent — this is a background poll; the main snapshot error banner covers hard failures.
    }
  }, [authenticatedFetch, canAdmin, currentTenant?.id, hasWorkspace, user]);

  // Initialise notification permission state
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotifPermission(Notification.permission);
    }
  }, []);

  // Poll for Strava sync errors every 30 min while the engagement tab is active
  useEffect(() => {
    if (activeTab !== 'engagement') return undefined;
    void loadStravaErrors();
    const id = setInterval(() => loadStravaErrors(), 30 * 60_000);
    return () => clearInterval(id);
  }, [activeTab, loadStravaErrors]);

  // Track newly-erroring users and fire browser notifications
  useEffect(() => {
    if (stravaErrors.length === 0) return;
    if (knownStravaErrorUidsRef.current === null) {
      knownStravaErrorUidsRef.current = new Set(stravaErrors.map((u) => u.uid));
      return;
    }
    const newErrors = stravaErrors.filter((u) => !knownStravaErrorUidsRef.current.has(u.uid));
    if (newErrors.length > 0 && notifPermission === 'granted') {
      const newest = newErrors[0];
      new Notification('Strava sync failing — Dialled MTB', {
        body: `${newest.uid}: ${newest.lastStravaSyncMessage?.slice(0, 120) || 'Strava sync error'}`,
        icon: '/favicon.ico',
        tag: `dialled-mtb-strava-${newest.uid}`,
      });
    }
    knownStravaErrorUidsRef.current = new Set(stravaErrors.map((u) => u.uid));
  }, [stravaErrors, notifPermission]);

  async function requestNotifPermission() {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    const result = await Notification.requestPermission();
    setNotifPermission(result);
  }

  async function refresh() {
    if (refreshing || !currentTenant?.id) return;
    setRefreshing(true);
    setError('');
    try {
      const response = await authenticatedFetch('/api/stea/dialled-mtb/dashboard', {
        method: 'POST',
        body: JSON.stringify({ tenantId: currentTenant.id }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Could not refresh the dashboard.');
      setSnapshot(payload.snapshot || null);
    } catch (refreshError) {
      setError(refreshError.message || 'Could not refresh the dashboard.');
    } finally {
      setRefreshing(false);
    }
  }

  function switchTab(tab) {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    if (dashboardTab(tab) !== 'exec') url.searchParams.set('tab', tab);
    else url.searchParams.delete('tab');
    window.history.replaceState(null, '', url.toString());
  }

  const totals = snapshot?.totals;
  const ga4 = snapshot?.ga4;
  const ga4Ready = ga4 && !ga4.error;
  const topEvents = useMemo(
    () => (ga4Ready ? (ga4.eventCounts || []).filter((event) => !GA4_DEFAULT_EVENTS.has(event.eventName)).slice(0, 12) : []),
    [ga4, ga4Ready],
  );

  if (!authReady || tenantLoading) {
    return <div className="flex min-h-[65vh] items-center justify-center bg-[#0D1013] text-sm text-[#8A939D]">Checking workspace access…</div>;
  }

  if (!auth) {
    return (
      <main className="min-h-[70vh] bg-[#0D1013] px-5 py-14 text-[#F4F6F8]">
        <div className="mx-auto max-w-2xl rounded-xl border border-red-400/20 bg-[#12161A] p-7">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F72585]">Analytics</p>
          <h1 className="mt-3 text-2xl font-black">Firebase configuration required</h1>
          <p className="mt-3 text-sm leading-6 text-[#C9A7B6]">{error}</p>
          <Link href="/apps/stea" className="mt-6 inline-flex rounded-lg border border-white/10 px-4 py-2 text-sm font-bold text-[#E8EBEE] hover:border-[#F72585]/50">Back to STEa</Link>
        </div>
      </main>
    );
  }

  if (!user) return null;

  if (!hasWorkspace || !canAdmin) {
    return (
      <main className="min-h-[70vh] bg-[#0D1013] px-5 py-14 text-[#F4F6F8]">
        <div className="mx-auto max-w-2xl rounded-xl border border-white/10 bg-[#12161A] p-7">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F72585]">Analytics</p>
          <h1 className="mt-3 text-2xl font-black">Workspace admin access required</h1>
          <p className="mt-3 text-sm leading-6 text-[#8A939D]">Select the Dialled MTB or ArcturusDC workspace with an admin account.</p>
          <div className="mt-6"><TenantSwitcher /></div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0D1013] px-4 py-8 text-[#F4F6F8] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1300px]">
        <header className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#7E8790]">
              <Link href="/apps/stea/dialled-mtb" className="transition hover:text-[#F72585]">Dialled MTB</Link>
              <span>/</span>
              <span className="text-[#F72585]">Analytics</span>
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Rider analytics</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#8A939D]">
              {snapshot?.schemaVersion >= 3
                ? `Rider figures exclude ${snapshot.excludedProfiles} internal and test profiles, including probable Play reviewers. GA4 totals may include test activity.`
                : 'Refresh to exclude known test profiles from rider figures.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68717A]">Data as of</p>
              <p className="font-mono text-xs text-[#D7DCE0]">{snapshot ? formatDateTime(snapshot.generatedAt) : '—'}</p>
            </div>
            <button
              type="button"
              onClick={refresh}
              disabled={refreshing || loading}
              className={`rounded-lg px-4 py-2.5 text-xs font-black uppercase tracking-[0.1em] transition ${
                refreshing || loading ? 'bg-white/10 text-[#68717A]' : 'bg-[#F72585] text-white hover:bg-[#FF6EAF]'
              }`}
            >
              {refreshing ? 'Refreshing…' : 'Refresh now'}
            </button>
            <TenantSwitcher />
          </div>
        </header>

        <nav className="mt-6 flex gap-2">
          {[
            ['exec', 'Exec summary'],
            ['engagement', 'Engagement & onboarding'],
            ['riders', 'Rider distribution'],
            ['journeys', 'Journeys & events'],
          ].map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              onClick={() => switchTab(tab)}
              aria-pressed={activeTab === tab}
              className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === tab
                  ? 'border-[#F72585]/60 bg-[#F72585]/10 text-[#FF6EAF]'
                  : 'border-white/10 bg-[#15191D] text-[#7E8790] hover:border-white/20 hover:text-[#D7DCE0]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {error ? (
          <div className="mt-5 rounded-lg border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</div>
        ) : null}

        {loading && !snapshot ? (
          <div className="mt-10 flex min-h-[30vh] items-center justify-center text-sm text-[#8A939D]">
            Building the first snapshot — this reads every collection and can take a few seconds…
          </div>
        ) : null}

        {snapshot ? (
          <div className="mt-7 space-y-7">
            {activeTab === 'exec' ? (
              <>
                {snapshot.trends ? (
                  <div className="grid gap-7 lg:grid-cols-2">
                    <SectionCard
                      eyebrow="Growth"
                      title="Registered users"
                      subtitle="Cumulative signups from Firebase user profiles (createdAt)."
                    >
                      <TrendChart
                        ariaLabel="Cumulative registered users over time"
                        carryForward
                        series={[{
                          name: 'Registered',
                          color: COLOR_FREE,
                          points: (snapshot.trends.registrations || []).map((point) => ({ date: point.date, value: point.count })),
                        }]}
                      />
                    </SectionCard>
                    <SectionCard
                      eyebrow="Plan mix"
                      title="Premium vs free"
                      subtitle="Daily counts from stored dashboard snapshots. Premium start dates aren't recorded retroactively, so this history begins with the first snapshot and grows one point per day."
                    >
                      {(snapshot.trends.premiumVsFree || []).length >= 2 ? (
                        <TrendChart
                          ariaLabel="Premium and free users per day"
                          series={[
                            {
                              name: 'Free',
                              color: COLOR_FREE,
                              points: snapshot.trends.premiumVsFree
                                .filter((point) => point.freeUsers != null)
                                .map((point) => ({ date: point.date, value: point.freeUsers })),
                            },
                            {
                              name: 'Premium',
                              color: COLOR_PREMIUM,
                              points: snapshot.trends.premiumVsFree
                                .filter((point) => point.premiumUsers != null)
                                .map((point) => ({ date: point.date, value: point.premiumUsers })),
                            },
                          ]}
                        />
                      ) : (
                        <div className="rounded-lg border border-white/10 bg-[#0D1013] px-4 py-4 text-xs leading-5 text-[#8A939D]">
                          Only {snapshot.trends.premiumVsFree?.length || 0} day(s) of snapshot history so far — the daily 05:00 UTC
                          snapshot adds a point each day. Current split: {numberFormat.format(totals.freeUsers)} free ·{' '}
                          {numberFormat.format(totals.premiumUsers)} premium.
                        </div>
                      )}
                    </SectionCard>
                  </div>
                ) : (
                  <div className="rounded-lg border border-white/10 bg-[#12161A] px-4 py-3 text-xs text-[#8A939D]">
                    Trend charts appear once a fresh snapshot is computed — hit Refresh now.
                  </div>
                )}

                <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
                  <StatTile label="Registered users" value={numberFormat.format(totals.registeredUsers)} />
                  <StatTile
                    label="Premium users"
                    value={numberFormat.format(totals.premiumUsers)}
                    hint="Active entitlement now; churned counts as free"
                  />
                  <StatTile label="Bike profiles" value={numberFormat.format(totals.bikeProfiles)} hint={totals.bikeProfilesArchived ? `+${totals.bikeProfilesArchived} archived` : undefined} />
                  <StatTile
                    label="Total rides"
                    value={numberFormat.format(totals.totalRides)}
                    hint={`${totals.ridesBySource.manual} manual · ${totals.ridesBySource.strava} Strava · ${totals.ridesBySource.health} Health`}
                  />
                  <StatTile label="Sessions" value={ga4Ready ? numberFormat.format(ga4.sessionsLifetime) : '—'} hint={ga4Ready ? `${numberFormat.format(ga4.sessions30d)} in last 30 days` : 'GA4 access pending'} />
                  <StatTile label="Strava connected" value={numberFormat.format(totals.stravaConnectedUsers)} />
                  <StatTile label="Maintenance users" value={numberFormat.format(totals.usersWithMaintenanceActivity)} hint={`${totals.usersWithMaintenanceDue} with tasks due`} />
                  <StatTile label="AI conversations" value={numberFormat.format(totals.aiConversations)} hint={`${totals.usersWithAi} users`} />
                  <StatTile label="Feedback items" value={numberFormat.format(totals.feedbackCount)} />
                  <StatTile label="Free users" value={numberFormat.format(totals.freeUsers)} />
                </section>

                <SectionCard
                  eyebrow="User funnel"
                  title="Where riders stop"
                  subtitle="Distinct users per stage, lifetime. Stages are independent counts, not sequentially gated."
                >
                  <FunnelChart funnel={snapshot.funnel} />
                </SectionCard>

                {snapshot.trends?.bikeAdoption?.points?.length ? (
                  <SectionCard
                    eyebrow="Onboarding"
                    title="% of free users who added at least one bike"
                    subtitle="Current free accounts with a known first bike date. Undated bikes cannot be placed on this chart."
                  >
                    <TrendChart
                      ariaLabel="Percentage of free users with at least one bike over time"
                      series={[{
                        name: 'Free, with a bike',
                        color: COLOR_FREE,
                        points: snapshot.trends.bikeAdoption.points.map((point) => ({ date: point.date, value: point.pctWithBike })),
                      }]}
                    />
                  </SectionCard>
                ) : null}

                <SectionCard
                  eyebrow="Sessions"
                  title="Daily sessions — last 30 days"
                  subtitle={ga4Ready ? 'Google Analytics, all users (aggregate — GA4 cannot split free vs premium).' : null}
                >
                  {ga4Ready ? (
                    <Sparkline points={ga4.dailySessions30d} />
                  ) : (
                    <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-4 py-4 text-xs leading-5 text-[#B9A98C]">
                      GA4 access pending — {ga4?.error || 'not configured yet.'} Grant the service account Viewer access on the GA4
                      property and set DIALLED_MTB_GA4_PROPERTY_ID, then hit Refresh.
                    </div>
                  )}
                </SectionCard>

                <SectionCard
                  eyebrow="Rider footprint"
                  title="Country distribution"
                  subtitle="Share of GA4 active-user country observations, normalized to 100%. This is not a percentage of registered Firestore riders: anonymous and pre-registration activity is included, and one person may appear in more than one country. City is deliberately not used."
                >
                  {ga4Ready ? (
                    <CountryBars countries={ga4.countryActiveUsers} />
                  ) : (
                    <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-4 py-4 text-xs leading-5 text-[#B9A98C]">
                      GA4 country data is unavailable — {ga4?.error || 'analytics is not configured yet.'}
                    </div>
                  )}
                </SectionCard>

                {ga4Ready && topEvents.length ? (
                  <SectionCard eyebrow="App events" title="Top GA4 events" subtitle="GA4 users, aggregate. Lifetime vs last 30 complete days.">
                    <TopEventsTable events={topEvents} />
                  </SectionCard>
                ) : null}
              </>
            ) : null}

            {activeTab === 'engagement' ? (
              <>
                {snapshot.schemaVersion >= 2 ? <ReturnReport ga4={ga4} /> :
                  <p>Legacy data includes imported rides and excludes setup edits. Refresh to calculate the new measures.</p>}
                <EmptyGaragePromptFunnel ga4={ga4} ga4Ready={ga4Ready} bikesCreatedLast30d={snapshot.onboarding.bikesCreatedLast30d} />

                <StravaSyncErrorsBanner
                  users={stravaErrors}
                  notifPermission={notifPermission}
                  onRequestNotifPermission={requestNotifPermission}
                />

                <SectionCard
                  eyebrow="Free vs premium"
                  title="Which features free riders actually touch"
                  subtitle="Share of each segment that has ever used the feature, with lifetime event volumes. Service dates describe recorded servicing, not app visits."
                >
                  <FeatureMatrix
                    featureMatrix={snapshot.engagement.featureMatrix}
                    freeTotal={totals.freeUsers}
                    premiumTotal={totals.premiumUsers}
                  />
                </SectionCard>

                <SectionCard
                  eyebrow="Maintenance"
                  title="Maintenance activity"
                  subtitle="Independent GA4 event totals. Home loads include refreshes and empty garages. Visibility requires at least half the card in view on instrumented builds.">
                  {snapshot.schemaVersion >= 2 && snapshot.maintenanceEngagementFunnel?.available ? (
                    <>
                      <table className="w-full text-left text-sm">
                        <thead><tr><th>Event</th><th>Lifetime</th><th>Last 30d</th></tr></thead>
                        <tbody>{snapshot.maintenanceEngagementFunnel.stages.map(row =>
                          <tr key={row.stage}><td>{row.label}</td><td>{row.lifetime}</td><td>{row.last30d}</td></tr>)}</tbody>
                      </table>
                      <p className="mt-3 text-xs">Older events may lack usable dimensions. A missing source cannot identify a navigation path.</p>
                      <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        <div className="rounded-lg border border-white/10 bg-[#0D1013] p-4">
                          <p className="text-xs font-bold text-[#D7DCE0]">Home loads by due count</p>
                          {snapshot.maintenanceEngagementFunnel.dueCountBreakdown?.available ? (
                            <div className="mt-3">
                              <BreakdownBars
                                rows={snapshot.maintenanceEngagementFunnel.dueCountBreakdown.buckets.map((bucket) => ({
                                  label: bucket.label,
                                  count: bucket.count,
                                }))}
                                totalHint="Home loads across all builds"
                              />
                            </div>
                          ) : (
                            <p className="mt-3 text-xs leading-5 text-[#68717A]">No dueCount data yet — waiting on post-registration events.</p>
                          )}
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#0D1013] p-4">
                          <p className="text-xs font-bold text-[#D7DCE0]">Viewed — split by how riders got there</p>
                          {snapshot.maintenanceEngagementFunnel.navSourceBreakdown?.available ? (
                            <div className="mt-3">
                              <BreakdownBars
                                rows={snapshot.maintenanceEngagementFunnel.navSourceBreakdown.sources.map((entry) => ({
                                  label: entry.navSource === 'home_due_card' ? 'Home due-tasks card' : ['(not set)', 'unknown'].includes(entry.navSource) ? 'Unattributed' : entry.navSource,
                                  count: entry.count,
                                }))}
                              />
                            </div>
                          ) : (
                            <p className="mt-3 text-xs leading-5 text-[#68717A]">No navSource data yet — waiting on post-registration events.</p>
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-4 py-4 text-xs leading-5 text-[#B9A98C]">
                      {snapshot.schemaVersion >= 2 ? snapshot.maintenanceEngagementFunnel?.reason || 'GA4 data unavailable.' : 'Refresh for corrected maintenance counts.'}
                    </div>
                  )}
                </SectionCard>

                <SectionCard
                  eyebrow="Activity"
                  title="How recently each segment was active"
                  subtitle="Recorded actions only. Includes bike creation, latest setup save, manual rides, service entries and AI. Excludes imports and read-only visits in version 2."
                >
                  <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2">
                    {['free', 'premium'].map((segment) => {
                      const stats = snapshot.engagement.activity[segment];
                      const segmentTotal = segment === 'free' ? totals.freeUsers : totals.premiumUsers;
                      return (
                        <div key={segment} className="bg-[#0D1013] px-5 py-5">
                          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#68717A]">
                            <span className="h-2 w-2 rounded-full" style={{ background: segment === 'free' ? COLOR_FREE : COLOR_PREMIUM }} />
                            {segment} ({segmentTotal})
                          </p>
                          <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                            <div><dt className="text-[#68717A]">Active 7d</dt><dd className="mt-0.5 font-mono text-lg font-bold text-[#F4F6F8]">{stats.active7d}</dd></div>
                            <div><dt className="text-[#68717A]">Active 30d</dt><dd className="mt-0.5 font-mono text-lg font-bold text-[#F4F6F8]">{stats.active30d}</dd></div>
                            <div><dt className="text-[#68717A]">No dated action</dt><dd className="mt-0.5 font-mono text-lg font-bold text-[#F4F6F8]">{stats.neverActive}</dd></div>
                            <div><dt className="text-[#68717A]">Avg dated records / active account / 30d</dt><dd className="mt-0.5 font-mono text-lg font-bold text-[#F4F6F8]">{stats.avgEventsPerActive30d}</dd></div>
                          </dl>
                        </div>
                      );
                    })}
                  </div>
                </SectionCard>

                <SectionCard
                  eyebrow="Sign-in diagnostics · GA4"
                  title="Profile failures"
                  subtitle="Attempts in the last 30 complete days, including returning sessions. Only consenting devices with reporting enabled can appear. Test activity may be included."
                >
                  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
                    {['profile_lookup_failed', 'profile_create_failed'].map((name, index) => {
                      const event = ga4Ready && ga4.eventCounts?.find(row => row.eventName === name);
                      return <StatTile key={name} label={index ? 'Create failed' : 'Lookup failed'}
                        value={event ? numberFormat.format(event.last30d) : '—'}
                        hint={!ga4Ready ? 'GA4 unavailable' : event ? 'Reported attempts' : 'No reports yet'} />;
                    })}
                  </div>
                </SectionCard>

                <SectionCard
                  eyebrow="Onboarding"
                  title="Registration → first bike"
                  subtitle={snapshot.schemaVersion >= 2
                    ? `${snapshot.onboarding.pctNeverCreatedBike}% have no bike record. Median time among known dates is ${snapshot.onboarding.medianDaysToFirstBike ?? '—'} whole days.`
                    : 'Legacy snapshot. Refresh to separate missing timestamps from absent bikes.'}
                >
                  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-3">
                    {[
                      ['Under 24h', snapshot.onboarding.timeToFirstBike.sameDay],
                      ['1–3 days', snapshot.onboarding.timeToFirstBike.d1to3],
                      ['4–7 days', snapshot.onboarding.timeToFirstBike.d4to7],
                      ['8+ days', snapshot.onboarding.timeToFirstBike.d8plus],
                      [snapshot.schemaVersion >= 2 ? 'No bike' : 'No dated bike', snapshot.onboarding.timeToFirstBike.never],
                      ...(snapshot.schemaVersion >= 2 ? [['Unknown date', snapshot.onboarding.timeToFirstBike.unknown]] : []),
                    ].map(([label, value]) => (
                      <StatTile key={label} label={label} value={numberFormat.format(value)} />
                    ))}
                  </div>

                  {snapshot.onboarding.weeklyCohorts.length ? (
                    <WeeklyCohortsTable cohorts={snapshot.onboarding.weeklyCohorts} />
                  ) : null}

                  {snapshot.onboarding.recentRegistrantsWithoutBike.length ? (
                    <div className="mt-6">
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#68717A]">
                        Registered in the last 30 days, garage still empty — the re-engagement list ({snapshot.onboarding.recentRegistrantsWithoutBike.length})
                      </p>
                      <RecentRegistrantsTable registrants={snapshot.onboarding.recentRegistrantsWithoutBike} />
                    </div>
                  ) : null}
                </SectionCard>
              </>
            ) : null}

            {activeTab === 'riders' ? (
              <>
                <SectionCard
                  eyebrow="Rider distribution"
                  title="How usage is spread across the whole user base"
                  subtitle="Every rider counted once, free and premium together — shows whether activity is concentrated in a few power users or spread evenly. Pseudonymous uids only."
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <DistributionChart title="Bikes per rider" unitLabel="bikes" distribution={snapshot.distributions?.bikes} />
                    <DistributionChart title="Rides per rider" unitLabel="rides" distribution={snapshot.distributions?.rides} />
                    <DistributionChart title="Maintenance logs per rider" unitLabel="logs" distribution={snapshot.distributions?.maintenanceEntries} />
                    <DistributionChart title="AI conversations per rider" unitLabel="conversations" distribution={snapshot.distributions?.aiConversations} />
                  </div>
                </SectionCard>

                <details className="group rounded-xl border border-white/10 bg-[#12161A]" open>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 outline-none transition hover:bg-white/[0.02] sm:px-6 [&::-webkit-details-marker]:hidden">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F72585]">Rider detail</p>
                      <h2 className="mt-1 text-xl font-black">Every rider, most recently active first</h2>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#8A939D] group-open:text-[#FF6EAF]">
                      <span className="group-open:hidden">Open table</span>
                      <span className="hidden group-open:inline">Hide table</span>
                    </span>
                  </summary>
                  <RiderDetailTable users={snapshot.users} />
                </details>
              </>
            ) : null}

            <AskPanel authenticatedFetch={authenticatedFetch} tenantId={currentTenant.id} generatedAt={snapshot.generatedAt} />
          </div>
        ) : null}

        {/* Journeys tab is a static stakeholder walkthrough — renders without a snapshot. */}
        {activeTab === 'journeys' ? (
          <div className="mt-7">
            <JourneysTab />
          </div>
        ) : null}
      </div>
    </main>
  );
}
