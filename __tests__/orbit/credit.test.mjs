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
