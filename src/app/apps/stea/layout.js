'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

const WorkspaceLayout = dynamic(() => import('./WorkspaceLayout'));

export default function SteaLayout({ children }) {
  const pathname = usePathname();
  // The public exercise has no tenant or Firebase dependency. All descendants keep the gate.
  if (pathname === '/apps/stea/orbit' || pathname === '/stea/orbit') return children;
  return <WorkspaceLayout>{children}</WorkspaceLayout>;
}
