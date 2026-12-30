import Link from 'next/link';
import s from './ducks.module.css';

export default function DucksLayout({ children }) {
  return <div className={s.site}>
    <header className={s.header}><div className={s.wrap}><Link href="/apps/ducks" className={s.brand}>Ducks Crossing</Link><Link href="/apps">All apps ↗</Link></div></header>
    {children}
    <footer className={s.footer}><nav className={s.wrap} aria-label="Ducks Crossing"><Link href="/apps/ducks">Ducks Crossing</Link><Link href="/apps/ducks/privacy-policy">Privacy</Link><Link href="/apps/ducks/terms-of-use">Terms</Link><Link href="/apps/ducks/delete-data">Delete data</Link><a href="mailto:help@arcturusdc.com">Contact</a></nav></footer>
  </div>;
}
