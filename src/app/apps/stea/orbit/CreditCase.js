'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { caseReport, scenarios, assessEvidence, applyTamper, evidenceReply, caseHistory, creditDemoEvents, CASE_BACKGROUND, RESPONSE_LABELS, RESPONSE_WINDOW } from '@/lib/orbit/creditCase';
import { loadCreditBundle } from '@/lib/orbit/creditBundle';
import { verifyPublicChain } from '@/lib/orbit/verifyPublic';
import CheckYourself from './CheckYourself';
import { trackOrbit } from './TrackedLink';
import s from './orbit.module.css';

const STATUS = {
  'confirmed-by-agency': '✓ Confirmed by the agency',
  'receipt-only': '○ Batch receipt only',
  missing: '○ No record from the agency',
  rejected: '✗ Rejected by the agency',
  contradictory: '! Contradictory replies',
  'reference-changed': '? Found, reference changed',
};
// Record states in the tamper table's detection language (D-SITE-111): "changed" only for the record edited.
const RECORD_STATE = {
  covered: 'unchanged · covered by the time-stamp',
  'not-yet-covered': 'not yet time-stamped',
  'not-covered': 'not covered by the time-stamp (a later record was changed)',
  'after-change': 'not covered by the time-stamp (an earlier record was changed)',
  'changed-here': 'changed since the time-stamp',
};
const shortDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' });

