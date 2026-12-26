import { routeRef } from './eventTypes.js';

/**
 * When a credit case may be closed as `resolved-confirmed` (D-SITE-130).
 *
 * Every agency involved must have confirmed, on its own chain, that it applied every item the lender
 * sent it. An agency is involved if any of the lender's records for the case name it. For each item,
 * the latest submission counts, so a rejection followed by an applied resubmission can be confirmed.
 * `chains` maps orgId to that organisation's records, in order. Returns reasons; none means allowed.
 */
export function confirmedClosureErrors(payload, chains) {
  const own = (chains[payload.orgId] ?? []).filter((e) => e.caseRef === payload.caseRef);
  const submissions = own.filter((e) => e.eventType === 'CORRECTION_SUBMITTED');
  if (!submissions.length) return [`no correction was sent for ${payload.caseRef}`];

  const errors = [];
  for (const agencyId of new Set(own.map((e) => e.agencyId).filter(Boolean))) {
    const latest = new Map(submissions.filter((s) => s.agencyId === agencyId).map((s) => [s.itemRef, s]));
    if (!latest.size) errors.push(`${agencyId} was sent no correction`);
    for (const [itemRef, submission] of latest) {
      const outcomes = (chains[agencyId] ?? []).filter((e) => e.eventType === 'AGENCY_OUTCOME' &&
        e.orgId === agencyId && e.itemRef === itemRef && routeRef(e) === routeRef(submission));
      if (!outcomes.length) errors.push(`${agencyId} has no outcome for ${itemRef}`);
      else if (outcomes.some((e) => e.outcome !== 'applied')) errors.push(`${agencyId} did not confirm ${itemRef}`);
    }
  }
  return errors;
}

export const isConfirmedClosure = (payload) => payload?.eventType === 'CASE_CLOSED' && payload.closureCode === 'resolved-confirmed';

/** The agencies whose chains are needed to check a closure, from the lender's own records. */
export const agenciesInCase = (payload, events) =>
  [...new Set(events.filter((e) => e.caseRef === payload.caseRef).map((e) => e.agencyId).filter(Boolean))];
