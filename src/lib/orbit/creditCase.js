// Fictional CF–017. Occurrence and absence of a receipt have different meanings.
const original = [
  { date: '02 Nov', source: 'Account history', detail: 'Payment posted by the due date. The account still shows a missed payment.', ref: 'P09' },
  { date: '04 Nov', source: 'Case notes', detail: 'A reviewer approved the correction. The lender updated its own record.', ref: 'N12' },
  { date: '05 Nov', source: 'Amendment log', detail: 'The lender asked both agencies for a manual amendment (correction C17, request M42).', ref: 'M42', item: 'C17' },
  { date: '06 Nov', source: 'Agency A', agency: 'A', item: 'C17', outcome: 'Applied', detail: 'Agency A confirmed it applied correction C17.', ref: 'A61' },
];
const receipt = { date: '06 Nov', source: 'Agency B', agency: 'B', detail: 'Agency B acknowledged amendment request M42. The receipt doesn’t say whether the change was made.', ref: 'B62' };
const applied = { date: '07 Nov', source: 'Agency B', agency: 'B', item: 'C17', outcome: 'Applied', detail: 'Agency B confirmed it applied correction C17.', ref: 'B71' };
const rejected = { date: '07 Nov', source: 'Agency B', agency: 'B', item: 'C17', outcome: 'Rejected', detail: 'Agency B reported a reference mismatch and rejected C17.', ref: 'B72' };

export const scenarios = [
  ['receipt', 'Receipt only', [receipt]],
  ['missing', 'No response', []],
  ['applied', 'Correction applied', [receipt, applied]],
  ['rejected', 'Correction rejected', [receipt, rejected]],
  ['conflict', 'Conflicting replies', [receipt, applied, rejected]],
];

export function assessAgency(records, agency) {
  const outcomes = new Set(records.filter(r => r.agency === agency && r.item === 'C17' &&
    ['Applied', 'Rejected'].includes(r.outcome)).map(r => r.outcome));
  if (outcomes.size > 1) return 'Conflicting';
  return [...outcomes][0] || 'Unconfirmed';
}

export function caseReport(scenario) {
  const choice = scenarios.find(([key]) => key === scenario);
  if (!choice) throw new Error('Unknown case scenario');
  const records = [...original, ...choice[2]];
  const agencies = { A: assessAgency(records, 'A'), B: assessAgency(records, 'B') };
  const [reply, next] = {
    Unconfirmed: [
      records.includes(receipt)
        ? 'Agency B received our request. We still need to check what happened to your entry.'
        : 'We’re waiting for a response from Agency B about your entry.',
      'Ask credit reporting to trace C17 in amendment request M42 and agree an update date with the customer.',
    ],
    Applied: ['Agency B also confirmed the correction. We haven’t checked what appears on your reports yet.',
      'Ask the handler to check the next report refresh before confirming what the customer can see.'],
    Rejected: ['Agency B rejected our correction. We need to check the reference and send it again.',
      'Credit reporting should check the account reference, resubmit and obtain an outcome for the new entry.'],
    Conflicting: ['Agency B sent two different answers about your entry. We need to check which one is current.',
      'Escalate B71 and B72 to the reporting lead. Request a definitive response before closing the case.'],
  }[agencies.B];
  return { caseId: 'CF-017', synthetic: true, scenario: choice[1], records, agencies, display: 'Unknown',
    reply: 'We corrected our record. Agency A confirmed the change. ' + reply, next };
}

/* ==========================================================
   Anchored demo chains (D-SITE-104)
   Each fictional organisation declares its own events on its own chain. The walkthrough records
   above map onto credit events (D-SITE-103); P09 is the lender's internal account history and
   has no event. All dates are fixed. Nothing here reads the clock.
   ========================================================== */

