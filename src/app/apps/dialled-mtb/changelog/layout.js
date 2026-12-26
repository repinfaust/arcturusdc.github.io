// Changelog segment layout: loads Space Mono via next/font (weights 400/700
// only, per the locked design contract §2.1) and exposes it as a CSS variable
// consumed inside the scoped tech-tree styles.
import localFont from 'next/font/local';

const spaceMono = localFont({
  src: [
    { path: '../../../../fonts/SpaceMono-Regular.woff2', weight: '400' },
    { path: '../../../../fonts/SpaceMono-Bold.woff2', weight: '700' },
  ],
  variable: '--font-space-mono',
  display: 'swap',
});

export default function ChangelogLayout({ children }) {
  return <div className={spaceMono.variable}>{children}</div>;
}
