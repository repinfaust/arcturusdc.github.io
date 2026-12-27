import Image from 'next/image';
import Link from 'next/link';
import s from './rivet.module.css';

const pages = [
  ['privacy-policy', 'Privacy policy'],
  ['terms-of-use', 'Terms of use'],
  ['delete-account', 'Delete account or data'],
];

export default function RivetLayout({ children }) {
  return (
    <div className={s.site}>
      <div className={s.yellow}>
        <div className={s.bar}>
          <Link href="/apps/rivet" aria-label="Ask Rivet home" className={s.brand}>
            <span>Ask</span>
            <Image src="/img/rivet/wordmark.svg" width={116} height={30} alt="Rivet" />
          </Link>
          <Link href="/apps">← All apps</Link>
        </div>
      </div>
      {children}
      <nav className={s.footer} aria-label="Ask Rivet">
        <div className={s.wrap}>
          <Link href="/apps/rivet">Ask Rivet</Link>
          {pages.map(([path, label]) => <Link key={path} href={`/apps/rivet/${path}`}>{label}</Link>)}
        </div>
      </nav>
    </div>
  );
}
