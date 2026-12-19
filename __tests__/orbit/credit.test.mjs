import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { caseReport, assessAgency } from '../../src/lib/orbit/creditCase.js';

test('batch receipts and unrelated replies never establish application', () => {
  const report = caseReport('receipt');
  assert.equal(report.records.length, 5);
  assert.equal(report.agencies.B, 'Unconfirmed');
  assert.equal(report.agencies.A, 'Applied');
  assert.equal(report.display, 'Unknown');
  const wrong = { ...report.records[3], agency: 'B', item: 'C18' };
  assert.equal(assessAgency([...report.records, wrong], 'B'), 'Unconfirmed');
  assert.equal(assessAgency([], 'B'), 'Unconfirmed');
});

test('reconciliation distinguishes rejection, conflict, absence and application', () => {
  for (const [scenario, state] of Object.entries({
    missing: 'Unconfirmed', applied: 'Applied', rejected: 'Rejected', conflict: 'Conflicting',
  })) {
    const report = caseReport(scenario);
    assert.equal(report.agencies.B, state);
    assert.equal(report.display, 'Unknown');
    assert.equal(report.synthetic, true);
    assert.ok(report.next && report.reply);
    assert.equal(assessAgency([...report.records, ...report.records].reverse(), 'B'), state);
  }
  assert.throws(() => caseReport('invalid'));
});

