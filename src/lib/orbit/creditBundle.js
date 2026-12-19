/**
 * Loads a published credit demo bundle (D-SITE-104) from the site's own static files. The
 * public route requests nothing else.
 */

import { scenarios } from './creditCase.js';

const BASE = '/orbit/demo/credit/';

export const bundleBase = (scenario) => `${BASE}${scenario}/`;

export async function loadCreditBundle(scenario, fetchImpl = globalThis.fetch) {
  if (!scenarios.some(([key]) => key === scenario)) throw new Error('Unknown case scenario');
  const base = bundleBase(scenario);
  const get = async (name) => {
    const res = await fetchImpl(`${base}${name}`);
    if (!res.ok) throw new Error(`demo bundle not published: ${name} (${res.status})`);
    return res.json();
  };
  const manifest = await get('manifest.json');
  const chains = {};
  const anchors = {};
  for (const { orgId } of manifest.heads) {
    [chains[orgId], anchors[orgId]] = await Promise.all([get(`chain-${orgId}.json`), get(`anchor-${orgId}.json`)]);
  }
  return { scenario, base, manifest, chains, anchors };
}
