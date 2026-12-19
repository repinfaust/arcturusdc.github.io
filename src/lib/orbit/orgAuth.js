/**
 * Orbit org authentication (D-SITE-047)
 * One copy, replacing the three in events, snapshots and verification/request.
 */

import { apiKeyMatches } from './orgKeys.js';

export const DEMO_ORGS = ['experian', 'challenger_bank', 'broker_app', 'healthcare_provider'];

export function activeKey(org) {
  if (!org || org.keyRevokedAt || org.revokedAt) return false;
  // Retire source-distributed credentials without changing historical records.
  if (DEMO_ORGS.includes(org.orgId) && (!org.isSandbox || !org.signingKeyId?.startsWith('sandbox-'))) return false;
  const expires = org.keyExpiresAt;
  const time = expires instanceof Date ? expires.getTime() : expires?.toMillis?.();
  return Number.isFinite(time) && time > Date.now();
}

export async function authenticateOrg(request, getOrg) {
  const orgId = request.headers.get('X-Orbit-Org-Id');
  const apiKey = request.headers.get('X-Orbit-Api-Key');

  if (!orgId || !apiKey) {
    return { authenticated: false, error: 'Missing X-Orbit-Org-Id or X-Orbit-Api-Key headers' };
  }

  const org = await getOrg(orgId);
  if (!apiKeyMatches(org, apiKey) || !activeKey(org)) {
    return { authenticated: false, error: 'Invalid org credentials' };
  }

  return { authenticated: true, org };
}
