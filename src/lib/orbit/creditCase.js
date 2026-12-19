// Fictional CF–017. Occurrence and absence of a receipt have different meanings.
const original = [
  { date: '02 Nov', source: 'Account history', detail: 'Payment posted by the due date. The account still shows a missed payment.', ref: 'P09' },
  { date: '04 Nov', source: 'Case notes', detail: 'A reviewer approved the correction. The lender updated its own record.', ref: 'N12' },
  { date: '05 Nov', source: 'Reporting log', detail: 'The lender sent correction C17 to both agencies in batch B42.', ref: 'B42', item: 'C17' },
  { date: '06 Nov', source: 'Agency A', agency: 'A', item: 'C17', outcome: 'Applied', detail: 'Agency A confirmed it applied correction C17.', ref: 'A61' },
];
const receipt = { date: '06 Nov', source: 'Agency B', agency: 'B', detail: 'Agency B acknowledged delivery of batch B42. The receipt covers the whole file.', ref: 'B62' };
const applied = { date: '07 Nov', source: 'Agency B', agency: 'B', item: 'C17', outcome: 'Applied', detail: 'Agency B confirmed it applied correction C17.', ref: 'B71' };
const rejected = { date: '07 Nov', source: 'Agency B', agency: 'B', item: 'C17', outcome: 'Rejected', detail: 'Agency B reported a reference mismatch and rejected C17.', ref: 'B72' };

export const scenarios = [
  ['receipt', 'Batch receipt only', [receipt]],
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
        ? 'Agency B received our file. We still need to check what happened to your entry.'
        : 'We’re waiting for a response from Agency B about your entry.',
      'Ask credit reporting to trace C17 in batch B42 and agree an update date with the customer.',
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
