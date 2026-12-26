import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { caseReport, assessAgency } from '../../src/lib/orbit/creditCase.js';

test('receipts and unrelated replies never establish application', () => {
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
import { creditDemoEvents, assessEvidence, DEMO_ORGS, CASE_AS_OF, RESPONSE_WINDOW, RESPONSE_LABELS, scenarios } from '../../src/lib/orbit/creditCase.js';
import { linkEventV2 } from '../../src/lib/orbit/chainV2.js';
import { anchorImprint } from '../../src/lib/orbit/anchors.js';
import { validateEvidenceEvent } from '../../src/lib/orbit/eventTypes.js';
import { verifyPublicChain } from '../../src/lib/orbit/verifyPublic.js';

function demoBundle(scenario, edit = (payloads) => payloads) {
  const payloads = edit(creditDemoEvents(scenario).payloads);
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
    for (const r of refs) assert.ok(['N12', 'M42', 'A61', 'B62', 'B71', 'B72'].includes(r), r);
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
    assert.equal(a.responses[0].integrity, 'anchored');
    assert.equal(a.agencies.B.submitted, true, 'the lender recorded submitting C17 to Agency B');
  }
});

test('a receipt is not an item outcome', async () => {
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
  assert.deepEqual(a.responses[0], { referredBy: 'B', disputeRef: 'R30', from: '2026-10-30', to: '2026-11-05', elapsed: 6, open: false, withinWindow: true, responseCode: 'amended', integrity: 'anchored', records: { referral: 'covered', reply: 'covered' } });
  assert.deepEqual(a.agencies.A.outcomeTiming, { from: '2026-11-05', to: '2026-11-06', elapsed: 1, open: false });
  assert.deepEqual(a.agencies.B.outcomeTiming, { from: '2026-11-05', to: '2026-11-07', elapsed: 2, open: false });
  assert.ok(!('withinWindow' in a.agencies.B.outcomeTiming), 'no deadline on agency outcomes');
  const missing = demoBundle('missing');
  const m = assessEvidence(missing, await verifyAll(missing));
  assert.deepEqual(m.agencies.B.outcomeTiming, { from: '2026-11-05', to: CASE_AS_OF, elapsed: 7, open: true });
  assert.equal(m.responses[0].elapsed, 6);
  const src = readFileSync('src/lib/orbit/creditCase.js', 'utf8');
  assert.doesNotMatch(src, /Date\.now|new Date\(\)/);
});

