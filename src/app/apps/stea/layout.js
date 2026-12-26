'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { gateRunsFirst } from '@/lib/protectedRoutes';

const WorkspaceLayout = dynamic(() => import('./WorkspaceLayout'));

export default function SteaLayout({ children }) {
  const pathname = usePathname();
  // The public exercise has no tenant or Firebase dependency. All descendants keep the gate.
  if (pathname === '/apps/stea/orbit' || pathname === '/stea/orbit') return children;
  // Owner-only pages add the workspace themselves, after their server gate (D-SITE-127).
  if (gateRunsFirst(pathname)) return children;
  return <WorkspaceLayout>{children}</WorkspaceLayout>;
}