export const DEMO_ORGS = { lender: 'demo-lender', A: 'demo-agency-a', B: 'demo-agency-b' };
export const ORG_NAMES = { [DEMO_ORGS.lender]: 'Lender', [DEMO_ORGS.A]: 'Agency A', [DEMO_ORGS.B]: 'Agency B' };
export const CASE_REF = 'CF-017';
export const CASE_AS_OF = '2026-11-12'; // the customer call the walkthrough prepares for
// The lender's response to an agency's dispute referral (CP26/7 paras 3.76-3.77). It is not a deadline
// for the agency's own correction, which is timed from submission without a deadline.
export const RESPONSE_WINDOW = { days: 14, label: 'proposed in FCA CP26/7; final rules pending (FCA update expected 2027)' };
const DISPUTE_REF = 'R30';

const ITEM = 'C17';
const AMENDMENT = 'M42'; // a past monthly status needs a manual amendment, not a batch (D-SITE-132)
const MONTHS = { Nov: '11' };
const isoDate = (d) => { const [day, mon] = d.split(' '); return `2026-${MONTHS[mon]}-${day.padStart(2, '0')}`; };
const eventId = (orgId, n) => `ev_cf017_${orgId.replace(/-/g, '_')}_${String(n).padStart(2, '0')}`;

function agencyEvent(record, n) {
  const orgId = DEMO_ORGS[record.agency];
  const common = { orgId, eventId: eventId(orgId, n), occurredAt: isoDate(record.date), chainVersion: 2, agencyId: orgId, amendmentRef: AMENDMENT, recordRef: record.ref };
  if (!record.outcome) return { eventType: 'AGENCY_RECEIPT', ...common, scope: 'amendment-request' };
  const outcome = record.outcome.toLowerCase();
  return { eventType: 'AGENCY_OUTCOME', ...common, itemRef: ITEM, outcome, ...(outcome === 'rejected' ? { reasonCode: 'reference-mismatch' } : {}) };
}

/** The payloads each organisation declares in a scenario, in chain order. */
export function creditDemoEvents(scenario) {
  const choice = scenarios.find(([key]) => key === scenario);
  if (!choice) throw new Error('Unknown case scenario');
  const lender = DEMO_ORGS.lender;
  const [, approval, submission, agencyA] = original;
  const base = (n, occurredAt) => ({ orgId: lender, eventId: eventId(lender, n), occurredAt, chainVersion: 2, caseRef: CASE_REF });
  const B = DEMO_ORGS.B;
  // The customer disputed the entry with Agency B, which referred it to the lender on 30 Oct.
  const referral = { eventType: 'DISPUTE_REFERRED', orgId: B, eventId: eventId(B, 1), occurredAt: '2026-10-30', chainVersion: 2, agencyId: B, disputeRef: DISPUTE_REF, lenderId: lender };
  const payloads = {
    [lender]: [
      { eventType: 'DISPUTE_RECEIVED', ...base(1, '2026-10-30'), channel: 'agency-referral', disputeRef: DISPUTE_REF },
      { eventType: 'CORRECTION_APPROVED', ...base(2, isoDate(approval.date)), itemRef: ITEM, reviewerRole: 'complaints-handler', recordRef: approval.ref },
      ...['A', 'B'].map((agency, i) => ({ eventType: 'CORRECTION_SUBMITTED', ...base(3 + i, isoDate(submission.date)), itemRef: ITEM, amendmentRef: AMENDMENT, agencyId: DEMO_ORGS[agency], recordRef: submission.ref })),
      { eventType: 'LENDER_RESPONDED', ...base(5, isoDate(submission.date)), disputeRef: DISPUTE_REF, agencyId: B, responseCode: 'amended' },
    ],
    [DEMO_ORGS.A]: [agencyEvent(agencyA, 1)],
    [B]: [referral, ...choice[2].map((r, i) => agencyEvent(r, i + 2))],
  };
  return { scenario, caseRef: CASE_REF, orgs: DEMO_ORGS, payloads };
}

