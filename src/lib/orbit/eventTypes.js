/**
 * Orbit Event Types and Schema Validation
 */

import crypto from 'crypto';

export const EVENT_TYPES = {
  PROFILE_REGISTERED: 'PROFILE_REGISTERED',
  PROFILE_UPDATED: 'PROFILE_UPDATED',
  CONSENT_GRANTED: 'CONSENT_GRANTED',
  CONSENT_REVOKED: 'CONSENT_REVOKED',
  DATA_USED: 'DATA_USED',
  DATA_SHARED: 'DATA_SHARED',
  VERIFICATION_REQUESTED: 'VERIFICATION_REQUESTED',
  VERIFICATION_RESPONDED: 'VERIFICATION_RESPONDED',
};

/**
 * Required fields per event type
 */
export const EVENT_SCHEMA = {
  [EVENT_TYPES.PROFILE_REGISTERED]: {
    required: ['userId', 'orgId', 'snapshotPointer', 'snapshotHash', 'scopes'],
  },
  [EVENT_TYPES.PROFILE_UPDATED]: {
    required: ['userId', 'orgId', 'snapshotPointer', 'snapshotHash', 'scopes'],
  },
  [EVENT_TYPES.CONSENT_GRANTED]: {
    required: ['userId', 'orgId', 'consentScope', 'consentStatus'],
  },
  [EVENT_TYPES.CONSENT_REVOKED]: {
    required: ['userId', 'orgId', 'consentScope', 'consentStatus'],
  },
  [EVENT_TYPES.DATA_USED]: {
    required: ['userId', 'orgId', 'scopes', 'purpose'],
  },
  [EVENT_TYPES.DATA_SHARED]: {
    required: ['userId', 'orgId', 'recipientOrgId', 'scopes'],
  },
  [EVENT_TYPES.VERIFICATION_REQUESTED]: {
    required: ['userId', 'orgId', 'recipientOrgId', 'verificationClaim'],
  },
  [EVENT_TYPES.VERIFICATION_RESPONDED]: {
    required: ['userId', 'orgId', 'recipientOrgId', 'verificationClaim', 'verificationResult'],
  },
};

/**
 * Validate event against schema
 */
export function validateEvent(event) {
  const schema = EVENT_SCHEMA[event.eventType];
  if (!schema) {
    return { valid: false, error: `Unknown event type: ${event.eventType}` };
  }

  const missing = schema.required.filter(field => !event[field]);
  if (missing.length > 0) {
    return { valid: false, error: `Missing required fields: ${missing.join(', ')}` };
  }

  return { valid: true };
}

/**
 * Generate event ID
 */