test('CP26/7 clock: an open referral counts to the case date and can pass the window', async () => {
  const bundle = demoBundle('receipt');
  const L = DEMO_ORGS.lender;
  const noResponse = { ...bundle, chains: { ...bundle.chains, [L]: bundle.chains[L].filter((e) => e.eventType !== 'LENDER_RESPONDED') } };
  const a = assessEvidence(noResponse, await verifyAll(noResponse));
  assert.equal(a.responses[0].open, true);
  assert.equal(a.responses[0].to, CASE_AS_OF);
  assert.equal(a.responses[0].elapsed, 13);
  const late = { ...bundle, chains: { ...bundle.chains, [L]: bundle.chains[L].map((e) => (e.eventType === 'LENDER_RESPONDED' ? { ...e, occurredAt: '2026-11-20' } : e)) } };
  const b = assessEvidence(late, await verifyAll(late));
  assert.equal(b.responses[0].elapsed, 21);
  assert.equal(b.responses[0].withinWindow, false);
  assert.equal(b.responses[0].integrity, 'failed', 'and the edit is visible');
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

// ---- Integrity wording: "fails" only for a block that itself breaks (David, 20 Dec) ----
test('integrityLabel: fails only when the block’s own hash or link breaks; untouched blocks under a broken anchor are "cant-confirm"', async () => {
  const { integrityLabel } = await import('../../src/lib/orbit/creditCase.js');
  assert.equal(integrityLabel({ hash: true, link: true, integrity: 'anchored' }), 'anchored');
  assert.equal(integrityLabel({ hash: true, link: true, integrity: 'after-last-anchor' }), 'after-last-anchor');
  assert.equal(integrityLabel({ hash: true, link: true, integrity: 'failed' }), 'cant-confirm');
  assert.equal(integrityLabel({ hash: false, link: true, integrity: 'failed' }), 'fails');
  assert.equal(integrityLabel({ hash: true, link: false, integrity: 'failed' }), 'fails');
  assert.equal(integrityLabel(undefined), 'fails');
});

test('tampering Agency B blames Agency B’s changed and broken blocks, says "cant-confirm" for its untouched ones, and leaves our response record anchored', async () => {
  const { tamperTargets, applyTamper, integrityLabel } = await import('../../src/lib/orbit/creditCase.js');
  const bundle = demoBundle('conflict');
  const t = tamperTargets(bundle.chains).find((x) => x.orgId === DEMO_ORGS.B && x.recordRef === 'B71');
  const chains = applyTamper(bundle.chains, t.id);
  const v = await verifyAll({ ...bundle, chains });
  assert.deepEqual(v[DEMO_ORGS.B].blocks.map(integrityLabel), ['cant-confirm', 'cant-confirm', 'fails', 'fails']);
  const a = assessEvidence({ chains }, v);
  assert.deepEqual(a.responses[0].records, { referral: 'not-covered', reply: 'covered' });
  assert.equal(a.agencies.B.recordState, 'changed-here');
  assert.equal(a.agencies.A.recordState, 'covered');
});

test('every scenario, every tamper target: the changed block "fails"; no block that passes hash and link is ever "fails"; our reply is flagged only when the lender chain changed', async () => {
  const { tamperTargets, applyTamper, integrityLabel } = await import('../../src/lib/orbit/creditCase.js');
  for (const [scenario] of scenarios) {
    const bundle = demoBundle(scenario);
    for (const t of tamperTargets(bundle.chains)) {
      const chains = applyTamper(bundle.chains, t.id);
      const v = await verifyAll({ ...bundle, chains });
      for (const [orgId, r] of Object.entries(v)) {
        for (const b of r.blocks) {
          const label = integrityLabel(b);
          if (orgId === t.orgId && b.blockIndex === t.blockIndex) assert.equal(label, 'fails', `${scenario} ${t.id}: changed block`);
          if (b.hash && b.link) assert.notEqual(label, 'fails', `${scenario} ${t.id}: ${orgId}#${b.blockIndex} passes but says fails`);
          if (orgId !== t.orgId) assert.equal(label, 'anchored', `${scenario} ${t.id}: other chain ${orgId} affected`);
        }
      }
      const a = assessEvidence({ chains }, v);
      const lenderChanged = t.orgId === DEMO_ORGS.lender;
      if (!lenderChanged) assert.equal(a.responses[0].records.reply, 'covered', `${scenario} ${t.id}: our reply wrongly flagged`);
      if (t.orgId !== DEMO_ORGS.B) assert.equal(a.responses[0].records.referral, 'covered', `${scenario} ${t.id}: referral wrongly flagged`);
      // "changed since the time-stamp" only for the record actually edited
      for (const agency of ['A', 'B']) {
        const st = a.agencies[agency].recordState;
        const edited = (t.orgId === DEMO_ORGS[agency] && ['AGENCY_RECEIPT', 'AGENCY_OUTCOME'].includes(t.eventType))
          || (t.eventType === 'CORRECTION_SUBMITTED' && bundle.chains[t.orgId][t.blockIndex - 1].agencyId === DEMO_ORGS[agency]);
        assert.equal(st === 'changed-here', edited, `${scenario} ${t.id}: Agency ${agency} row ${st}`);
      }
      if (t.eventType === 'LENDER_RESPONDED') assert.equal(a.responses[0].records.reply, 'changed-here', `${scenario} ${t.id}`);
      // Lender submissions count towards that agency's row, whatever their item reference now says
      if (t.eventType === 'CORRECTION_SUBMITTED') {
        const agency = Object.keys(DEMO_ORGS).find((k) => k !== 'lender' && DEMO_ORGS[k] === bundle.chains[t.orgId][t.blockIndex - 1].agencyId);
        assert.equal(a.agencies[agency].recordState, 'changed-here', `${scenario} ${t.id}: submission edit`);
      }
      // Direction: "a later record was changed" only before the edit; "an earlier record" only after it
      const dir = (orgId, blockIndex, st) => {
        if (st === 'not-covered') assert.ok(orgId === t.orgId && blockIndex < t.blockIndex, `${scenario} ${t.id}: ${orgId}#${blockIndex} not-covered`);
        if (st === 'after-change') assert.ok(orgId === t.orgId && blockIndex > t.blockIndex, `${scenario} ${t.id}: ${orgId}#${blockIndex} after-change`);
      };
      const ref = bundle.chains[DEMO_ORGS.B].find((e) => e.eventType === 'DISPUTE_REFERRED');
      const rep = bundle.chains[DEMO_ORGS.lender].find((e) => e.eventType === 'LENDER_RESPONDED');
      dir(DEMO_ORGS.B, ref.blockIndex, a.responses[0].records.referral);
      dir(DEMO_ORGS.lender, rep.blockIndex, a.responses[0].records.reply);
      if (t.eventType === 'DISPUTE_REFERRED') assert.equal(a.responses[0].records.referral, 'changed-here', `${scenario} ${t.id}`);
    }
  }
});

test('UI wording: detection language; the banner sits above the table; only the edited block is accented; nothing in alarm red', () => {
  const check = readFileSync('src/app/apps/stea/orbit/CheckYourself.js', 'utf8');
  const credit = readFileSync('src/app/apps/stea/orbit/CreditCase.js', 'utf8');
  const css = readFileSync('src/app/apps/stea/orbit/orbit.module.css', 'utf8');
  assert.match(check, /Change any record below\. If Orbit works, it will catch the change\./);
  assert.ok(check.indexOf('Change any record below') < check.indexOf('id="tamper-target"'), 'the invitation comes before the dropdown');
  assert.ok(check.indexOf('className={s.verdict}') > 0 && check.indexOf('className={s.verdict}') < check.indexOf('<table'), 'the banner comes before the table');
  assert.match(check, /tamperVerdict\(/);
  for (const h of ['Contents match', 'Linked to previous', 'Status']) assert.ok(check.includes(`>${h}<`), h);
  for (const h of ['>Hash<', '>Link<', 'Integrity since anchoring', '>Covered by time-stamp<']) assert.ok(!check.includes(h), `old header ${h}`);
  assert.match(check, /✓ Unchanged · covered by the time-stamp/);
  assert.doesNotMatch(check, /Every record matches its hash and link/);
  // Call preparation, in the same detection language: no alarm wording anywhere in the tamper flow
  assert.match(credit, /'changed-here': 'changed since the time-stamp'/);
  assert.match(credit, /'not-covered': 'not covered by the time-stamp \(a later record was changed\)'/);
  assert.match(credit, /'after-change': 'not covered by the time-stamp \(an earlier record was changed\)'/);
  assert.match(credit, /Agency \$\{r\.referredBy\}’s referral record: \$\{/);
  for (const src of [check, credit]) assert.doesNotMatch(src, /fails the integrity check|can’t be confirmed|can’t confirm|integrity check/);
  for (const [k, v] of [['changed-here', 'changed here'], ['link-broken', 'link broken by the change'], ['not-covered', 'not covered by the time-stamp'], ['covered', 'covered by the time-stamp']]) {
    assert.ok(check.includes(`'${k}': '${v}'`) || check.includes(`${k}: '${v}'`), k);
  }
  assert.match(check, /CHANGE DETECTED|Change detected/);
  assert.doesNotMatch(check, /no longer match|can’t confirm|✗ fails|s\.bad/);
  assert.match(check, /className=\{s\.key\}/);
  assert.match(css, /\.verdict\s*\{[^}]*border:\s*1px solid var\(--ink\)[^}]*border-left:\s*4px solid var\(--accent\)/s);
  assert.match(css, /\.changedHere\s*\{[^}]*color:\s*var\(--accent-text\)[^}]*font-weight:\s*700/s);
  assert.match(css, /\.notCovered\s*\{[^}]*color:\s*var\(--muted\)/);
  assert.match(credit, /referral record/);
  assert.match(credit, /Our response record/);
  assert.doesNotMatch(credit, /record amended/);
  assert.equal(RESPONSE_LABELS.amended, 'entry corrected');
  assert.match(credit, /RESPONSE_LABELS\[r\.responseCode\]/);
});

// ---- Tamper UX (D-SITE-111): detecting the change is the success state ----
const ORG_LABEL = { 'demo-lender': 'the lender’s', 'demo-agency-a': 'Agency A’s', 'demo-agency-b': 'Agency B’s' };
test('every tamper option in all five scenarios: the verdict names the exact field, block and values, from the real check', async () => {
  const { tamperTargets, applyTamper, tamperVerdict, detectionState, FIELD_LABELS } = await import('../../src/lib/orbit/creditCase.js');
  let checked = 0;
  for (const [scenario] of scenarios) {
    const bundle = demoBundle(scenario);
    for (const t of tamperTargets(bundle.chains)) {
      const v = await verifyAll({ ...bundle, chains: applyTamper(bundle.chains, t.id) });
      const verdict = tamperVerdict(bundle.chains, t.id, v);
      const where = `${scenario} ${t.id}`;
      assert.deepEqual([verdict.field, verdict.orgId, verdict.blockIndex, verdict.from, verdict.to], [t.field, t.orgId, t.blockIndex, t.from, t.to], where);
      assert.ok(verdict.text.startsWith('Caught. You changed '), where);
      assert.ok(verdict.text.includes(`${FIELD_LABELS[t.field]} on ${ORG_LABEL[t.orgId]} block ${t.blockIndex} (${t.from} → ${t.to})`), `${where}: ${verdict.text}`);
      assert.ok(verdict.text.includes('Its contents no longer match its fingerprint'), where);
      const hasNext = v[t.orgId].blocks.length > t.blockIndex;
      assert.equal(verdict.text.includes(`which breaks the link from block ${t.blockIndex + 1}`), hasNext, `${where}: next-link clause`);
      assert.equal(verdict.text.includes('the time-stamp no longer covers the records before it'), t.blockIndex > 1, `${where}: earlier-records clause`);
      if (t.blockIndex === 1) assert.ok(verdict.text.includes('the time-stamp no longer covers it'), where);
      assert.ok(verdict.text.endsWith('This is what a quiet edit looks like.'), where);
      // Table states, in detection language
      const states = v[t.orgId].blocks.map(detectionState);
      states.forEach((st, i) => {
        const n = i + 1;
        const want = n === t.blockIndex ? 'changed-here' : n === t.blockIndex + 1 ? 'link-broken' : 'not-covered';
        assert.equal(st, want, `${where}: block ${n}`);
      });
      for (const [orgId, r] of Object.entries(v)) if (orgId !== t.orgId) assert.ok(r.blocks.every((b) => detectionState(b) === 'covered'), `${where}: ${orgId}`);
      checked += 1;
    }
  }
  assert.ok(checked >= 40, `checked ${checked} tamper options`);
  const { tamperVerdict: tv } = await import('../../src/lib/orbit/creditCase.js');
  assert.equal(tv(demoBundle('applied').chains, null, {}), null, 'no banner without a change');
});

// ---- Reconcile by identity, never by business fields (spec §6) ----
test('M42 → M43 on Agency B’s receipt: "Found, reference changed", never "missing", with a matching reply and next action', async () => {
  const { tamperTargets, applyTamper, evidenceReply } = await import('../../src/lib/orbit/creditCase.js');
  const bundle = demoBundle('receipt');
  const t = tamperTargets(bundle.chains).find((x) => x.orgId === DEMO_ORGS.B && x.field === 'amendmentRef');
  assert.deepEqual([t.from, t.to], ['M42', 'M43']);
  const chains = applyTamper(bundle.chains, t.id);
  const a = assessEvidence({ chains }, await verifyAll({ ...bundle, chains }));
  assert.equal(a.agencies.B.status, 'reference-changed');
  assert.equal(a.agencies.B.recordState, 'changed-here');
  const { reply, next } = evidenceReply(a);
  assert.match(reply, /Agency B has sent a record about your entry\. We’re confirming it with them before we rely on it\./);
  assert.doesNotMatch(reply, /waiting for a response|no response/i);
  assert.equal(next, 'Check the record’s reference with Agency B before relying on it.');
});

test('untouched evidence reproduces the walkthrough’s reply and next action for every scenario', async () => {
  const { evidenceReply } = await import('../../src/lib/orbit/creditCase.js');
  for (const [scenario] of scenarios) {
    const bundle = demoBundle(scenario);
    const r = evidenceReply(assessEvidence(bundle, await verifyAll(bundle)));
    const legacy = caseReport(scenario);
    assert.equal(r.reply, legacy.reply, scenario);
    assert.equal(r.next, legacy.next, scenario);
  }
});

test('every tamper option in all five scenarios: no business-field edit produces "missing"; chip, record line, banner and reply agree', async () => {
  const { tamperTargets, applyTamper, tamperVerdict, evidenceReply, caseRecordIds } = await import('../../src/lib/orbit/creditCase.js');
  const SAYS = {
    'confirmed-by-agency': /Agency X (also )?confirmed/,
    'receipt-only': /Agency X received our request/,
    missing: /waiting for a response from Agency X/,
    rejected: /Agency X rejected our correction/,
    contradictory: /Agency X sent two different answers/,
    'reference-changed': /Agency X has sent a record about your entry\. We’re confirming it/,
  };
  for (const [scenario] of scenarios) {
    const bundle = demoBundle(scenario);
    for (const t of tamperTargets(bundle.chains)) {
      const chains = applyTamper(bundle.chains, t.id);
      const v = await verifyAll({ ...bundle, chains });
      const a = assessEvidence({ chains }, v);
      const { reply } = evidenceReply(a);
      const where = `${scenario} ${t.id} (${t.field} ${t.from}→${t.to})`;
      for (const agency of ['A', 'B']) {
        const orgId = DEMO_ORGS[agency];
        const st = a.agencies[agency].status;
        const hasCaseRecords = caseRecordIds(chains[orgId] ?? []).length > 0;
        assert.equal(st === 'missing', !hasCaseRecords, `${where}: Agency ${agency} ${st}`);
        assert.match(reply, new RegExp(SAYS[st].source.replace('X', agency)), `${where}: reply contradicts Agency ${agency} ${st}: ${reply}`);
        if (st !== 'missing') assert.doesNotMatch(reply, new RegExp(`waiting for a response from Agency ${agency}`), where);
      }
      // record line agrees with the banner: the edited record's own row says "changed since the time-stamp"
      const verdict = tamperVerdict(bundle.chains, t.id, v);
      if (['AGENCY_RECEIPT', 'AGENCY_OUTCOME'].includes(t.eventType)) {
        const agency = t.orgId === DEMO_ORGS.A ? 'A' : 'B';
        assert.equal(a.agencies[agency].recordState, 'changed-here', where);
        assert.ok(verdict.text.includes(t.from) && verdict.text.includes(t.to), where);
      }
      // a reference edit on an agency record is the exception status, never something else
      if (t.orgId !== DEMO_ORGS.lender && ['amendmentRef', 'itemRef'].includes(t.field)) {
        assert.equal(a.agencies[t.orgId === DEMO_ORGS.A ? 'A' : 'B'].status, 'reference-changed', where);
      }
    }
  }
});

test('the lender’s submission is found by identity: an item-reference edit is never "Correction not submitted"', async () => {
  const { tamperTargets, applyTamper } = await import('../../src/lib/orbit/creditCase.js');
  for (const [scenario] of scenarios) {
    const bundle = demoBundle(scenario);
    for (const t of tamperTargets(bundle.chains).filter((x) => x.eventType === 'CORRECTION_SUBMITTED')) {
      const chains = applyTamper(bundle.chains, t.id);
      const a = assessEvidence({ chains }, await verifyAll({ ...bundle, chains }));
      for (const agency of ['A', 'B']) {
        assert.equal(a.agencies[agency].submitted, true, `${scenario} ${t.id}`);
        assert.ok(a.agencies[agency].outcomeTiming, `${scenario} ${t.id}`);
      }
      const agency = chains[t.orgId][t.blockIndex - 1].agencyId === DEMO_ORGS.A ? 'A' : 'B';
      assert.equal(a.agencies[agency].submissionReferenceChanged, true, `${scenario} ${t.id}`);
    }
  }
});

test('UI: the fifth chip, and the reply comes from the evidence, not the scenario selector', () => {
  const credit = readFileSync('src/app/apps/stea/orbit/CreditCase.js', 'utf8');
  const css = readFileSync('src/app/apps/stea/orbit/orbit.module.css', 'utf8');
  assert.match(credit, /'reference-changed': '\? Found, reference changed'/);
  assert.match(credit, /evidenceReply\(/);
  assert.match(css, /\.chip-reference-changed\s*\{/);
});

// ---- D-SITE-121: one clock per referring agency; the history is the chains ----
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const refer = (agency, n, occurredAt, disputeRef) => ({ eventType: 'DISPUTE_REFERRED', orgId: DEMO_ORGS[agency], eventId: `ev_cf017_${DEMO_ORGS[agency].replace(/-/g, '_')}_${n}`,
  occurredAt, chainVersion: 2, agencyId: DEMO_ORGS[agency], disputeRef, lenderId: DEMO_ORGS.lender });
const bothRefer = (payloads) => ({ ...payloads, [DEMO_ORGS.A]: [refer('A', '00', '2026-10-28', 'R28'), ...payloads[DEMO_ORGS.A]] });

test('both agencies refer: one response clock each, with its own dates, reply and records', async () => {
  const bundle = demoBundle('applied', bothRefer);
  const a = assessEvidence(bundle, await verifyAll(bundle));
  assert.equal(a.responses.length, 2);
  assert.deepEqual(a.responses[0], { referredBy: 'A', disputeRef: 'R28', from: '2026-10-28', to: CASE_AS_OF, elapsed: 15, open: true, withinWindow: false, responseCode: null, integrity: 'anchored', records: { referral: 'covered', reply: null } });
  assert.deepEqual(a.responses[1], { referredBy: 'B', disputeRef: 'R30', from: '2026-10-30', to: '2026-11-05', elapsed: 6, open: false, withinWindow: true, responseCode: 'amended', integrity: 'anchored', records: { referral: 'covered', reply: 'covered' } });
  assert.ok(!('response' in a), 'no single-referral field left to read by mistake');

  const { ResponseClocks } = await import('../../src/app/apps/stea/orbit/CreditCase.js');
  const html = renderToStaticMarkup(createElement(ResponseClocks, { responses: a.responses }));
  assert.match(html, /Our response to Agency A’s referral R28.*No response yet · day 15 of 14 · past the 14 days/);
  assert.match(html, /Our response to Agency B’s referral R30.*Responded on 05 Nov \(entry corrected\) · day 6 of 14/);
});

test('no agency refers: no clock', async () => {
  const bundle = demoBundle('applied', (p) => ({ ...p, [DEMO_ORGS.B]: p[DEMO_ORGS.B].filter((e) => e.eventType !== 'DISPUTE_REFERRED') }));
  assert.deepEqual(assessEvidence(bundle, await verifyAll(bundle)).responses, []);
});

test('case history: every chained record once, in date order, and both ends of the response clock', async () => {
  const { caseHistory } = await import('../../src/lib/orbit/creditCase.js');
  for (const [scenario] of scenarios) {
    const published = {};
    for (const orgId of Object.values(DEMO_ORGS)) published[orgId] = JSON.parse(readFileSync(`public/orbit/demo/credit/${scenario}/chain-${orgId}.json`, 'utf8'));
    const history = caseHistory(published);
    assert.deepEqual(history.map((h) => h.id).sort(), Object.values(published).flat().map((e) => e.eventId).sort(), scenario);
    assert.deepEqual(history.map((h) => h.occurredAt), history.map((h) => h.occurredAt).sort(), scenario);
    assert.deepEqual(caseHistory(creditDemoEvents(scenario).payloads), history, `${scenario}: the same before the chains load`);
    assert.deepEqual([history[0].occurredAt, history[0].source, history[0].ref], ['2026-10-30', 'Agency B', 'R30'], scenario);
    assert.match(history[0].detail, /referred the customer’s dispute to the lender/);
    const reply = history.find((h) => h.eventType === 'LENDER_RESPONDED');
    assert.deepEqual([reply.occurredAt, reply.source, reply.ref], ['2026-11-05', 'Lender', 'R30'], scenario);
    assert.match(reply.detail, /replied to Agency B’s referral: entry corrected/);
    assert.ok(history.every((h) => h.detail && !/undefined|null/.test(h.detail)), scenario);
  }
});

test('case history: an edited record shows its edited content and is marked, and nothing else is', async () => {
  const { caseHistory, tamperTargets, applyTamper } = await import('../../src/lib/orbit/creditCase.js');
  for (const [scenario] of scenarios) {
    const bundle = demoBundle(scenario);
    for (const t of tamperTargets(bundle.chains)) {
      const chains = applyTamper(bundle.chains, t.id);
      const history = caseHistory(chains, await verifyAll({ ...bundle, chains }));
      assert.deepEqual(history.filter((h) => h.changed).map((h) => h.id), [chains[t.orgId][t.blockIndex - 1].eventId], `${scenario} ${t.id}`);
      assert.deepEqual(history.map((h) => h.occurredAt), history.map((h) => h.occurredAt).sort(), `${scenario} ${t.id}: order`);
    }
  }
});

test('page: the history lists the referral and the response; P09 is background, not a chained record', async () => {
  const { default: CreditCase } = await import('../../src/app/apps/stea/orbit/CreditCase.js');
  const html = renderToStaticMarkup(createElement(CreditCase));
  const list = html.slice(html.indexOf('<ol>'), html.indexOf('</ol>'));
  assert.equal(list.split('<li>').length - 1, 8, 'five lender records, one from Agency A, two from Agency B');
  assert.match(html, /<h2>Case history<\/h2><span>8 records<\/span>/);
  assert.match(list, /30 Oct.*Agency B.*R30.*referred/);
  assert.match(list, /05 Nov.*replied to Agency B’s referral/);
  assert.doesNotMatch(list, /P09/);
  assert.match(html.slice(html.indexOf('</ol>')), /Background, not on a chain[^<]*P09/);
});

// D-SITE-132: a past monthly status is corrected by manual amendment, so nothing in the case travels in a batch.
test('the correction goes by manual amendment: no batch in any record, history line, reply or next action', async () => {
  const { caseHistory } = await import('../../src/lib/orbit/creditCase.js');
  for (const [scenario] of scenarios) {
    const { payloads } = creditDemoEvents(scenario);
    for (const e of Object.values(payloads).flat()) {
      assert.ok(!('batchRef' in e), `${scenario} ${e.eventId}`);
      if (['CORRECTION_SUBMITTED', 'AGENCY_RECEIPT', 'AGENCY_OUTCOME'].includes(e.eventType)) assert.equal(e.amendmentRef, 'M42', `${scenario} ${e.eventId}`);
    }
    assert.doesNotMatch(JSON.stringify([caseHistory(payloads), caseReport(scenario), scenarios]), /batch|B42|whole file/i, scenario);
  }
  const sent = caseHistory(creditDemoEvents('receipt').payloads).filter((h) => h.eventType === 'CORRECTION_SUBMITTED');
  assert.deepEqual(sent.map((h) => h.detail), ['A', 'B'].map((a) => `The lender asked Agency ${a} for a manual amendment (correction C17, request M42).`));
});
