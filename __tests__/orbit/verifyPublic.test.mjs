// Browser-side verification of public demo chains (D-SITE-104). WebCrypto must agree with the
// Node implementation byte for byte; the verifier checks hashes, links and the anchor imprint only.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { linkEventV2, eventHashV2, canonicalV2 as nodeCanonical } from '../../src/lib/orbit/chainV2.js';
import { anchorImprint } from '../../src/lib/orbit/anchors.js';
import { canonicalV2 } from '../../src/lib/orbit/canonical.js';
import { eventHashV2Web, imprintWeb, verifyPublicChain } from '../../src/lib/orbit/verifyPublic.js';

const SECRET = 'd'.repeat(64);

function buildChain(payloads) {
  const events = [];
  let head = null;
  for (const p of payloads) {
    const e = linkEventV2(p, head, SECRET, 'k1');
    events.push(e);
    head = { blockIndex: e.blockIndex, eventHash: e.eventHash };
  }
  return events;
}

const evaluation = (n) => ({ eventType: 'EVALUATION_RUN', orgId: 'org-a', eventId: `ev_${n}abc`, system: 'sys-a', version: 'v1', commit: 'abcdef1',
  modelSnapshots: ['model-a:2026', 'model-b'], decisionId: 'D-001', metrics: { rows: n * 7, ratio: 0.125, negative: -3 }, occurredAt: '2026-10-26T10:00:00Z', chainVersion: 2 });
const credit = [
  { eventType: 'AGENCY_RECEIPT', orgId: 'demo-agency-b', eventId: 'ev_b_01', occurredAt: '2026-11-06', chainVersion: 2, agencyId: 'demo-agency-b', batchRef: 'B42', scope: 'batch', recordRef: 'B62' },
  { eventType: 'AGENCY_OUTCOME', orgId: 'demo-agency-b', eventId: 'ev_b_02', occurredAt: '2026-11-07', chainVersion: 2, agencyId: 'demo-agency-b', itemRef: 'C17', batchRef: 'B42', outcome: 'applied', recordRef: 'B71' },
  { eventType: 'AGENCY_OUTCOME', orgId: 'demo-agency-b', eventId: 'ev_b_03', occurredAt: '2026-11-07', chainVersion: 2, agencyId: 'demo-agency-b', itemRef: 'C17', batchRef: 'B42', outcome: 'rejected', reasonCode: 'reference-mismatch', recordRef: 'B72' },
];
const FIXTURE_CHAINS = [buildChain([1, 2, 3, 4].map(evaluation)), buildChain(credit)];
const anchorFor = (events, blockIndex) => {
  const e = events[blockIndex - 1];
  const rec = { orgId: e.orgId, blockIndex, eventHash: e.eventHash };
  return { ...rec, imprint: anchorImprint(rec) };
};

