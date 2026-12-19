// Renaming the shared sandbox's "Experian (Demo)" organisation (D-SITE-108). Display name only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { renameDemoOrg, ORG_ID, FROM, TO } from '../../scripts/orbit/rename-demo-org.mjs';
import { memoryFirestore } from './fakes/memoryFirestore.mjs';

const seeded = () => {
  const db = memoryFirestore();
  db.docs.set('orbit_orgs/experian', { orgId: 'experian', displayName: 'Experian (Demo)', apiKeyHash: 'h', signingSecret: 's', scopes: { a: ['b'] } });
  db.docs.set('orbit_orgs/broker_app', { orgId: 'broker_app', displayName: 'Broker App (Demo)' });
  return db;
};
const ts = () => 'ts';

test('the rename is the display name only; the org ID stays', () => {
  assert.equal(ORG_ID, 'experian');
  assert.equal(FROM, 'Experian (Demo)');
  assert.equal(TO, 'Agency A (Demo)');
});

test('dry run (the default) reports the change and writes nothing', async () => {
  const db = seeded();
  const before = JSON.stringify([...db.docs]);
  const r = await renameDemoOrg(db, { serverTimestamp: ts });
  assert.deepEqual(r, { status: 'dry-run', path: 'orbit_orgs/experian', from: FROM, to: TO });
  assert.equal(JSON.stringify([...db.docs]), before);
});

test('apply changes displayName and updatedAt only, on that one document', async () => {
  const db = seeded();
  const r = await renameDemoOrg(db, { apply: true, serverTimestamp: ts });
  assert.equal(r.status, 'renamed');
  const doc = db.docs.get('orbit_orgs/experian');
  assert.deepEqual(doc, { orgId: 'experian', displayName: TO, apiKeyHash: 'h', signingSecret: 's', scopes: { a: ['b'] }, updatedAt: 'ts' });
  assert.deepEqual(db.docs.get('orbit_orgs/broker_app'), { orgId: 'broker_app', displayName: 'Broker App (Demo)' });
});

test('idempotent, and refuses anything unexpected', async () => {
  const db = seeded();
  await renameDemoOrg(db, { apply: true, serverTimestamp: ts });
  assert.equal((await renameDemoOrg(db, { apply: true, serverTimestamp: ts })).status, 'already-renamed');
  const other = seeded();
  other.docs.set('orbit_orgs/experian', { orgId: 'experian', displayName: 'Something Else' });
  await assert.rejects(renameDemoOrg(other, { apply: true, serverTimestamp: ts }), /unexpected display name/);
  assert.equal(other.docs.get('orbit_orgs/experian').displayName, 'Something Else');
  assert.equal((await renameDemoOrg(memoryFirestore(), { apply: true, serverTimestamp: ts })).status, 'not-found');
  const dup = seeded();
  dup.docs.set('orbit_orgs/x2', { orgId: 'experian', displayName: FROM });
  await assert.rejects(renameDemoOrg(dup, { apply: true, serverTimestamp: ts }), /more than one/);
});

function filesUnder(dir) {
  return readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? filesUnder(join(dir, n)) : [join(dir, n)]));
}

test('no "Experian" display text in Orbit pages, copy or tests; the org ID may remain', () => {
  const files = [
    ...['src/app/apps/stea/orbit', 'src/app/apps/stea/orbit-charity', 'src/app/apps/stea/orbit-grapheneos', 'src/app/api/orbit', 'src/lib/orbit'].flatMap(filesUnder),
    'planning/ORBIT_CREDIT_DEMO.md',
    ...filesUnder('__tests__/orbit').filter((f) => !f.endsWith('renameDemoOrg.test.mjs') && !f.includes('fixtures')),
  ];
  for (const f of files) assert.doesNotMatch(readFileSync(f, 'utf8'), /Experian/, f);
  assert.match(readFileSync('src/app/apps/stea/orbit/poc/page.js', 'utf8'), /orgId: 'experian', displayName: 'Agency A \(Demo\)'/);
});
