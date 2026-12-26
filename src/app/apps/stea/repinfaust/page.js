import localFont from 'next/font/local';
import RepinfaustClient from './RepinfaustClient';
import styles from './repinfaust.module.css';

const ebGaramond = localFont({
  src: [
    { path: '../../../../fonts/EBGaramond-Variable.woff2', weight: '400 700', style: 'normal' },
    { path: '../../../../fonts/EBGaramond-Italic-Variable.woff2', weight: '400 700', style: 'italic' },
  ],
  adjustFontFallback: 'Times New Roman',
  display: 'swap',
  variable: '--repinfaust-serif',
});

export const metadata = {
  title: 'Repinfaust - STEa',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RepinfaustPage() {
  return (
    <main className={`${styles.route} ${ebGaramond.variable}`}>
      <RepinfaustClient />
    </main>
  );
}