/* Case history (D-SITE-121): one entry per chained record, worded from the record itself. */
/** P09 is the lender's internal account history. No chain holds it, so it is never listed as a record. */
export const CASE_BACKGROUND = { ref: original[0].ref, source: original[0].source, detail: original[0].detail };
export const RESPONSE_LABELS = { amended: 'entry corrected', 'no-change': 'no change', 'information-requested': 'information requested' };
const REASONS = { 'reference-mismatch': 'a reference mismatch' };
const name = (orgId) => ORG_NAMES[orgId] ?? orgId;
const HISTORY = {
  DISPUTE_REFERRED: (e) => [e.disputeRef, `${name(e.agencyId)} referred the customer’s dispute to the lender.`],
  DISPUTE_RECEIVED: (e) => [e.disputeRef, `The lender received the dispute by ${e.channel === 'agency-referral' ? 'agency referral' : e.channel}.`],
  CORRECTION_APPROVED: (e) => [e.recordRef, `A reviewer (${e.reviewerRole.replace(/-/g, ' ')}) approved correction ${e.itemRef}.`],
  CORRECTION_SUBMITTED: (e) => [e.recordRef, `The lender asked ${name(e.agencyId)} for a manual amendment (correction ${e.itemRef}, request ${e.amendmentRef}).`],
  LENDER_RESPONDED: (e) => [e.disputeRef, `The lender replied to ${name(e.agencyId)}’s referral: ${RESPONSE_LABELS[e.responseCode] ?? e.responseCode}.`],
  AGENCY_RECEIPT: (e) => [e.recordRef, `${name(e.agencyId)} acknowledged amendment request ${e.amendmentRef}. The receipt doesn’t say whether the change was made.`],
  AGENCY_OUTCOME: (e) => [e.recordRef, e.outcome === 'applied' ? `${name(e.agencyId)} confirmed it applied correction ${e.itemRef}.`
    : `${name(e.agencyId)} ${e.reasonCode ? `reported ${REASONS[e.reasonCode] ?? e.reasonCode} and ` : ''}rejected correction ${e.itemRef}.`],
};

/**
 * Every record in `chains`, in date order. On one date a referral comes first, then chain order.
 * `chains` may also be creditDemoEvents' payloads, which the chains were built from. With
 * `verifications`, a record whose contents no longer match its hash is marked `changed`.
 */
export function caseHistory(chains, verifications = {}) {
  const referralFirst = (h) => (h.eventType === 'DISPUTE_REFERRED' ? 0 : 1);
  return Object.entries(chains).flatMap(([orgId, events]) => events.map((e, i) => {
    const [ref, detail] = HISTORY[e.eventType](e);
    return { id: e.eventId, eventType: e.eventType, occurredAt: e.occurredAt, source: name(orgId), ref, detail, changed: verifications[orgId]?.blocks[i]?.hash === false };
  })).sort((a, b) => a.occurredAt.localeCompare(b.occurredAt) || referralFirst(a) - referralFirst(b));
}

// Identity (spec §6): a record belongs to this case by its record ID and its place in its organisation's
// chain, never by amendment or item reference. References only confirm a match.
const CASE_ID_PREFIX = `ev_${CASE_REF.toLowerCase().replace(/-/g, '')}_`;
const CASE_RECORD_TYPES = new Set(['AGENCY_RECEIPT', 'AGENCY_OUTCOME']);
/** IDs of the agency receipts and outcomes in a chain that belong to this case, in chain order. */
export function caseRecordIds(events) {
  return events.filter((e) => CASE_RECORD_TYPES.has(e.eventType) && typeof e.eventId === 'string' && e.eventId.startsWith(CASE_ID_PREFIX)).map((e) => e.eventId);
}
const referenceMatches = (e) => (e.eventType === 'AGENCY_RECEIPT'
  ? e.amendmentRef === AMENDMENT && e.scope === 'amendment-request'
  : e.itemRef === ITEM && e.amendmentRef === AMENDMENT);

const DAY_MS = 86_400_000;
const daysBetween = (from, to) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS);

/**
 * What a block's integrity means for a reader (D-SITE-110). 'fails': the block's own hash or link
 * breaks. 'cant-confirm': the block matches, but a changed block means the anchor no longer covers
 * it. Otherwise the verifier's 'anchored' or 'after-last-anchor'.
 */
export function integrityLabel(block) {
  if (!block || !block.hash || !block.link) return 'fails';
  if (block.integrity === 'failed') return 'cant-confirm';
  return block.integrity;
}
// Record states shown in call preparation use the tamper table's detection language (D-SITE-111).
const STATE_ORDER = ['changed-here', 'after-change', 'not-covered', 'not-yet-covered', 'covered'];
const worstState = (states) => (states.length ? STATE_ORDER.find((st) => states.includes(st)) : null);