export function generateEventId() {
  return `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}


/* ==========================================================
   Generic control and evaluation events (D-SITE-053)
   From the 9 Aug 2026 direction note, plus HUMAN_REVIEW_COMPLETED (paired with
   HUMAN_REVIEW_REQUESTED) and PREREGISTRATION_FROZEN (an addition to the note).
   Strict, unlike validateEvent above: every field is typed, unknown fields are refused, and no
   string field accepts whitespace, so free text can't be stored. Nothing here is domain-specific;
   metric names are identifiers chosen by the source.
   ========================================================== */

export const EVIDENCE_FAMILIES = {
  control: ['CONTROL_TRIGGERED', 'CONTROL_OVERRIDDEN', 'ESCALATION_REQUESTED', 'HUMAN_REVIEW_REQUESTED', 'HUMAN_REVIEW_COMPLETED'],
  evaluation: ['EVALUATION_RUN', 'RUBRIC_VERSIONED', 'HUMAN_AUDIT_COMPLETED', 'REGRESSION_DETECTED', 'CLAIM_WITHDRAWN', 'PREREGISTRATION_FROZEN'],
  // D-SITE-103: a credit-file correction, declared item by item by the lender and each agency.
  credit: ['DISPUTE_REFERRED', 'DISPUTE_RECEIVED', 'CORRECTION_APPROVED', 'CORRECTION_SUBMITTED', 'LENDER_RESPONDED', 'AGENCY_RECEIPT', 'AGENCY_OUTCOME', 'CUSTOMER_UPDATED', 'CASE_CLOSED'],
};

export const EVIDENCE_EVENT_TYPES = Object.fromEntries(
  Object.values(EVIDENCE_FAMILIES).flat().map((t) => [t, t])
);
const CREDIT_TYPES = new Set(EVIDENCE_FAMILIES.credit);

const IDENT = /^[a-z0-9][a-z0-9._-]{0,63}$/;
const EVENT_ID = /^[a-z0-9][a-z0-9_-]{2,63}$/;
const DECISION_ID = /^[A-Z][A-Z0-9-]{1,23}$/;
const COMMIT = /^[0-9a-f]{7,40}$/;
const HASH = /^[0-9a-f]{12,64}$/;
const MODEL = /^[a-z0-9][a-z0-9.:-]{0,63}$/;
const METRIC_KEY = /^[a-z][a-z0-9_]{0,47}$/;
const OCCURRED_AT = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{1,6})?Z)?$/;
const MAX_METRICS = 64;
const MAX_LIST = 16;

const str = (re) => (v) => typeof v === 'string' && re.test(v);
const list = (re) => (v) => Array.isArray(v) && v.length <= MAX_LIST && v.every((x) => typeof x === 'string' && re.test(x));

// Field -> check. `metrics` is checked separately so each bad key is named.
const EVIDENCE_FIELDS = {
  eventType: (v) => Object.prototype.hasOwnProperty.call(EVIDENCE_EVENT_TYPES, v),
  orgId: str(EVENT_ID),
  eventId: str(EVENT_ID),
  system: str(IDENT),
  version: str(IDENT),
  decisionId: str(DECISION_ID),
  relatedDecisionIds: list(DECISION_ID),
  commit: str(COMMIT),
  policyHash: str(HASH),
  promptHash: str(HASH),
  rubricHash: str(HASH),
  previousRubricHash: str(HASH),
  preregHash: str(HASH),
  artifactHash: str(HASH),
  modelSnapshots: list(MODEL),
  metrics: null,
  controlId: str(IDENT),
  supersedesEventId: str(EVENT_ID),
  withdrawsEventId: str(EVENT_ID),
  subjectEventId: str(EVENT_ID),
  occurredAt: (v) => typeof v === 'string' && OCCURRED_AT.test(v) && !Number.isNaN(Date.parse(v)),
  backfilled: (v) => typeof v === 'boolean',
  chainVersion: (v) => v === 2,
};

const COMMON_REQUIRED = ['eventType', 'orgId', 'eventId', 'system', 'occurredAt', 'chainVersion'];

/* Credit family (D-SITE-103). Each type has its own allow-list, so an AGENCY_RECEIPT cannot
   carry an item outcome and no credit field can appear on a control or evaluation event.
   DISPUTE_REFERRED / LENDER_RESPONDED carry the CP26/7 response clock (agency referral to lender
   response); agency outcomes carry no deadline.
   References are short uppercase identifiers (CF-017, C17, B42); everything else is an enum. */
const REF = /^[A-Z][A-Z0-9-]{1,23}$/;
const oneOf = (...values) => (v) => values.includes(v);
export const CREDIT_ENUMS = {
  channel: ['agency-referral', 'phone', 'email', 'letter', 'web'],
  reviewerRole: ['complaints-handler', 'credit-reporting', 'team-lead'],
  outcome: ['applied', 'rejected'],
  reasonCode: ['reference-mismatch', 'data-format', 'duplicate', 'superseded'],
  closureCode: ['resolved-confirmed', 'resolved-partial', 'withdrawn'],
  responseCode: ['amended', 'no-change', 'information-requested'],
  scope: ['batch', 'amendment-request'],
};
const CREDIT_FIELDS = {
  eventType: (v) => CREDIT_TYPES.has(v),
  orgId: str(EVENT_ID),
  eventId: str(EVENT_ID),
  occurredAt: EVIDENCE_FIELDS.occurredAt,
  chainVersion: EVIDENCE_FIELDS.chainVersion,
  recordRef: str(REF),
  caseRef: str(REF),
  itemRef: str(REF),
  batchRef: str(REF),
  amendmentRef: str(REF),
  agencyId: str(EVENT_ID),
  lenderId: str(EVENT_ID),
  disputeRef: str(REF),
  messageTemplateId: str(IDENT),
  ...Object.fromEntries(Object.entries(CREDIT_ENUMS).map(([k, values]) => [k, oneOf(...values)])),
};
const CREDIT_COMMON = ['eventType', 'orgId', 'eventId', 'occurredAt', 'chainVersion'];
// `route`: how the correction travelled, in a batch or as a manual amendment request. Exactly one (D-SITE-132).
const ROUTE_REFS = ['batchRef', 'amendmentRef'];
export const routeRef = (e) => e.batchRef ?? e.amendmentRef;
export const CREDIT_SCHEMA = {
  DISPUTE_REFERRED: { required: ['disputeRef', 'lenderId', 'agencyId'] },
  DISPUTE_RECEIVED: { required: ['caseRef', 'channel'], optional: ['disputeRef'] },
  CORRECTION_APPROVED: { required: ['caseRef', 'itemRef', 'reviewerRole'] },
  CORRECTION_SUBMITTED: { required: ['caseRef', 'itemRef', 'agencyId'], route: true },
  LENDER_RESPONDED: { required: ['caseRef', 'disputeRef', 'agencyId', 'responseCode'] },
  AGENCY_RECEIPT: { required: ['agencyId', 'scope'], route: true },
  AGENCY_OUTCOME: { required: ['itemRef', 'agencyId', 'outcome'], optional: ['reasonCode'], route: true },
  CUSTOMER_UPDATED: { required: ['caseRef', 'messageTemplateId'] },
  CASE_CLOSED: { required: ['caseRef', 'closureCode'] },
};

const AGENCY_DECLARED = new Set(['DISPUTE_REFERRED', 'AGENCY_RECEIPT', 'AGENCY_OUTCOME']);

function validateCreditEvent(event, present) {
  const schema = CREDIT_SCHEMA[event.eventType];
  const required = [...CREDIT_COMMON, ...schema.required];
  const allowed = new Set([...required, ...(schema.optional || []), ...(schema.route ? ROUTE_REFS : []), 'recordRef']);
  const errors = [];
  for (const k of present) {
    if (!allowed.has(k)) errors.push(`unknown field for ${event.eventType}: ${k}`);
    else if (!CREDIT_FIELDS[k](event[k])) errors.push(`invalid ${k}`);
  }
  for (const k of required) if (!present.includes(k)) errors.push(`missing ${k}`);
  if (schema.route && ROUTE_REFS.filter((k) => present.includes(k)).length !== 1) errors.push('needs exactly one of batchRef and amendmentRef');
  if (event.eventType === 'AGENCY_RECEIPT' && present.includes('batchRef') !== (event.scope === 'batch')) errors.push('scope must match the reference');
  if (AGENCY_DECLARED.has(event.eventType) && present.includes('agencyId') && event.agencyId !== event.orgId) {
    errors.push('agencyId must equal orgId: an agency declares on its own chain');
  }
  return { valid: errors.length === 0, errors };
}
const CONTROL_REQUIRED = ['version', 'controlId', 'policyHash'];

export const EVIDENCE_SCHEMA = {
  CONTROL_TRIGGERED: CONTROL_REQUIRED,
  CONTROL_OVERRIDDEN: CONTROL_REQUIRED,
  ESCALATION_REQUESTED: CONTROL_REQUIRED,
  HUMAN_REVIEW_REQUESTED: CONTROL_REQUIRED,
  HUMAN_REVIEW_COMPLETED: [...CONTROL_REQUIRED, 'subjectEventId'],
  EVALUATION_RUN: ['version', 'commit', 'modelSnapshots', 'metrics', 'decisionId'],
  RUBRIC_VERSIONED: ['rubricHash', 'commit', 'decisionId'],
  PREREGISTRATION_FROZEN: ['preregHash', 'commit', 'decisionId', 'metrics'],
  HUMAN_AUDIT_COMPLETED: ['commit', 'decisionId', 'metrics'],
  REGRESSION_DETECTED: ['decisionId', 'metrics', 'subjectEventId'],
  CLAIM_WITHDRAWN: ['decisionId', 'commit'],
};

function metricErrors(metrics) {
  if (metrics === null || typeof metrics !== 'object' || Array.isArray(metrics)) {
    return ['metrics must be an object of finite numbers'];
  }
  const keys = Object.keys(metrics);
  const errors = keys.length > MAX_METRICS ? [`metrics has more than ${MAX_METRICS} keys`] : [];
  for (const k of keys) {
    if (!METRIC_KEY.test(k)) errors.push(`metrics key not an identifier: ${k}`);
    else if (typeof metrics[k] !== 'number' || !Number.isFinite(metrics[k])) errors.push(`metrics.${k} must be a finite number`);
  }
  return errors;
}

/**
 * Validate a control or evaluation event. Returns { valid, errors } and never throws.
 * Fields with value undefined count as absent.
 */
export function validateEvidenceEvent(event) {
  if (event === null || typeof event !== 'object' || Array.isArray(event)) {
    return { valid: false, errors: ['event must be an object'] };
  }
  const present = Object.keys(event).filter((k) => event[k] !== undefined);
  if (CREDIT_TYPES.has(event.eventType)) return validateCreditEvent(event, present);
  const errors = [];

  for (const k of present) {
    if (!Object.prototype.hasOwnProperty.call(EVIDENCE_FIELDS, k)) errors.push(`unknown field: ${k}`);
    else if (k === 'metrics') errors.push(...metricErrors(event.metrics));
    else if (!EVIDENCE_FIELDS[k](event[k])) errors.push(`invalid ${k}`);
  }

  const required = [...COMMON_REQUIRED, ...(EVIDENCE_SCHEMA[event.eventType] || [])];
  for (const k of required) {
    if (!present.includes(k)) errors.push(`missing ${k}`);
  }

  if (event.eventType === 'PREREGISTRATION_FROZEN' && event.metrics && !Number.isInteger(event.metrics.prereg_version)) {
    errors.push('PREREGISTRATION_FROZEN needs metrics.prereg_version as an integer');
  }
  if (event.eventType === 'CLAIM_WITHDRAWN' && !present.includes('withdrawsEventId') && !present.includes('subjectEventId')) {
    errors.push('CLAIM_WITHDRAWN needs withdrawsEventId or subjectEventId');
  }

  return { valid: errors.length === 0, errors };
}

export function generateEvidenceEventId() {
  return `ev_${crypto.randomUUID().replace(/-/g, '')}`;
}
