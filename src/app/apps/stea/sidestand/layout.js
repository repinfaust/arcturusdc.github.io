import localFont from 'next/font/local';

import './sidestand.css';

const archivo = localFont({ src: '../../../../fonts/Archivo-Variable.woff2', weight: '100 900', variable: '--font-sidestand-display' });
const plex = localFont({
  src: [
    { path: '../../../../fonts/IBMPlexMono-Regular.woff2', weight: '400' },
    { path: '../../../../fonts/IBMPlexMono-Medium.woff2', weight: '500' },
    { path: '../../../../fonts/IBMPlexMono-SemiBold.woff2', weight: '600' },
  ],
  variable: '--font-sidestand-mono',
});

export default function SidestandWorkspaceLayout({ children }) {
  return <div className={`${archivo.variable} ${plex.variable}`}>{children}</div>;
}