function download(report) {
  const href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = href;
  link.download = 'Orbit-CF-017-fictional-summary.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

function OutcomeTiming({ timing }) {
  if (!timing) return <span>Correction not submitted</span>;
  return <span>{timing.open
    ? `No outcome yet · ${timing.elapsed} days since submission (as at ${shortDate(timing.to)})`
    : `Outcome on ${shortDate(timing.to)} · ${timing.elapsed} ${timing.elapsed === 1 ? 'day' : 'days'} after submission`}</span>;
}

function responseRecords(r) {
  const lines = [
    r.records.referral !== 'covered' && `Agency ${r.referredBy}’s referral record: ${RECORD_STATE[r.records.referral]}`,
    r.records.reply && r.records.reply !== 'covered' && `Our response record: ${RECORD_STATE[r.records.reply]}`,
  ].filter(Boolean);
  return lines.length ? `${lines.join('. ')}.` : 'Records: unchanged · covered by the time-stamp';
}

/** One clock per referring agency (D-SITE-121). */
export function ResponseClocks({ responses }) {
  return responses.map((r) => <div key={r.referredBy} className={s.clock}>
    <dt>Our response to Agency {r.referredBy}’s referral {r.disputeRef}</dt>
    <dd>{r.open ? `○ No response yet · day ${r.elapsed} of ${RESPONSE_WINDOW.days}` : `✓ Responded on ${shortDate(r.to)} (${RESPONSE_LABELS[r.responseCode]}) · day ${r.elapsed} of ${RESPONSE_WINDOW.days}`}{r.withinWindow ? '' : ' · past the 14 days'}</dd>
    <dd className={s.meta}>{responseRecords(r)}</dd>
  </div>);
}

/** Loads the scenario's anchored records and keeps the browser check current, tampered or not. */
function useEvidence(scenario) {
  const [bundle, setBundle] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [tamperId, setTamperId] = useState(null);
  const [check, setCheck] = useState(null);

  useEffect(() => {
    let live = true;
    setBundle(null);
    setCheck(null);
    setTamperId(null);
    setLoadError(null);
    loadCreditBundle(scenario).then((b) => live && setBundle(b)).catch((e) => live && setLoadError(e.message));
    return () => { live = false; };
  }, [scenario]);

  useEffect(() => {
    if (!bundle) return undefined;
    let live = true;
    const chains = applyTamper(bundle.chains, tamperId);
    (async () => {
      const verifications = {};
      for (const [orgId, events] of Object.entries(chains)) verifications[orgId] = await verifyPublicChain(events, bundle.anchors[orgId]);
      if (live) setCheck({ tamperId, chains, verifications, assessment: assessEvidence({ chains }, verifications) });
    })();
    return () => { live = false; };
  }, [bundle, tamperId]);

  return { bundle, loadError, tamperId, setTamperId, check };
}

export default function CreditCase({ onSandbox, children }) {
  const history = useRef(null);
  const assessment = useRef(null);
  const [scenario, setScenario] = useState('receipt');
  const [revealed, setRevealed] = useState(false);
  const report = caseReport(scenario);
  const evidence = useEvidence(scenario);
  const assessed = evidence.check?.assessment;
  // The chains as checked, edits included, so the history and the call preparation read the same records.
  // Until they load, the payloads they were built from (D-SITE-121).
  const records = caseHistory(evidence.check?.chains ?? creditDemoEvents(scenario).payloads, evidence.check?.verifications);
  // The reply follows the records as checked (spec §6), so it can never contradict the chips.
  const advice = assessed ? evidenceReply(assessed) : { reply: report.reply, next: report.next };

  return <div className={s.orbit}>
    <nav className={s.nav} aria-label="Orbit">
      <Link href="/apps/stea/orbit" className={s.brand}>
        <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
          <ellipse cx="18" cy="18" rx="18" ry="6" transform="rotate(-36 18 18)" stroke="currentColor" strokeWidth="1.7" fill="none"/>
          <circle cx="30" cy="6" r="4" fill="currentColor" className={s.dot}/>
        </svg>Orbit
      </Link>
      {onSandbox ? <button onClick={onSandbox}>Open shared sandbox →</button> :
        <a href="mailto:hello@arcturusdc.com?subject=Orbit%20credit%20file%20walkthrough">Request a walkthrough ↗</a>}
    </nav>
    <div className={s.wrap}>
      {children ?? <header className={s.intro}>
        <div>
          <p className={s.kicker}>Credit file review &nbsp; / &nbsp; Fictional case CF–017</p>
          <h1>Can we tell the customer it’s fixed?</h1>
          <p>Orbit helps complaints teams trace a disputed payment across a lender and two credit reference agencies. Review the records, then decide what you can say on the next call.</p>
        </div>
        <blockquote>“I paid on time. You told me you’d corrected the missed payment. Why does it still show on one of my reports?”<footer>Customer call · November</footer></blockquote>
      </header>}
      <section className={s.desk} aria-label="Interactive case review" id="case">
        <div className={s.file} ref={history}>
          <div className={s.title}><h2>Case history</h2><span>{records.length} records</span></div>
          <ol>{records.map(record =>
            <li key={record.id}>
              <span>{shortDate(record.occurredAt)}</span>
              <div><strong>{record.source}</strong> <small>{record.ref}</small><p>{record.detail}</p>
                {record.changed && <p className={s.changedHere}>{RECORD_STATE['changed-here']}</p>}</div>
            </li>
          )}</ol>
          <p className={s.note}>Background, not on a chain: {CASE_BACKGROUND.source.toLowerCase()} {CASE_BACKGROUND.ref}. {CASE_BACKGROUND.detail}</p>
        </div>
        <div className={s.review} ref={assessment}>
          <div className={s.title}><h2>Call preparation</h2>
            <button onClick={() => { setScenario('receipt'); setRevealed(false); history.current.scrollIntoView(); }}>Start over</button>
          </div>
          <label>Agency B response
            <select value={scenario} onChange={e => { setScenario(e.target.value); trackOrbit(`scenario_${e.target.value}`); }}>
              {scenarios.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <p>Change the response to see how it affects the case.</p>
          <div aria-live="polite">
            {!revealed ? <>
              <h3>Have both agencies applied correction C17?</h3>
              <p>Compare the references on each reply. What would you check before promising the customer an outcome?</p>
            </> : <>
              <dl>{Object.entries(report.agencies).map(([agency, status]) => {
                const a = assessed?.agencies[agency];
                return <div key={agency} className={s.agency}>
                  <dt>Agency {agency}</dt>
                  <dd>{a
                    ? <span className={`${s.chip} ${s[`chip-${a.status}`]}`}>{STATUS[a.status]}</span>
                    : <span className={status === 'Applied' ? s.good : s.open}>{status}</span>}</dd>
                  {a && <dd className={s.meta}>
                    Record: {a.recordState ? RECORD_STATE[a.recordState] : 'none to check'}<br/>
                    <OutcomeTiming timing={a.outcomeTiming}/>
                    {a.submissionReferenceChanged && <><br/>Our submission’s reference was changed since the time-stamp.</>}
                  </dd>}
                </div>;
              })}
                <div><dt>Visible on both reports</dt><dd>{report.display}</dd></div>
                {assessed && <ResponseClocks responses={assessed.responses}/>}
              </dl>
              {assessed?.responses.length > 0 && <p className={s.note}>The {RESPONSE_WINDOW.days} days run from {assessed.responses.map((r) => `Agency ${r.referredBy}’s referral on ${shortDate(r.from)}`).join(' and ')} to our response, {RESPONSE_WINDOW.label}. Agency outcomes have no deadline here; they are timed from our submission. Dates are fictional.</p>}
              <h3>Suggested reply</h3><p>“{advice.reply}”</p>
              <h3>Next action</h3><p>{advice.next}</p>
            </>}
          </div>
          <button className={s.action} onClick={() => {
            if (revealed) return download({ ...report, records, background: CASE_BACKGROUND, ...advice, evidence: assessed ?? null });
            setRevealed(true);
            requestAnimationFrame(() => assessment.current?.scrollIntoView());
          }}>
            {revealed ? 'Download demo summary (JSON) ↓' : 'Reveal case assessment →'}
          </button>
          <p className={s.note}>Fictional records only. This exercise runs in your browser and has no connection to a lender or credit agency.</p>
        </div>
      </section>
      <CheckYourself scenario={scenario} bundle={evidence.bundle} check={evidence.check}
        tamperId={evidence.tamperId} onTamper={evidence.setTamperId} loadError={evidence.loadError}/>
    </div>
  </div>;
}
