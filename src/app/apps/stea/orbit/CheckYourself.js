'use client';

import { tamperTargets, tamperVerdict, detectionState } from '@/lib/orbit/creditCase';
import { anchoredClaimFor } from '@/lib/orbit/claims';
import { trackOrbit } from './TrackedLink';
import s from './orbit.module.css';

export const ORG_NAMES = { 'demo-lender': 'Lender', 'demo-agency-a': 'Agency A', 'demo-agency-b': 'Agency B' };
// Detection language (D-SITE-111): catching the edit is the success state, so nothing reads as an alarm.
const STATE = {
  'changed-here': 'changed here',
  'link-broken': 'link broken by the change',
  'not-covered': 'not covered by the time-stamp',
  covered: 'covered by the time-stamp',
  'not-yet-covered': 'not yet time-stamped',
};
const yesNo = (ok) => (ok ? '✓ yes' : '✗ no');

export default function CheckYourself({ scenario, bundle, check, tamperId, onTamper, loadError }) {
  if (loadError) {
    return <section className={s.check} aria-labelledby="check-heading">
      <h2 id="check-heading">Check it yourself</h2>
      <p>The anchored records for this scenario are not published yet. The walkthrough above still works.</p>
    </section>;
  }
  if (!bundle || !check) {
    return <section className={s.check} aria-labelledby="check-heading" aria-busy="true">
      <h2 id="check-heading">Check it yourself</h2>
      <p>Checking the records in your browser…</p>
    </section>;
  }

  const targets = tamperTargets(bundle.chains);
  // The check names the edit it was computed for, so banner, cards and table always agree.
  const target = targets.find((t) => t.id === check.tamperId) ?? null;
  const verdict = tamperVerdict(bundle.chains, check.tamperId, check.verifications);
  const orgIds = Object.keys(bundle.chains);
  const shownOrg = target?.orgId ?? orgIds[orgIds.length - 1];
  const firstHead = bundle.manifest.heads[0];
  const pack = `${bundle.base}proof-pack-${scenario}.zip`;

  return <section className={s.check} aria-labelledby="check-heading">
    <h2 id="check-heading">Check it yourself</h2>
    <p className={`${s.label} ${s.kickerline}`}>Supporting evidence for the case above.</p>
    <p>Each organisation keeps its own chain of records. Each record’s SHA-256 hash covers its contents and the previous record’s hash. Your browser has just recomputed every hash and link and compared the last record of each chain with its time-stamped imprint.</p>

    <div className={s.anchors}>
      {orgIds.map((orgId) => {
        const v = check.verifications[orgId];
        const claim = anchoredClaimFor(v, bundle.anchors[orgId]);
        return <div key={orgId} className={s.anchorCard}>
          <h3>{ORG_NAMES[orgId] ?? orgId}</h3>
          {v.ok || !verdict || verdict.orgId !== orgId
            ? <p className={s.good}>✓ Every record matches its hash and link</p>
            : <p className={s.detected}>Change detected</p>}
          {claim ? <p>{claim}</p> : verdict && verdict.orgId === orgId
            ? <p>Block {verdict.blockIndex}{verdict.recordRef ? ` (${verdict.recordRef})` : ''} was changed, so the time-stamp no longer covers this chain.</p>
            : <p>No time-stamp covers these records.</p>}
        </div>;
      })}
    </div>

    <div className={s.tamper}>
      <h3>Change a record</h3>
      <p>Change any record below. If Orbit works, it will catch the change. It happens in your browser only; nothing is saved or sent.</p>
      <label htmlFor="tamper-target">Record to change</label>
      <select id="tamper-target" value={tamperId ?? ''} onChange={(e) => { onTamper(e.target.value || null); if (e.target.value) trackOrbit('tamper_used'); }}>
        <option value="">No change (original records)</option>
        {targets.map((t) => <option key={t.id} value={t.id}>
          {ORG_NAMES[t.orgId]}, block {t.blockIndex}{t.recordRef ? ` (${t.recordRef})` : ''}: {t.field} {t.from} → {t.to}
        </option>)}
      </select>
      <button type="button" onClick={() => onTamper(null)} disabled={!tamperId}>Reset</button>
      <div aria-live="polite">
        {verdict && <div className={s.verdict} role="status"><p>{verdict.text}</p></div>}
        <table className={s.blocks}>
          <caption>{ORG_NAMES[shownOrg]}: {target ? `block ${target.blockIndex} changed` : 'original records'}</caption>
          <thead><tr><th scope="col">Block</th><th scope="col">Record</th><th scope="col">Contents match</th><th scope="col">Linked to previous</th><th scope="col">Covered by time-stamp</th></tr></thead>
          <tbody>{check.verifications[shownOrg].blocks.map((b) => {
            const e = check.chains[shownOrg][b.blockIndex - 1];
            return <tr key={b.blockIndex}>
              <td data-label="Block">{b.blockIndex}</td>
              <td data-label="Record">{e.eventType}{e.recordRef ? ` · ${e.recordRef}` : ''}</td>
              <td data-label="Contents match" className={b.hash ? s.good : s.changedHere}>{yesNo(b.hash)}</td>
              <td data-label="Linked to previous" className={s.good}>{yesNo(b.link)}</td>
              <td data-label="Covered by time-stamp" className={{ 'changed-here': s.changedHere, 'not-covered': s.notCovered }[detectionState(b)] ?? s.good}>{STATE[detectionState(b)]}</td>
            </tr>;
          })}</tbody>
        </table>
        <p className={s.key}>Contents match: the record still matches its fingerprint (its SHA-256 hash). Linked to previous: it still points to the block before it.</p>
      </div>
    </div>

    <div className={s.pack}>
      <h3>Check without us</h3>
      <p>The proof pack holds every chain, both time-stamp replies for each chain head, the CA certificates they chain to and a script. Unzip it and run <code>sh verify.sh</code>. It needs OpenSSL 3 for the time-stamps and Node 22 or later for the records; without Node it reports INCOMPLETE rather than a pass. For one time-stamp by hand:</p>
      <pre><code>openssl ts -verify -digest {firstHead.imprint} -in {firstHead.orgId}-digicert.tsr -CAfile ca/digicert.pem</code></pre>
      <a href={pack} download onClick={() => trackOrbit('proof_pack_downloaded', pack)}>Download the proof pack (zip) ↓</a>
    </div>

    <ul className={s.limits}>
      <li>Your browser checked hashes, links and imprints. It did not check the time-stamp signatures; <code>verify.sh</code> does that with openssl.</li>
      <li>Orbit’s HMAC signatures on these records used a one-off secret that was discarded after the build. Nobody, including Orbit, can check them.</li>
      <li>Unchanged since the time-stamp does not mean true. A record shows what an organisation declared, not that it happened.</li>
    </ul>
  </section>;
}