test('canonical.js and verifyPublic.js have no Node imports', () => {
  for (const f of ['canonical.js', 'verifyPublic.js']) {
    const src = readFileSync(new URL(`../../src/lib/orbit/${f}`, import.meta.url), 'utf8');
    assert.doesNotMatch(src, /from ['"](node:)?(crypto|fs|path|buffer|os|child_process)['"]|require\(/, f);
  }
});

test('chainV2.js and anchors.js take canonicalisation from canonical.js', () => {
  assert.equal(nodeCanonical, canonicalV2);
  for (const f of ['chainV2.js', 'anchors.js']) {
    const src = readFileSync(new URL(`../../src/lib/orbit/${f}`, import.meta.url), 'utf8');
    assert.match(src, /from '\.\/canonical\.js'/, f);
    assert.doesNotMatch(src, /function canonicalV2/, f);
  }
});

test('parity: WebCrypto hashes and imprints equal Node on the chain v2 fixtures', async () => {
  for (const chain of FIXTURE_CHAINS) {
    for (const e of chain) {
      assert.equal(await eventHashV2Web(e), eventHashV2(e));
      assert.equal(await eventHashV2Web(e), e.eventHash);
      const rec = { orgId: e.orgId, blockIndex: e.blockIndex, eventHash: e.eventHash };
      assert.equal(await imprintWeb(rec), anchorImprint(rec));
    }
  }
});

test('an intact, fully anchored chain: every block passes and is covered', async () => {
  const chain = FIXTURE_CHAINS[1];
  const r = await verifyPublicChain(chain, anchorFor(chain, 3));
  assert.equal(r.ok, true);
  assert.deepEqual(r.blocks.map((b) => [b.hash, b.link, b.integrity]), [[true, true, 'anchored'], [true, true, 'anchored'], [true, true, 'anchored']]);
  assert.deepEqual(r.anchor, { present: true, blockIndex: 3, imprintMatches: true, matches: true });
  assert.equal(r.signatures, 'not-checked');
});

test('tamper a middle block: its hash fails, the next link fails, the anchor no longer matches', async () => {
  const chain = FIXTURE_CHAINS[1].map((e) => ({ ...e }));
  chain[1].outcome = 'rejected';
  const r = await verifyPublicChain(chain, anchorFor(FIXTURE_CHAINS[1], 3));
  assert.equal(r.ok, false);
  assert.deepEqual(r.blocks.map((b) => [b.hash, b.link]), [[true, true], [false, true], [true, false]]);
  // Coverage of block 1 runs through block 2's hash, so a broken anchor vouches for none of them.
  assert.deepEqual(r.blocks.map((b) => b.integrity), ['failed', 'failed', 'failed']);
  assert.equal(r.anchor.matches, false);
});

test('tamper the anchored head: hash fails and the recomputed imprint differs', async () => {
  const chain = FIXTURE_CHAINS[1].map((e) => ({ ...e }));
  chain[2].outcome = 'applied';
  const r = await verifyPublicChain(chain, anchorFor(FIXTURE_CHAINS[1], 3));
  assert.equal(r.blocks[2].hash, false);
  assert.equal(r.anchor.imprintMatches, false);
  assert.equal(r.anchor.matches, false);
});

test('reset: the original events verify again (verification never mutates its input)', async () => {
  const chain = FIXTURE_CHAINS[1];
  const before = JSON.stringify(chain);
  await verifyPublicChain(chain.map((e, i) => (i === 0 ? { ...e, batchRef: 'B43' } : e)), anchorFor(chain, 3));
  assert.equal(JSON.stringify(chain), before);
  assert.equal((await verifyPublicChain(chain, anchorFor(chain, 3))).ok, true);
});

test('blocks after the last anchor are reported as such, not as anchored', async () => {
  const chain = FIXTURE_CHAINS[0];
  const r = await verifyPublicChain(chain, anchorFor(chain, 2));
  assert.equal(r.ok, true);
  assert.deepEqual(r.blocks.map((b) => b.integrity), ['anchored', 'anchored', 'after-last-anchor', 'after-last-anchor']);
  const none = await verifyPublicChain(chain, null);
  assert.deepEqual(none.anchor, { present: false, blockIndex: null, imprintMatches: false, matches: false });
  assert.ok(none.blocks.every((b) => b.integrity === 'after-last-anchor'));
});

test('a forged anchor (imprint for other data) does not match', async () => {
  const chain = FIXTURE_CHAINS[1];
  const r = await verifyPublicChain(chain, { ...anchorFor(chain, 3), imprint: 'f'.repeat(64) });
  assert.equal(r.anchor.matches, false);
  const wrongOrg = await verifyPublicChain(chain, { ...anchorFor(chain, 3), orgId: 'demo-agency-a' });
  assert.equal(wrongOrg.anchor.matches, false);
});

test('reordered blocks fail their links', async () => {
  const chain = FIXTURE_CHAINS[0];
  const r = await verifyPublicChain([chain[0], chain[2], chain[1], chain[3]], anchorFor(chain, 4));
  assert.equal(r.ok, false);
  assert.ok(r.blocks.some((b) => !b.link));
});

// Every committed demo bundle (D-SITE-104): Node and WebCrypto agree, and each chain verifies.
const DEMO = new URL('../../public/orbit/demo/credit/', import.meta.url);
const scenarios = existsSync(DEMO) ? readdirSync(DEMO).filter((d) => existsSync(new URL(`${d}/manifest.json`, DEMO))) : [];
for (const scenario of scenarios) {
  test(`committed bundle ${scenario}: parity and verification`, async () => {
    const manifest = JSON.parse(readFileSync(new URL(`${scenario}/manifest.json`, DEMO), 'utf8'));
    for (const h of manifest.heads) {
      const events = JSON.parse(readFileSync(new URL(`${scenario}/chain-${h.orgId}.json`, DEMO), 'utf8'));
      const anchor = JSON.parse(readFileSync(new URL(`${scenario}/anchor-${h.orgId}.json`, DEMO), 'utf8'));
      for (const e of events) {
        assert.equal(await eventHashV2Web(e), eventHashV2(e));
        assert.ok(!('recordedAt' in e));
      }
      assert.equal(await imprintWeb(anchor), anchorImprint(anchor));
      assert.equal(anchor.imprint, h.imprint);
      const r = await verifyPublicChain(events, anchor);
      assert.equal(r.ok, true, `${scenario}/${h.orgId}`);
      assert.equal(r.anchor.matches, true);
    }
  });
}
