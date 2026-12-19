/**
 * Orbit API: Organisation Management (D-SITE-047)
 * POST /api/orbit/orgs - Create or update an organisation
 * GET /api/orbit/orgs - List all organisations, or one by ?orgId=
 *
 * Creation returns only the API key once. HMAC secrets never leave the server.
 * Existing sandbox credentials can only be replaced by an explicit owner action.
 */
import crypto from 'crypto';
import { publicOrgView, storedKeyFields } from '../orgKeys.js';
import { DEMO_ORGS } from '../orgAuth.js';
import { isOrbitOwner } from '../owner.js';

export function makeOrgsHandlers({ verifySession, getOrg, getAllOrgs, upsertOrg, now, toTimestamp, json }) {
  const unauthenticated = (session) =>
    json({ error: session?.error || 'Authentication required' }, { status: session?.status || 401 });

  async function POST(request) {
    try {
      const session = await verifySession(request, 'orbit');
      if (!session?.authenticated) return unauthenticated(session);

      const body = await request.json();
      const { orgId, displayName, scopes } = body;
      if (typeof orgId !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(orgId) ||
          typeof displayName !== 'string' || !displayName.trim() || displayName.length > 100) {
        return json({ error: 'Invalid organisation' }, { status: 400 });
      }
      if (orgId === 'repinfaust-evidence' || orgId === 'system') {
        return json({ error: 'Reserved organisation' }, { status: 403 });
      }
      const demo = DEMO_ORGS.includes(orgId);
      const renew = body.renew === true;
      if ((renew && (!demo || !isOrbitOwner(session))) || (body.isSandbox === false && !isOrbitOwner(session))) {
        return json({ error: 'Owner required' }, { status: 403 });
      }
      const existing = await getOrg(orgId);
      if (existing && demo && !renew) {
        // Re-seeding is idempotent. It must never extend expiry or change the stored config.
        return json({ success: true, org: publicOrgView(existing) });
      }
      if (existing && !isOrbitOwner(session)) {
        return json({ error: 'Owner required to update an organisation' }, { status: 403 });
      }
      if (renew && !existing?.isSandbox) {
        return json({ error: 'Choose an existing demo organisation' }, { status: 400 });
      }

      if (scopes !== undefined && (!scopes || typeof scopes !== 'object' || Array.isArray(scopes) ||
          Object.keys(scopes).length > 32 || !Object.entries(scopes).every(([key, values]) =>
            /^[a-zA-Z0-9_]{1,64}$/.test(key) && Array.isArray(values) && values.length <= 32 &&
            values.every(v => typeof v === 'string' && /^[a-zA-Z0-9_]{1,64}$/.test(v))))) {
        return json({ error: 'Invalid organisation scopes' }, { status: 400 });
      }
      const orgData = renew ? { orgId } : { orgId, displayName, scopes: scopes || {} };
      let apiKey;
      if (!existing || renew) {
        apiKey = 'org_' + crypto.randomBytes(16).toString('hex');
        Object.assign(orgData, storedKeyFields(apiKey), {
          isSandbox: demo || body.isSandbox !== false,
          signingSecret: crypto.randomBytes(32).toString('hex'),
          signingKeyId: demo ? 'sandbox-' + crypto.randomUUID() : 'org-' + orgId + '-key-1',
          keyExpiresAt: toTimestamp(new Date(now().getTime() + 90 * 86400000)),
        });
        if (renew) {
          orgData.retiredSecrets = [...(existing.retiredSecrets || []),
            { id: existing.signingKeyId, secret: existing.signingSecret }];
        }
      }
      const id = await upsertOrg(orgData, { create: !existing, previousKeyId: existing?.signingKeyId });
      return json({ success: true, org: { id, orgId, displayName, scopes: orgData.scopes, apiKey } },
        { headers: { 'Cache-Control': 'no-store' } });
    } catch (error) {
      console.error('Error creating/updating org:', error?.code || error?.name || 'error');
      return json({ error: 'Failed to create/update organisation' }, { status: 500 });
    }
  }

  async function GET(request) {
    try {
      const session = await verifySession(request);
      if (!session?.authenticated) return unauthenticated(session);

      const orgId = new URL(request.url).searchParams.get('orgId');
      if (orgId) {
        const org = await getOrg(orgId);
        if (!org) {
          return json({ error: 'Organisation not found' }, { status: 404 });
        }
        return json({ org: publicOrgView(org) });
      }

      const orgs = await getAllOrgs();
      return json({ orgs: orgs.map(publicOrgView) });
    } catch (error) {
      console.error('Error fetching orgs:', error?.code || error?.name || 'error');
      return json({ error: 'Failed to fetch organisations' }, { status: 500 });
    }
  }

  return { POST, GET };
}
