'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { caseReport, scenarios, assessEvidence, applyTamper, RESPONSE_WINDOW } from '@/lib/orbit/creditCase';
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
};
// Record states from integrityLabel (D-SITE-110): "fails" only for a record whose own hash or link breaks.
const RECORD_STATE = {
  anchored: 'unchanged since anchored',
  'after-last-anchor': 'not yet anchored',
  'cant-confirm': 'can’t be confirmed against the time-stamp',
  fails: 'fails the integrity check',
};
const RECORD_PHRASE = { 'after-last-anchor': 'is not yet anchored', 'cant-confirm': 'can’t be confirmed', fails: 'fails the integrity check' };
const shortDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' });

function download(report) {
  const href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = href;
  link.download = 'Orbit-CF-017-fictional-summary.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

const RESPONSE = { amended: 'entry corrected', 'no-change': 'no change', 'information-requested': 'information requested' };

function OutcomeTiming({ timing }) {
  if (!timing) return <span>Correction not submitted</span>;
  return <span>{timing.open
    ? `No outcome yet · ${timing.elapsed} days since submission (as at ${shortDate(timing.to)})`
    : `Outcome on ${shortDate(timing.to)} · ${timing.elapsed} ${timing.elapsed === 1 ? 'day' : 'days'} after submission`}</span>;
}

function responseRecords(r) {
  const lines = [
    r.records.referral !== 'anchored' && `Agency ${r.referredBy}’s referral record ${RECORD_PHRASE[r.records.referral]}`,
    r.records.reply && r.records.reply !== 'anchored' && `Our response record ${RECORD_PHRASE[r.records.reply]}`,
  ].filter(Boolean);
  return lines.length ? `${lines.join('. ')}.` : 'Records: unchanged since anchored';
}

function ResponseClock({ response }) {
  if (!response) return null;
  const r = response;
  return <div className={s.clock}>
    <dt>Our response to Agency {r.referredBy}’s referral {r.disputeRef}</dt>
    <dd>{r.open ? `○ No response yet · day ${r.elapsed} of ${RESPONSE_WINDOW.days}` : `✓ Responded on ${shortDate(r.to)} (${RESPONSE[r.responseCode]}) · day ${r.elapsed} of ${RESPONSE_WINDOW.days}`}{r.withinWindow ? '' : ' · past the 14 days'}</dd>
    <dd className={s.meta}>{responseRecords(r)}</dd>
  </div>;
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
          <div className={s.title}><h2>Case history</h2><span>{report.records.length} records</span></div>
          <ol>{report.records.map(record =>
            <li key={record.ref}>
              <span>{record.date}</span>
              <div><strong>{record.source}</strong> <small>{record.ref}</small><p>{record.detail}</p></div>
            </li>
          )}</ol>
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
                  </dd>}
                </div>;
              })}
                <div><dt>Visible on both reports</dt><dd>{report.display}</dd></div>
                {assessed && <ResponseClock response={assessed.response}/>}
              </dl>
              {assessed?.response && <p className={s.note}>The {RESPONSE_WINDOW.days} days run from Agency {assessed.response.referredBy}’s referral on {shortDate(assessed.response.from)} to our response, {RESPONSE_WINDOW.label}. Agency outcomes have no deadline here; they are timed from our submission. Dates are fictional.</p>}
              <h3>Suggested reply</h3><p>“{report.reply}”</p>
              <h3>Next action</h3><p>{report.next}</p>
            </>}
          </div>
          <button className={s.action} onClick={() => {
            if (revealed) return download({ ...report, evidence: assessed ?? null });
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
