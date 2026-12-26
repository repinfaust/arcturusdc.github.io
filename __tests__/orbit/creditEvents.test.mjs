// Credit correction event family (D-SITE-103). Identifiers and enums only: no free text.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EVIDENCE_FAMILIES, EVIDENCE_EVENT_TYPES, validateEvidenceEvent } from '../../src/lib/orbit/eventTypes.js';

const base = { orgId: 'demo-lender', eventId: 'ev_cf017_lender_01', occurredAt: '2026-11-01', chainVersion: 2 };
const agencyBase = { orgId: 'demo-agency-b', eventId: 'ev_cf017_agency_b_01', occurredAt: '2026-11-06', chainVersion: 2, agencyId: 'demo-agency-b' };

const VALID = {
  DISPUTE_REFERRED: { ...agencyBase, eventType: 'DISPUTE_REFERRED', disputeRef: 'R30', lenderId: 'demo-lender' },
  DISPUTE_RECEIVED: { ...base, eventType: 'DISPUTE_RECEIVED', caseRef: 'CF-017', channel: 'agency-referral', disputeRef: 'R30' },
  CORRECTION_APPROVED: { ...base, eventType: 'CORRECTION_APPROVED', caseRef: 'CF-017', itemRef: 'C17', reviewerRole: 'complaints-handler' },
  CORRECTION_SUBMITTED: { ...base, eventType: 'CORRECTION_SUBMITTED', caseRef: 'CF-017', itemRef: 'C17', batchRef: 'B42', agencyId: 'demo-agency-b' },
  LENDER_RESPONDED: { ...base, eventType: 'LENDER_RESPONDED', caseRef: 'CF-017', disputeRef: 'R30', agencyId: 'demo-agency-b', responseCode: 'amended' },
  AGENCY_RECEIPT: { ...agencyBase, eventType: 'AGENCY_RECEIPT', batchRef: 'B42', scope: 'batch' },
  AGENCY_OUTCOME: { ...agencyBase, eventType: 'AGENCY_OUTCOME', itemRef: 'C17', batchRef: 'B42', outcome: 'rejected', reasonCode: 'reference-mismatch' },
  CUSTOMER_UPDATED: { ...base, eventType: 'CUSTOMER_UPDATED', caseRef: 'CF-017', messageTemplateId: 'tpl-correction-pending' },
  CASE_CLOSED: { ...base, eventType: 'CASE_CLOSED', caseRef: 'CF-017', closureCode: 'resolved-confirmed' },
};

const REQUIRED = {
  DISPUTE_REFERRED: ['disputeRef', 'lenderId', 'agencyId', 'orgId'],
  DISPUTE_RECEIVED: ['caseRef', 'orgId', 'channel'],
  CORRECTION_APPROVED: ['caseRef', 'itemRef', 'orgId', 'reviewerRole'],
  CORRECTION_SUBMITTED: ['caseRef', 'itemRef', 'batchRef', 'agencyId', 'orgId'],
  LENDER_RESPONDED: ['caseRef', 'disputeRef', 'agencyId', 'orgId', 'responseCode'],
  AGENCY_RECEIPT: ['batchRef', 'agencyId', 'orgId', 'scope'],
  AGENCY_OUTCOME: ['itemRef', 'batchRef', 'agencyId', 'orgId', 'outcome'],
  CUSTOMER_UPDATED: ['caseRef', 'orgId', 'messageTemplateId'],
  CASE_CLOSED: ['caseRef', 'orgId', 'closureCode'],
};

test('the credit family has exactly the nine types, all registered', () => {
  assert.deepEqual(EVIDENCE_FAMILIES.credit, Object.keys(VALID));
  for (const t of EVIDENCE_FAMILIES.credit) assert.equal(EVIDENCE_EVENT_TYPES[t], t);
});

for (const [type, event] of Object.entries(VALID)) {
  test(`${type}: accepted as specified, with an optional recordRef`, () => {
    assert.deepEqual(validateEvidenceEvent(event), { valid: true, errors: [] });
    assert.equal(validateEvidenceEvent({ ...event, recordRef: 'A61' }).valid, true);
  });

  test(`${type}: each required field is required`, () => {
    for (const k of [...REQUIRED[type], 'eventId', 'occurredAt', 'chainVersion']) {
      const { [k]: _, ...rest } = event;
      const v = validateEvidenceEvent(rest);
      assert.equal(v.valid, false, `${type} without ${k}`);
      assert.ok(v.errors.some((e) => e.includes(k)), `${type} without ${k}: ${v.errors}`);
    }
  });

  test(`${type}: free text and unknown fields are refused`, () => {
    for (const k of Object.keys(event).filter((k) => typeof event[k] === 'string' && k !== 'eventType')) {
      assert.equal(validateEvidenceEvent({ ...event, [k]: 'The customer called us' }).valid, false, `free text in ${k}`);
    }
    assert.equal(validateEvidenceEvent({ ...event, note: 'x' }).valid, false);
    assert.equal(validateEvidenceEvent({ ...event, notes: 'paid' }).valid, false);
  });
}