function worstIntegrity(list) {
  if (!list.length) return null;
  if (list.includes('failed')) return 'failed';
  if (list.includes('after-last-anchor')) return 'after-last-anchor';
  return 'anchored';
}

/**
 * Per-agency evidence status and record integrity, kept apart: integrity says a record is
 * unchanged since it was anchored, never that it is true. `verifications` maps orgId to
 * verifyPublicChain's result for that org's chain as given (tampered or not).
 */
export function assessEvidence({ chains }, verifications) {
  const blockRecord = (orgId, e) => verifications[orgId]?.blocks.find((b) => b.blockIndex === e.blockIndex);
  const blockOf = (orgId, e) => blockRecord(orgId, e)?.integrity ?? 'failed';
  // A record's state for call preparation, with direction: 'not-covered' sits before the edited block
  // ("a later record was changed"), 'after-change' after it ("an earlier record was changed").
  const labelOf = (orgId, e) => {
    const st = detectionState(blockRecord(orgId, e));
    if (st !== 'not-covered' && st !== 'link-broken') return st;
    const changed = verifications[orgId]?.blocks.find((b) => !b.hash)?.blockIndex;
    return changed !== undefined && e.blockIndex < changed ? 'not-covered' : 'after-change';
  };
  const lender = DEMO_ORGS.lender;
  const lenderEvents = chains[lender] ?? [];

  // CP26/7 clocks, one per referring agency: its DISPUTE_REFERRED to the lender's LENDER_RESPONDED.
  const responses = [];
  for (const agency of ['A', 'B']) {
    const orgId = DEMO_ORGS[agency];
    const referral = (chains[orgId] ?? []).find((e) => e.eventType === 'DISPUTE_REFERRED' && e.agencyId === orgId && e.lenderId === lender);
    if (!referral) continue;
    const reply = lenderEvents.find((e) => e.eventType === 'LENDER_RESPONDED' && e.disputeRef === referral.disputeRef && e.agencyId === orgId);
    const to = reply ? reply.occurredAt : CASE_AS_OF;
    const elapsed = daysBetween(referral.occurredAt, to);
    responses.push({
      referredBy: agency, disputeRef: referral.disputeRef, from: referral.occurredAt, to, elapsed, open: !reply,
      withinWindow: elapsed <= RESPONSE_WINDOW.days, responseCode: reply?.responseCode ?? null,
      integrity: worstIntegrity([blockOf(orgId, referral), ...(reply ? [blockOf(lender, reply)] : [])]),
      records: { referral: labelOf(orgId, referral), reply: reply ? labelOf(lender, reply) : null },
    });
  }

  const agencies = {};
  for (const agency of ['A', 'B']) {
    const orgId = DEMO_ORGS[agency];
    const own = (chains[orgId] ?? []).filter((e) => e.orgId === orgId && e.agencyId === orgId);
    const ids = new Set(caseRecordIds(own));
    const caseRecords = own.filter((e) => ids.has(e.eventId));
    const mismatched = caseRecords.filter((e) => !referenceMatches(e));
    const outcomeEvents = own.filter((e) => e.eventType === 'AGENCY_OUTCOME' && e.itemRef === ITEM);
    const outcomes = outcomeEvents
      .map((e) => ({ outcome: e.outcome, reasonCode: e.reasonCode ?? null, occurredAt: e.occurredAt, recordRef: e.recordRef ?? null, blockIndex: e.blockIndex, integrity: blockOf(orgId, e) }));
    const receiptEvent = own.find((e) => e.eventType === 'AGENCY_RECEIPT' && e.amendmentRef === AMENDMENT && e.scope === 'amendment-request');
    const receipt = receiptEvent ? { occurredAt: receiptEvent.occurredAt, recordRef: receiptEvent.recordRef ?? null, blockIndex: receiptEvent.blockIndex, integrity: blockOf(orgId, receiptEvent) } : null;
    const distinct = new Set(outcomes.map((o) => o.outcome));
    const status = caseRecords.length === 0 ? 'missing'
      : mismatched.length ? 'reference-changed'
      : distinct.size > 1 ? 'contradictory'
      : distinct.has('rejected') ? 'rejected'
        : distinct.has('applied') ? 'confirmed-by-agency'
          : receipt ? 'receipt-only' : 'missing';
    // The lender's submission to this agency, found by identity; its references only confirm it.
    const submission = lenderEvents.find((e) => e.eventType === 'CORRECTION_SUBMITTED' && e.agencyId === orgId && e.eventId?.startsWith(CASE_ID_PREFIX));
    const to = outcomes.length ? outcomes.map((o) => o.occurredAt).sort().at(-1) : CASE_AS_OF;
    agencies[agency] = {
      orgId,
      status,
      integrity: worstIntegrity([...outcomes.map((o) => o.integrity), ...(receipt ? [receipt.integrity] : [])]),
      // Every record declared for this row, whatever its content now says, so an edit can't hide itself
      recordState: worstState([
        ...own.filter((e) => e.eventType === 'AGENCY_RECEIPT' || e.eventType === 'AGENCY_OUTCOME').map((e) => labelOf(orgId, e)),
        ...lenderEvents.filter((e) => e.eventType === 'CORRECTION_SUBMITTED' && e.agencyId === orgId).map((e) => labelOf(lender, e)),
      ]),
      outcomes,
      receipt,
      submitted: !!submission,
      submissionReferenceChanged: !!submission && (submission.itemRef !== ITEM || submission.amendmentRef !== AMENDMENT),
      mismatched: mismatched.map((e) => ({ recordRef: e.recordRef ?? null, blockIndex: e.blockIndex, amendmentRef: e.amendmentRef, itemRef: e.itemRef ?? null })),
      outcomeTiming: submission ? { from: submission.occurredAt, to, elapsed: daysBetween(submission.occurredAt, to), open: outcomes.length === 0 } : null,
    };
  }
  return { caseRef: CASE_REF, asOf: CASE_AS_OF, window: RESPONSE_WINDOW, responses, agencies };
}

