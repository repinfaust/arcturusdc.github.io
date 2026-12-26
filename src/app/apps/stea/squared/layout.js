import localFont from 'next/font/local';
import SquaredShell from './_components/SquaredShell';
import { enforceGate } from '@/lib/serverGate';

// Server-side gate (D-SITE-064): signed in, checked before anything renders.
export const dynamic = 'force-dynamic';

// Squared type system (planning/design/career-ops-forces): Archivo condensed
// black for headlines, IBM Plex Sans for UI, IBM Plex Mono for data.
const display = localFont({
  src: '../../../../fonts/Archivo-Variable.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }], // the headlines are condensed
  variable: '--font-sq-display',
  display: 'swap',
});
const sans = localFont({ src: '../../../../fonts/IBMPlexSans-Variable.woff2', weight: '400 700', variable: '--font-sq-sans', display: 'swap' });
const mono = localFont({
  src: [
    { path: '../../../../fonts/IBMPlexMono-Regular.woff2', weight: '400' },
    { path: '../../../../fonts/IBMPlexMono-Medium.woff2', weight: '500' },
    { path: '../../../../fonts/IBMPlexMono-SemiBold.woff2', weight: '600' },
  ],
  variable: '--font-sq-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Squared | STEa Studio',
  description: 'Honest job-search triage for people leaving the Armed Forces — roles that genuinely fit, a straight assessment, and your service in words an employer understands.',
};

export default async function SquaredLayout({ children }) {
  await enforceGate('/apps/stea/squared');
  return (
    <div className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <SquaredShell>{children}</SquaredShell>
    </div>
  );
}
