import Link from 'next/link';
import styles from './landing.module.css';

const editions = [
  { id: 'english', href: '/apps/assumezero', label: 'English edition' },
  { id: 'ukrainian', href: '/apps/assumezero/ukrainian-edition', label: 'Ukrainian edition' },
];

export function Landing({ edition, eyebrow, title, lead, actions, children }) {
  return (
    <div className={styles.page} data-edition={edition}>
      <div className={styles.shell}>
        <nav className={styles.navigation} aria-label="AssumeZero editions">
          <span className={styles.wordmark}>AssumeZero<span>.</span></span>
          <div className={styles.editions}>
            {editions.map(({ id, href, label }) => (
              <Link key={id} href={href} aria-current={edition === id ? 'page' : undefined}>{label}</Link>
            ))}
          </div>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.actions}>{actions}</div>
        </header>

        {children}
      </div>
    </div>
  );
}

export function ActionLink({ href, children, secondary = false }) {
  return <Link className={secondary ? styles.secondary : styles.primary} href={href}>{children}</Link>;
}

export function Section({ id, eyebrow, title, children }) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

export function Steps({ items }) {
  return (
    <ol className={styles.steps}>
      {items.map(([title, body], index) => (
        <li key={title}>
          <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  );
}
