import Link from 'next/link';
import CreditCase from './CreditCase';
import TrackedLink from './TrackedLink';
import s from './orbit.module.css';

const URL = 'https://www.arcturusdc.com/apps/stea/orbit';
const TITLE = 'Orbit | Corrected isn’t confirmed';
const DESCRIPTION = 'Reconcile each credit file correction with every agency’s reply, item by item, and know what you can tell the customer today. A fictional case you can try.';
const MAILTO = 'mailto:hello@arcturusdc.com?subject=Orbit%20credit%20file%20walkthrough';
const FCA_CP26_7 = 'https://www.fca.org.uk/publications/consultation-papers/cp26-7-credit-information-market-study-proposed-approach-implementing-fca-remedies';
const REGULATORY_CHECKED = '19 December 2026';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: 'Arcturus Digital Consulting', type: 'website', locale: 'en_GB' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

export default function OrbitPage() {
  return <div className={s.orbit}>
    <CreditCase>
      <header className={s.intro}>
        <div>
          <p className={s.label}>/Credit file corrections · For lenders</p>
          <h1>Corrected isn’t confirmed<span className={s.dot} aria-hidden="true">.</span></h1>
          <p>Orbit reconciles each credit file correction with every agency’s reply, item by item, so your team knows what it can tell the customer today.</p>
          <div className={s.ctas}>
            <TrackedLink href={MAILTO} event="walkthrough_cta_hero" className={s.primary}>Arrange a 15-minute walkthrough</TrackedLink>
            <a href="#case" className={s.secondary}>Try the case ↓</a>
          </div>
        </div>
        <blockquote>“I paid on time. You told me you’d corrected the missed payment. Why does it still show on one of my reports?”<footer>Customer call · November</footer></blockquote>
      </header>
    </CreditCase>

    <div className={s.wrap}>
      <section className={s.band} aria-labelledby="shows-heading">
        <h2 id="shows-heading">What Orbit shows, and what it doesn’t</h2>
        <ul className={s.shows}>
          <li><span aria-hidden="true">✓</span> It shows what each organisation’s record says, and when it was recorded.</li>
          <li><span aria-hidden="true">✓</span> It shows a record is unchanged since it was anchored.</li>
          <li><span aria-hidden="true">✗</span> It doesn’t show that a declaration is true.</li>
          <li><span aria-hidden="true">✗</span> It doesn’t show that every action was reported.</li>
        </ul>
      </section>

      <section className={s.band} aria-labelledby="who-heading">
        <h2 id="who-heading">Who it’s for</h2>
        <div className={s.roles}>
          <div><h3>Credit reporting</h3><p>Exceptions by item, not by batch. See which agency applied, rejected or never answered each correction.</p></div>
          <div><h3>Complaints and customer operations</h3><p>What you can tell the customer today, and what you still need to check before you promise an outcome.</p></div>
          <div><h3>Risk and compliance</h3><p>A record of each referral, response and agency reply to put in front of an internal audit or a complaint review.</p></div>
        </div>
      </section>

      <section className={s.band} aria-labelledby="engagement-heading">
        <h2 id="engagement-heading">How an engagement works</h2>
        <p>A fixed-price operational evidence review. We work through your correction process with fictional cases like CF-017 and show where an item-level outcome is missing, contradicted or covered only by a batch receipt. No integration and no customer data.</p>
      </section>

      <section className={s.band} aria-labelledby="reg-heading">
        <h2 id="reg-heading">Regulatory context</h2>
        <p>In consultation paper CP26/7, the FCA proposes that when a credit reference agency refers a disputed entry, the lender investigates and replies to the agency within 14 days, and corrects inaccurate information at every agency it supplied. These are proposals: the FCA expects to set out next steps in 2027. <a href={FCA_CP26_7}>Read CP26/7 on the FCA website</a>.</p>
        <p className={s.note}>Regulatory information checked: {REGULATORY_CHECKED}.</p>
      </section>

      <details className={s.about}>
        <summary>Other prototypes</summary>
        <ul className={s.others}>
          <li><Link href="/apps/stea/orbit-charity">Charity consent review</Link>: a browser-only simulation with fictional records. Its hashes, signatures and alerts are illustrative.</li>
          <li><Link href="/apps/stea/orbit/AI-Act-Technical-DocumentationBundle" prefetch={false}>AI documentation</Link> (sign-in required): drafts Annex IV technical documentation from sample logs. The draft is not checked against the Annex.</li>
          <li><Link href="/apps/stea/orbit/poc" prefetch={false}>Shared sandbox</Link> (sign-in required): the original audit service prototype. It stores supplied fictional profile data in separate snapshots, and its checks are made by Orbit, with Orbit’s own secret.</li>
        </ul>
      </details>

      <section className={s.invite} aria-labelledby="contact-heading">
        <div><h2 id="contact-heading">Where would your team close the case?</h2>
          <p>Bring a complaints handler and a credit reporting colleague for a 15-minute walkthrough. We’ll use fictional records throughout. Please leave customer details out of your email.</p>
        </div>
        <TrackedLink href={MAILTO} event="walkthrough_cta_contact">Arrange a walkthrough ↗</TrackedLink>
      </section>
    </div>
  </div>;
}
