'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { caseReport, scenarios } from '@/lib/orbit/creditCase';
import s from './orbit.module.css';

function download(report) {
  const href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = href;
  link.download = 'Orbit-CF-017-fictional-summary.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

export default function CreditCase({ onSandbox }) {
  const history = useRef(null);
  const assessment = useRef(null);
  const [scenario, setScenario] = useState('receipt');
  const [revealed, setRevealed] = useState(false);
  const report = caseReport(scenario);

  return <div className={s.orbit}>
    <nav className={s.nav} aria-label="Orbit">
      <Link href="/apps/stea/orbit" className={s.brand}>
        <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
          <ellipse cx="18" cy="18" rx="18" ry="6" transform="rotate(-36 18 18)" stroke="currentColor" strokeWidth="1.7" fill="none"/>
          <circle cx="30" cy="6" r="4" fill="#00826c"/>
        </svg>Orbit
      </Link>
      {onSandbox ? <button onClick={onSandbox}>Open shared sandbox →</button> :
        <a href="mailto:hello@arcturusdc.com?subject=Orbit%20credit%20file%20walkthrough">Request a walkthrough ↗</a>}
    </nav>
    <div className={s.wrap}>
      <header className={s.intro}>
        <div>
          <p className={s.kicker}>Credit file review &nbsp; / &nbsp; Fictional case CF–017</p>
          <h1>Can we tell the customer <em>it’s fixed?</em></h1>
          <p>Orbit helps complaints teams trace a disputed payment across a lender and two credit reference agencies. Review the records, then decide what you can say on the next call.</p>
        </div>
        <blockquote>“I paid on time. You told me you’d corrected the missed payment. Why does it still show on one of my reports?”<footer>Customer call · November</footer></blockquote>
      </header>
      <section className={s.desk} aria-label="Interactive case review">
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
            <select value={scenario} onChange={e => setScenario(e.target.value)}>
              {scenarios.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <p>Change the response to see how it affects the case.</p>
          <div aria-live="polite">
            {!revealed ? <>
              <h3>Have both agencies applied correction C17?</h3>
              <p>Compare the references on each reply. What would you check before promising the customer an outcome?</p>
            </> : <>
              <dl>{Object.entries(report.agencies).map(([agency, status]) =>
                <div key={agency}><dt>Agency {agency}</dt><dd className={status === 'Applied' ? s.good : s.open}>{status}</dd></div>)}
                <div><dt>Visible on both reports</dt><dd>{report.display}</dd></div>
              </dl>
              <h3>Suggested reply</h3><p>“{report.reply}”</p>
              <h3>Next action</h3><p>{report.next}</p>
            </>}
          </div>
          <button className={s.action} onClick={() => {
            if (revealed) return download(report);
            setRevealed(true);
            requestAnimationFrame(() => assessment.current?.scrollIntoView());
          }}>
            {revealed ? 'Download demo summary (JSON) ↓' : 'Reveal case assessment →'}
          </button>
          <p className={s.note}>Fictional records only. This exercise runs in your browser and has no connection to a lender or credit agency.</p>
        </div>
      </section>
    </div>
  </div>;
}
