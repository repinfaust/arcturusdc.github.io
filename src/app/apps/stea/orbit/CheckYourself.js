'use client';

import { tamperTargets, integrityLabel } from '@/lib/orbit/creditCase';
import { anchoredClaimFor } from '@/lib/orbit/claims';
import { trackOrbit } from './TrackedLink';
import s from './orbit.module.css';

export const ORG_NAMES = { 'demo-lender': 'Lender', 'demo-agency-a': 'Agency A', 'demo-agency-b': 'Agency B' };
const INTEGRITY = { anchored: '✓ anchored', 'after-last-anchor': '○ not yet anchored', 'cant-confirm': '✗ can’t confirm', fails: '✗ fails' };
const pass = (ok) => (ok ? '✓ pass' : '✗ fail');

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
  const target = targets.find((t) => t.id === tamperId) ?? null;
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
          <p className={v.ok ? s.good : s.bad}>{v.ok ? '✓ Every record matches its hash and link' : '✗ The records no longer match'}</p>
          {claim ? <p>{claim}</p> : <p>The anchor no longer matches these records, so no time-stamp covers them.</p>}
        </div>;
      })}
    </div>

    <div className={s.tamper}>
      <h3>Change a record</h3>
      <p>Edit one field of one record, in your browser only. Nothing is saved or sent.</p>
      <label htmlFor="tamper-target">Record to change</label>
      <select id="tamper-target" value={tamperId ?? ''} onChange={(e) => { onTamper(e.target.value || null); if (e.target.value) trackOrbit('tamper_used'); }}>
        <option value="">No change (original records)</option>
        {targets.map((t) => <option key={t.id} value={t.id}>
          {ORG_NAMES[t.orgId]}, block {t.blockIndex}{t.recordRef ? ` (${t.recordRef})` : ''}: {t.field} {t.from} → {t.to}
        </option>)}
      </select>
      <button type="button" onClick={() => onTamper(null)} disabled={!tamperId}>Reset</button>
      <div aria-live="polite">
        <table className={s.blocks}>
          <caption>{ORG_NAMES[shownOrg]}: {target ? `block ${target.blockIndex} changed` : 'original records'}</caption>
          <thead><tr><th scope="col">Block</th><th scope="col">Record</th><th scope="col">Hash</th><th scope="col">Link</th><th scope="col">Integrity since anchoring</th></tr></thead>
          <tbody>{check.verifications[shownOrg].blocks.map((b) => {
            const e = check.chains[shownOrg][b.blockIndex - 1];
            return <tr key={b.blockIndex}>
              <td>{b.blockIndex}</td>
              <td>{e.eventType}{e.recordRef ? ` · ${e.recordRef}` : ''}</td>
              <td className={b.hash ? s.good : s.bad}>{pass(b.hash)}</td>
              <td className={b.link ? s.good : s.bad}>{pass(b.link)}</td>
              <td className={integrityLabel(b) === 'fails' || integrityLabel(b) === 'cant-confirm' ? s.bad : s.good}>{INTEGRITY[integrityLabel(b)]}</td>
            </tr>;
          })}</tbody>
        </table>
        <p className={s.key}>✓ anchored: unchanged since the time-stamp. ✗ fails: this block’s own hash or link doesn’t match. ✗ can’t confirm: this block matches, but a changed block means the time-stamp no longer covers it.</p>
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