test('credit walkthrough has no backend, free text input or persistent state', () => {
  const src = readFileSync('src/app/apps/stea/orbit/CreditCase.js','utf8');
  assert.doesNotMatch(src, /fetch\(|firebase|localStorage|sessionStorage|<input|<textarea|dangerouslySetInnerHTML/);
});

// D-SITE-104: the public route may read its own static demo files and nothing else.
const PUBLIC_ROUTE = ['src/app/apps/stea/orbit/page.js', 'src/app/apps/stea/orbit/CreditCase.js', 'src/app/apps/stea/orbit/CheckYourself.js',
  'src/lib/orbit/creditCase.js', 'src/lib/orbit/creditBundle.js', 'src/lib/orbit/verifyPublic.js', 'src/lib/orbit/canonical.js', 'src/lib/orbit/claims.js'];
test('public route: no Firebase, no API call, no storage; only the static bundle loader fetches', () => {
  for (const f of PUBLIC_ROUTE) {
    const src = readFileSync(f, 'utf8');
    assert.doesNotMatch(src, /firebase|\/api\/|localStorage|sessionStorage|<textarea|dangerouslySetInnerHTML|@\/contexts|useTenant/i, f);
    assert.doesNotMatch(src, /from ['"]\.\.?\/[^'"]*(signatures|db|db-admin|auth|orgKeys|evidenceStore|chainV2|anchors)(\.js)?['"]/, f);
    if (f !== 'src/lib/orbit/creditBundle.js') assert.doesNotMatch(src, /fetch\(/, f);
  }
  const loader = readFileSync('src/lib/orbit/creditBundle.js', 'utf8');
  assert.equal((loader.match(/fetchImpl\(/g) || []).length, 1);
  assert.match(loader, /const BASE = '\/orbit\/demo\/credit\/'/);
});

// ---- D-SITE-104: the case assessment reads anchored chains ----
import { creditDemoEvents, assessEvidence, DEMO_ORGS, CASE_AS_OF, RESPONSE_WINDOW, scenarios } from '../../src/lib/orbit/creditCase.js';
import { linkEventV2 } from '../../src/lib/orbit/chainV2.js';
import { anchorImprint } from '../../src/lib/orbit/anchors.js';
import { validateEvidenceEvent } from '../../src/lib/orbit/eventTypes.js';
import { verifyPublicChain } from '../../src/lib/orbit/verifyPublic.js';

function demoBundle(scenario) {
  const { payloads } = creditDemoEvents(scenario);
  const chains = {};
  const anchors = {};
  for (const [orgId, list] of Object.entries(payloads)) {
    let head = null;
    chains[orgId] = list.map((p) => {
      const e = linkEventV2(p, head, 'x'.repeat(64), 'demo');
      head = { blockIndex: e.blockIndex, eventHash: e.eventHash };
      return e;
    });
    if (head) anchors[orgId] = { orgId, ...head, imprint: anchorImprint({ orgId, ...head }) };
  }
  return { chains, anchors };
}
async function verifyAll({ chains, anchors }) {
  const out = {};
  for (const [orgId, events] of Object.entries(chains)) out[orgId] = await verifyPublicChain(events, anchors[orgId] ?? null);
  return out;
}

test('scenario mapping: every demo event is a valid credit event with a fictional reference', () => {
  for (const [key] of scenarios) {
    const { payloads } = creditDemoEvents(key);
    for (const list of Object.values(payloads)) {
      for (const p of list) assert.deepEqual(validateEvidenceEvent(p), { valid: true, errors: [] }, `${key} ${p.eventId}`);
    }
    const refs = Object.values(payloads).flat().map((p) => p.recordRef).filter(Boolean);
    for (const r of refs) assert.ok(['N12', 'B42', 'A61', 'B62', 'B71', 'B72'].includes(r), r);
    assert.ok(payloads[DEMO_ORGS.B].some((p) => p.eventType === 'DISPUTE_REFERRED'), `${key}: Agency B referred the dispute`);
  }
  assert.deepEqual(creditDemoEvents('missing').payloads[DEMO_ORGS.B].map((p) => p.eventType), ['DISPUTE_REFERRED']);
  assert.deepEqual(Object.keys(creditDemoEvents('conflict').payloads), [DEMO_ORGS.lender, DEMO_ORGS.A, DEMO_ORGS.B]);
  assert.throws(() => creditDemoEvents('nope'));
});

test('evidence status per agency matches the walkthrough for every scenario', async () => {
  const expected = { receipt: 'receipt-only', missing: 'missing', applied: 'confirmed-by-agency', rejected: 'rejected', conflict: 'contradictory' };
  const legacy = { 'receipt-only': 'Unconfirmed', missing: 'Unconfirmed', 'confirmed-by-agency': 'Applied', rejected: 'Rejected', contradictory: 'Conflicting' };
  for (const [scenario, status] of Object.entries(expected)) {
    const bundle = demoBundle(scenario);
    const a = assessEvidence(bundle, await verifyAll(bundle));
    assert.equal(a.agencies.A.status, 'confirmed-by-agency');
    assert.equal(a.agencies.B.status, status, scenario);
    assert.equal(legacy[status], caseReport(scenario).agencies.B, scenario);
    assert.equal(a.agencies.A.integrity, 'anchored');
    assert.equal(a.agencies.B.integrity, status === 'missing' ? null : 'anchored');
    assert.equal(a.response.integrity, 'anchored');
    assert.equal(a.agencies.B.submitted, true, 'the lender recorded submitting C17 to Agency B');
  }
});

test('a batch receipt is not an item outcome', async () => {
  const bundle = demoBundle('receipt');
  const a = assessEvidence(bundle, await verifyAll(bundle));
  assert.equal(a.agencies.B.status, 'receipt-only');
  assert.deepEqual(a.agencies.B.outcomes, []);
  assert.equal(a.agencies.B.receipt.recordRef, 'B62');
});

test('integrity is separate from status: a tampered outcome still reads as declared, but fails', async () => {
  const bundle = demoBundle('applied');
  const B = DEMO_ORGS.B;
  const tampered = { ...bundle, chains: { ...bundle.chains, [B]: bundle.chains[B].map((e) => (e.eventType === 'AGENCY_OUTCOME' ? { ...e, outcome: 'rejected' } : e)) } };
  const a = assessEvidence(tampered, await verifyAll(tampered));
  assert.equal(a.agencies.B.status, 'rejected');
  assert.equal(a.agencies.B.integrity, 'failed');
  assert.equal(a.agencies.A.integrity, 'anchored');
});

test('CP26/7 clock: from the agency referral to the lender response; agency outcomes are timed without a deadline', async () => {
  assert.equal(RESPONSE_WINDOW.days, 14);
  assert.equal(RESPONSE_WINDOW.label, 'proposed in FCA CP26/7; final rules pending (FCA update expected 2027)');
  const applied = demoBundle('applied');
  const a = assessEvidence(applied, await verifyAll(applied));
  assert.deepEqual(a.response, { referredBy: 'B', disputeRef: 'R30', from: '2026-10-30', to: '2026-11-05', elapsed: 6, open: false, withinWindow: true, responseCode: 'amended', integrity: 'anchored' });
  assert.deepEqual(a.agencies.A.outcomeTiming, { from: '2026-11-05', to: '2026-11-06', elapsed: 1, open: false });
  assert.deepEqual(a.agencies.B.outcomeTiming, { from: '2026-11-05', to: '2026-11-07', elapsed: 2, open: false });
  assert.ok(!('withinWindow' in a.agencies.B.outcomeTiming), 'no deadline on agency outcomes');
  const missing = demoBundle('missing');
  const m = assessEvidence(missing, await verifyAll(missing));
  assert.deepEqual(m.agencies.B.outcomeTiming, { from: '2026-11-05', to: CASE_AS_OF, elapsed: 7, open: true });
  assert.equal(m.response.elapsed, 6);
  const src = readFileSync('src/lib/orbit/creditCase.js', 'utf8');
  assert.doesNotMatch(src, /Date\.now|new Date\(\)/);
});

test('CP26/7 clock: an open referral counts to the case date and can pass the window', async () => {
  const bundle = demoBundle('receipt');
  const L = DEMO_ORGS.lender;
  const noResponse = { ...bundle, chains: { ...bundle.chains, [L]: bundle.chains[L].filter((e) => e.eventType !== 'LENDER_RESPONDED') } };
  const a = assessEvidence(noResponse, await verifyAll(noResponse));
  assert.equal(a.response.open, true);
  assert.equal(a.response.to, CASE_AS_OF);
  assert.equal(a.response.elapsed, 13);
  const late = { ...bundle, chains: { ...bundle.chains, [L]: bundle.chains[L].map((e) => (e.eventType === 'LENDER_RESPONDED' ? { ...e, occurredAt: '2026-11-20' } : e)) } };
  const b = assessEvidence(late, await verifyAll(late));
  assert.equal(b.response.elapsed, 21);
  assert.equal(b.response.withinWindow, false);
  assert.equal(b.response.integrity, 'failed', 'and the edit is visible');
});

test('tamper: each target edits one field of one block, in a copy; the original is untouched', async () => {
  const { tamperTargets, applyTamper } = await import('../../src/lib/orbit/creditCase.js');
  const bundle = demoBundle('conflict');
  const before = JSON.stringify(bundle.chains);
  const targets = tamperTargets(bundle.chains);
  assert.ok(targets.length >= 5);
  assert.ok(targets.some((t) => t.orgId === DEMO_ORGS.B && t.field === 'outcome'));
  for (const t of targets) {
    const edited = applyTamper(bundle.chains, t.id);
    const changed = [];
    for (const [orgId, events] of Object.entries(edited)) {
      events.forEach((e, i) => {
        for (const k of Object.keys(e)) if (e[k] !== bundle.chains[orgId][i][k]) changed.push(`${orgId}#${e.blockIndex}.${k}`);
      });
    }
    assert.deepEqual(changed, [`${t.orgId}#${t.blockIndex}.${t.field}`], t.id);
    const v = await verifyAll({ ...bundle, chains: edited });
    assert.equal(v[t.orgId].ok, false, `${t.id} is detected`);
    assert.equal(v[t.orgId].anchor.matches, false);
  }
  assert.equal(JSON.stringify(bundle.chains), before);
  assert.equal(applyTamper(bundle.chains, null), bundle.chains, 'reset returns the original');
  assert.throws(() => applyTamper(bundle.chains, 'nope'));
});