test('enums: only the listed values', () => {
  assert.equal(validateEvidenceEvent({ ...VALID.DISPUTE_RECEIVED, channel: 'carrier-pigeon' }).valid, false);
  assert.equal(validateEvidenceEvent({ ...VALID.CORRECTION_APPROVED, reviewerRole: 'ceo' }).valid, false);
  assert.equal(validateEvidenceEvent({ ...VALID.AGENCY_OUTCOME, outcome: 'pending' }).valid, false);
  assert.equal(validateEvidenceEvent({ ...VALID.AGENCY_OUTCOME, reasonCode: 'because' }).valid, false);
  assert.equal(validateEvidenceEvent({ ...VALID.CASE_CLOSED, closureCode: 'done' }).valid, false);
  assert.equal(validateEvidenceEvent({ ...VALID.LENDER_RESPONDED, responseCode: 'sorted' }).valid, false);
  assert.equal(validateEvidenceEvent({ ...VALID.AGENCY_RECEIPT, scope: 'item' }).valid, false);
  const { reasonCode: _, ...noReason } = VALID.AGENCY_OUTCOME;
  assert.equal(validateEvidenceEvent({ ...noReason, outcome: 'applied' }).valid, true, 'reasonCode is optional');
});

test('AGENCY_RECEIPT carries no item-level outcome', () => {
  for (const extra of [{ itemRef: 'C17' }, { outcome: 'applied' }, { reasonCode: 'duplicate' }, { caseRef: 'CF-017' }]) {
    const v = validateEvidenceEvent({ ...VALID.AGENCY_RECEIPT, ...extra });
    assert.equal(v.valid, false, JSON.stringify(extra));
  }
});

test('agency declarations are made on the agency\'s own chain', () => {
  for (const t of ['DISPUTE_REFERRED', 'AGENCY_RECEIPT', 'AGENCY_OUTCOME']) {
    const v = validateEvidenceEvent({ ...VALID[t], agencyId: 'demo-agency-a' });
    assert.equal(v.valid, false);
    assert.ok(v.errors.some((e) => /agencyId must equal orgId/.test(e)));
  }
});

test('a referral names the lender, never an outcome; a response answers one referral', () => {
  for (const extra of [{ outcome: 'applied' }, { itemRef: 'C17' }, { caseRef: 'CF-017' }]) {
    assert.equal(validateEvidenceEvent({ ...VALID.DISPUTE_REFERRED, ...extra }).valid, false, JSON.stringify(extra));
  }
  const { disputeRef: _, ...noRef } = VALID.LENDER_RESPONDED;
  assert.equal(validateEvidenceEvent(noRef).valid, false);
  const { disputeRef: __, ...directDispute } = VALID.DISPUTE_RECEIVED;
  assert.equal(validateEvidenceEvent({ ...directDispute, channel: 'phone' }).valid, true, 'disputeRef is optional on DISPUTE_RECEIVED');
});

test('fields from one family are refused in another', () => {
  assert.equal(validateEvidenceEvent({ ...VALID.CASE_CLOSED, metrics: { n: 1 } }).valid, false);
  assert.equal(validateEvidenceEvent({ ...VALID.DISPUTE_RECEIVED, decisionId: 'D-001' }).valid, false);
  const control = { eventType: 'CONTROL_TRIGGERED', orgId: 'org-a', eventId: 'ev_123', system: 'sys', occurredAt: '2026-10-26', chainVersion: 2, version: 'v1', controlId: 'c1', policyHash: 'a'.repeat(64) };
  assert.equal(validateEvidenceEvent(control).valid, true);
  assert.equal(validateEvidenceEvent({ ...control, caseRef: 'CF-017' }).valid, false);
  assert.equal(validateEvidenceEvent({ ...control, outcome: 'applied' }).valid, false);
});

// D-SITE-132: a correction travels in a batch or as a manual amendment request, never both or neither.
test('submission, receipt and outcome take exactly one of batchRef and amendmentRef', () => {
  for (const type of ['CORRECTION_SUBMITTED', 'AGENCY_RECEIPT', 'AGENCY_OUTCOME']) {
    const { batchRef, ...rest } = VALID[type];
    const amendment = { ...rest, amendmentRef: 'M42', ...(type === 'AGENCY_RECEIPT' ? { scope: 'amendment-request' } : {}) };
    assert.equal(validateEvidenceEvent(VALID[type]).valid, true, `${type}: batch records stay valid`);
    assert.equal(validateEvidenceEvent(amendment).valid, true, `${type}: ${validateEvidenceEvent(amendment).errors}`);
    assert.equal(validateEvidenceEvent({ ...amendment, batchRef }).valid, false, `${type}: both`);
    assert.equal(validateEvidenceEvent(rest).valid, false, `${type}: neither`);
    assert.equal(validateEvidenceEvent({ ...amendment, amendmentRef: 'free text' }).valid, false, type);
  }
  for (const [scope, ref] of [['batch', { amendmentRef: 'M42' }], ['amendment-request', { batchRef: 'B42' }]]) {
    const { batchRef: _b, scope: _s, ...rest } = VALID.AGENCY_RECEIPT;
    assert.equal(validateEvidenceEvent({ ...rest, scope, ...ref }).valid, false, `scope ${scope} must match its reference`);
  }
  assert.equal(validateEvidenceEvent({ ...VALID.CUSTOMER_UPDATED, amendmentRef: 'M42' }).valid, false);
});