/* Tamper exercise (D-SITE-104): predefined one-field edits, made in memory on a copy. */
const EDITS = {
  AGENCY_OUTCOME: (e) => ({ field: 'outcome', to: e.outcome === 'applied' ? 'rejected' : 'applied' }),
  AGENCY_RECEIPT: () => ({ field: 'amendmentRef', to: 'M43' }),
  CORRECTION_SUBMITTED: () => ({ field: 'itemRef', to: 'C18' }),
  CORRECTION_APPROVED: () => ({ field: 'reviewerRole', to: 'team-lead' }),
  DISPUTE_RECEIVED: () => ({ field: 'channel', to: 'phone' }),
  DISPUTE_REFERRED: () => ({ field: 'occurredAt', to: '2026-10-20' }),
  LENDER_RESPONDED: () => ({ field: 'occurredAt', to: '2026-11-20' }),
};

export function tamperTargets(chains) {
  const targets = [];
  for (const [orgId, events] of Object.entries(chains)) {
    for (const e of events) {
      const edit = EDITS[e.eventType]?.(e);
      if (!edit) continue;
      targets.push({ id: `${orgId}#${e.blockIndex}`, orgId, blockIndex: e.blockIndex, eventType: e.eventType, recordRef: e.recordRef ?? null, field: edit.field, from: e[edit.field], to: edit.to });
    }
  }
  return targets;
}

export function applyTamper(chains, targetId) {
  if (!targetId) return chains;
  const t = tamperTargets(chains).find((x) => x.id === targetId);
  if (!t) throw new Error('Unknown tamper target');
  return { ...chains, [t.orgId]: chains[t.orgId].map((e) => (e.blockIndex === t.blockIndex ? { ...e, [t.field]: t.to } : e)) };
}

/* Tamper verdict (D-SITE-111): catching the change is the demo succeeding, so the copy says what was
   caught, built from the actual edit and the actual browser check. */
