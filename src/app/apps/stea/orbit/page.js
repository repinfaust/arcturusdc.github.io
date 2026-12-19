import Link from 'next/link';
import CreditCase from './CreditCase';
import s from './orbit.module.css';

export const metadata = {
  title: 'Orbit | Credit file correction review',
  description: 'Compare a lender’s records with agency replies in a fictional credit file dispute.',
};

export default function OrbitPage() {
  return <div className={s.orbit}>
    <CreditCase />
    <section className={s.wrap}>
      <div className={s.invite}>
        <div><h2>Where would your team close the case?</h2>
          <p>Bring a complaints handler and a credit reporting colleague for a 15-minute walkthrough. We’ll use fictional records throughout. Please leave customer details out of your email.</p>
        </div>
        <a href="mailto:hello@arcturusdc.com?subject=Orbit%20credit%20file%20walkthrough">Arrange a walkthrough ↗</a>
      </div>
      <details className={s.about}>
        <summary>About Orbit and the STEa prototypes</summary>
        <p>The credit exercise compares individual correction references with agency responses. Missing records leave a question open. The example uses fixed rules and offers a draft for human review.</p>
        <h3>Shared sandbox · sign-in required</h3>
        <p>The original centralised audit service prototype uses Firestore. It stores supplied profile data in separate snapshots. Events carry references, hashes, declared uses and consent changes. Use synthetic data only. Signed-in sandbox users share a demo history.</p>
        <p>Orbit signs declarations with HMAC-SHA256. The legacy event check is verified by Orbit, not independently. It excludes nested fields and chain links. The owner can reset the sandbox. A matching signature cannot establish that a declaration is true or that every action was reported.</p>
        <p>Policy checks flag gaps in recorded scope grants, unknown recipients and snapshot mismatches. Verification routing uses a simulated provider. Potential uses include KYC referrals, governance dashboards and evidence reviews across systems.</p>
        <h3>AI documentation prototype</h3>
        <p>Explore draft documentation and inferred lineage from sample logs. Applicability depends on the system, its use and the organisation’s role. EU transparency provisions apply from 2 August 2026, with high-risk rules phased through 2027 and 2028. See the <a href="https://ai-act-service-desk.ec.europa.eu/en/ai-act/eu-ai-act-implementation-timeline">Commission timeline</a>.</p>
        <div className={s.links}>
          <Link href="/apps/stea/orbit/poc" prefetch={false}>Orbit workspace</Link>
          <Link href="/apps/stea/orbit/overview">STEa + Orbit overview</Link>
          <Link href="/apps/stea/orbit/AI-Act-Technical-DocumentationBundle" prefetch={false}>AI documentation demo</Link>
          <Link href="/apps/stea">Back to STEa</Link>
        </div>
      </details>
    </section>
  </div>;
}
