import { enforceGate } from '@/lib/serverGate';
import WorkspaceLayout from '../../WorkspaceLayout';

// Server-side gate (D-SITE-064): the Orbit owner only; anyone else gets a 404 (D-SITE-126).
export const dynamic = 'force-dynamic';

export default async function GateLayout({ children }) {
  await enforceGate('/apps/stea/orbit/poc');
  return <WorkspaceLayout>{children}</WorkspaceLayout>;
}
