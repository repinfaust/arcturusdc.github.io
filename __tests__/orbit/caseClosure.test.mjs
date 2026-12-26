// A case can't be closed as resolved-confirmed until every agency involved has confirmed it (D-SITE-130).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoryFirestore } from './fakes/memoryFirestore.mjs';
import { linkEventV2 } from '../../src/lib/orbit/chainV2.js';
import { appendEvidenceEvent, readEvidenceChain } from '../../src/lib/orbit/evidenceStore.js';
import { creditDemoEvents, DEMO_ORGS } from '../../src/lib/orbit/creditCase.js';

const { lender, A, B } = DEMO_ORGS;
const SECRET = 'x'.repeat(64);
let n = 0;
const ev = (orgId, eventType, fields) => ({ eventType, orgId, eventId: `ev_close_${n += 1}`, occurredAt: '2026-11-12', chainVersion: 2, ...fields });
const close = (closureCode = 'resolved-confirmed', caseRef = 'CF-017') => ev(lender, 'CASE_CLOSED', { caseRef, closureCode });
const outcome = (orgId, value, fields = {}) => ev(orgId, 'AGENCY_OUTCOME', { agencyId: orgId, itemRef: 'C17', amendmentRef: 'M42', outcome: value, ...fields });
const submit = (agencyId, fields = {}) => ev(lender, 'CORRECTION_SUBMITTED', { caseRef: 'CF-017', itemRef: 'C17', amendmentRef: 'M42', agencyId, ...fields });
const chainsFor = (scenario) => structuredClone(creditDemoEvents(scenario).payloads);
const tryClose = (chains, payload = close()) => linkEventV2(payload, null, SECRET, 'k1', { chains });

test('resolved-confirmed is allowed only when every agency involved confirmed the correction', () => {
  assert.equal(tryClose(chainsFor('applied')).closureCode, 'resolved-confirmed');
  for (const s of ['receipt', 'missing', 'rejected', 'conflict']) assert.throws(() => tryClose(chainsFor(s)), /can't close as resolved-confirmed.*demo-agency-b/, s);
});

test('each agency counts: removing either outcome refuses the closure and names that agency', () => {
  for (const orgId of [A, B]) {
    const chains = chainsFor('applied');
    chains[orgId] = chains[orgId].filter((e) => e.eventType !== 'AGENCY_OUTCOME');
    assert.throws(() => tryClose(chains), new RegExp(orgId));
  }
});

test('it fails closed: no chains, no submission, an unread agency chain or another case', () => {
  assert.throws(() => linkEventV2(close(), null, SECRET, 'k1'), /needs the case's chains/);
  assert.throws(() => tryClose({ [lender]: [], [A]: [], [B]: [] }), /no correction was sent/);
  const { [B]: _unread, ...partial } = chainsFor('applied');
  assert.throws(() => tryClose(partial), /demo-agency-b/);
  assert.throws(() => tryClose(chainsFor('applied'), close('resolved-confirmed', 'CF-018')), /no correction was sent/);
});

test('an agency that referred the dispute but was sent no correction is still involved', () => {
  const chains = chainsFor('applied');
  chains[lender] = chains[lender].filter((e) => !(e.eventType === 'CORRECTION_SUBMITTED' && e.agencyId === B));
  assert.throws(() => tryClose(chains), /demo-agency-b/);
});

test('an outcome counts only for the same item and submission, on the agency\'s own chain', () => {
  for (const wrong of [outcome(B, 'applied', { itemRef: 'C18' }), outcome(B, 'applied', { amendmentRef: 'M43' }), outcome(A, 'applied')]) {
    const chains = chainsFor('missing');
    chains[B].push(wrong);
    assert.throws(() => tryClose(chains), /demo-agency-b/);
  }
});

test('after a rejection, a new submission that is applied can be confirmed', () => {
  const chains = chainsFor('rejected');
  chains[lender].push(submit(B, { amendmentRef: 'M50' }));
  assert.throws(() => tryClose(chains), /demo-agency-b/);
  chains[B].push(outcome(B, 'applied', { amendmentRef: 'M50' }));
  assert.equal(tryClose(chains).closureCode, 'resolved-confirmed');
});

test('every item needs its own outcome', () => {
  const chains = chainsFor('applied');
  chains[lender].push(submit(A, { itemRef: 'C18' }));
  assert.throws(() => tryClose(chains), /demo-agency-a.*C18/);
});

test('the other closure codes stay available without outcomes', () => {
  for (const code of ['resolved-partial', 'withdrawn']) assert.equal(linkEventV2(close(code), null, SECRET, 'k1').closureCode, code);
});

async function stored(scenario) {
  const db = memoryFirestore();
  const append = (payload) => appendEvidenceEvent(db, { orgId: payload.orgId, payload, signingSecret: SECRET, signingKeyId: 'k1', serverTimestamp: () => 'ts' });
  for (const payload of Object.values(chainsFor(scenario)).flat()) await append(payload);
  return { db, append };
}

test('the store reads the stored chains itself: refused without outcomes, and nothing is written', async () => {
  const { db, append } = await stored('receipt');
  const before = await readEvidenceChain(db, lender);
  await assert.rejects(append(close()), /can't close as resolved-confirmed.*demo-agency-b/);
  assert.deepEqual(await readEvidenceChain(db, lender), before);
  await append(outcome(B, 'applied'));
  assert.equal((await append(close())).blockIndex, before.events.length + 1);
});

test('rejected and conflicting cases can still be closed, just not as confirmed', async () => {
  for (const scenario of ['rejected', 'conflict']) {
    for (const code of ['resolved-partial', 'withdrawn']) {
      const { db, append } = await stored(scenario);
      await assert.rejects(append(close()), /can't close as resolved-confirmed/, scenario);
      await append(close(code));
      assert.equal((await readEvidenceChain(db, lender)).events.at(-1).closureCode, code, `${scenario} ${code}`);
    }
  }
});