export const FIELD_LABELS = {
  outcome: 'the outcome',
  amendmentRef: 'the amendment reference',
  itemRef: 'the item reference',
  reviewerRole: 'the reviewer role',
  channel: 'the channel',
  occurredAt: 'the date',
};
const ORG_POSSESSIVE = { [DEMO_ORGS.lender]: 'the lender’s', [DEMO_ORGS.A]: 'Agency A’s', [DEMO_ORGS.B]: 'Agency B’s' };

/** A block's row in the tamper table: 'changed-here', 'link-broken', 'not-covered', 'covered' or 'not-yet-covered'. */
export function detectionState(block) {
  if (!block || !block.hash) return 'changed-here';
  if (!block.link) return 'link-broken';
  if (block.integrity === 'failed') return 'not-covered';
  return block.integrity === 'anchored' ? 'covered' : 'not-yet-covered';
}

/** `verifications` is the check of the edited chains. Returns null when nothing is edited. */
export function tamperVerdict(originalChains, targetId, verifications) {
  if (!targetId) return null;
  const t = tamperTargets(originalChains).find((x) => x.id === targetId);
  if (!t) throw new Error('Unknown tamper target');
  const blocks = verifications[t.orgId]?.blocks ?? [];
  const next = blocks[t.blockIndex];
  const breaksNext = !!next && !next.link;
  const text = [
    `Caught. You changed ${FIELD_LABELS[t.field]} on ${ORG_POSSESSIVE[t.orgId]} block ${t.blockIndex} (${t.from} → ${t.to}).`,
    ` Its contents no longer match its fingerprint`,
    breaksNext ? `, which breaks the link from block ${t.blockIndex + 1}` : '',
    t.blockIndex > 1 ? ', and the time-stamp no longer covers the records before it.' : ', and the time-stamp no longer covers it.',
    ' This is what a quiet edit looks like.',
  ].join('');
  return { orgId: t.orgId, blockIndex: t.blockIndex, field: t.field, from: t.from, to: t.to, breaksNext, recordRef: t.recordRef, text };
}

/* Suggested reply and next action from the assessed evidence (spec §6), so they can never contradict the
   chips. With nothing edited they reproduce caseReport's wording for every scenario. */
function agencySentence(agency, status, alsoConfirmed) {
  return {
    'confirmed-by-agency': agency === 'A' ? 'Agency A confirmed the change.'
      : `Agency ${agency} ${alsoConfirmed ? 'also ' : ''}confirmed the correction. We haven’t checked what appears on your reports yet.`,
    'receipt-only': `Agency ${agency} received our request. We still need to check what happened to your entry.`,
    missing: `We’re waiting for a response from Agency ${agency} about your entry.`,
    rejected: `Agency ${agency} rejected our correction. We need to check the reference and send it again.`,
    contradictory: `Agency ${agency} sent two different answers about your entry. We need to check which one is current.`,
    'reference-changed': `Agency ${agency} has sent a record about your entry. We’re confirming it with them before we rely on it.`,
  }[status];
}
function agencyAction(agency, a) {
  return {
    'receipt-only': 'Ask credit reporting to trace C17 in amendment request M42 and agree an update date with the customer.',
    missing: 'Ask credit reporting to trace C17 in amendment request M42 and agree an update date with the customer.',
    rejected: 'Credit reporting should check the account reference, resubmit and obtain an outcome for the new entry.',
    contradictory: `Escalate ${a.outcomes.map((o) => o.recordRef).join(' and ')} to the reporting lead. Request a definitive response before closing the case.`,
    'reference-changed': `Check the record’s reference with Agency ${agency} before relying on it.`,
  }[a.status] ?? null;
}
export function evidenceReply(assessment) {
  const { A, B } = assessment.agencies;
  const reply = ['We corrected our record.', agencySentence('A', A.status, false),
    agencySentence('B', B.status, A.status === 'confirmed-by-agency')].join(' ');
  const actions = [...new Set([agencyAction('A', A), agencyAction('B', B)].filter(Boolean))];
  const next = actions.length ? actions.join(' ') : 'Ask the handler to check the next report refresh before confirming what the customer can see.';
  return { reply, next };
}
