// Integrity claims stay scoped until chain v2 is live and verified (D-SITE-049, D-SITE-052).
// Lift a phrase only with a D-SITE entry that cites the verification ("for the evidence ledger,
// verified <date>"). D-SITE-102 extends the guard to every Orbit route and component.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = new URL('../../', import.meta.url);
const ROOT_PATH = fileURLToPath(ROOT);
const read = (p) => readFileSync(new URL(p, ROOT), 'utf8');

function sourcesUnder(dir) {
  const out = [];
  for (const name of readdirSync(join(ROOT_PATH, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(join(ROOT_PATH, rel)).isDirectory()) out.push(...sourcesUnder(rel));
    else if (/\.(js|jsx|mjs)$/.test(name)) out.push(rel);
  }
  return out;
}

const ORBIT_ROUTE_DIRS = [
  'src/app/apps/stea/orbit',
  'src/app/apps/stea/orbit-charity',
  'src/app/apps/stea/orbit-grapheneos',
];
const PAGES = ORBIT_ROUTE_DIRS.flatMap(sourcesUnder).sort();
const README = 'src/lib/orbit/README.md';
const LISTINGS = ['src/data/portfolio.js', 'src/app/capabilities/page.js']; // describe Orbit elsewhere on the site (D-SITE-125)

test('the guard covers every Orbit route named in D-SITE-102', () => {
  for (const p of [
    'src/app/apps/stea/orbit/page.js',
    'src/app/apps/stea/orbit/poc/page.js',
    'src/app/apps/stea/orbit/evidence/page.js',
    'src/app/apps/stea/orbit/AI-Act-Technical-DocumentationBundle/page.js',
    'src/app/apps/stea/orbit/CreditCase.js',
    'src/app/apps/stea/orbit-charity/page.js',
    'src/app/apps/stea/orbit-charity/poc/page.js',
    'src/app/apps/stea/orbit-grapheneos/page.js',
    'src/app/apps/stea/orbit-grapheneos/poc/page.js',
  ]) assert.ok(PAGES.includes(p), `${p} is not guarded`);
});

const BANNED = [
  /tamper[- ]evident/i,
  /cryptographically[- ]verifiable/i,
  /immutable/i,
  /cannot be tampered/i,
  /hash chain intact - \{/i, // a "chain intact" tick computed from nothing
  /each event's hash includes the previous/i, // false under chain v1 (F1)
  /Logging SDK/, // no SDK exists in this repository
  // D-SITE-102
  /never stores PII/i, // the sandbox stores supplied profile data in snapshots
  /Primary GTM/,
  /40[–-]60%/, // unsupported cost figure
  /Annex (VIII|XI)[^.]{0,80}technical documentation/i, // VIII is registration; XI is GPAI documentation
  /Phase 1 \(2025/, // dated roadmap
  /all required elements/i, // the draft is not checked against the Annex
  /complete Annex IV/i,
  /Annex IV compliance/i, // Orbit drafts documentation; it does not deliver compliance
  /orbit\.log_\w+\(/, // no Orbit logging API exists (D-SITE-055)
  // D-SITE-120: nothing proves an organisation made a record until org-held signatures exist (WS3)
  /who declared what/i,
  /proves provenance/i, // D-SITE-123
  // D-SITE-125
  /what an organisation declared/i,
  /audit-trail infrastructure/i,
  /append-only, verifiable/i,
  /when it was recorded/i, // D-SITE-129: the recording time is not in the hash
];

for (const page of [...PAGES, README, ...LISTINGS]) {
  test(`${page}: no unverified integrity or commercial claim`, () => {
    const src = read(page);
    for (const re of BANNED) assert.doesNotMatch(src, re, `${page} matches ${re}`);
  });
}

const AI_ACT = 'src/app/apps/stea/orbit/AI-Act-Technical-DocumentationBundle/page.js';

test('AI Act bundle: no hard-coded tamper count or "all records intact" message', () => {
  const src = read(AI_ACT);
  assert.doesNotMatch(src, /tamperSignals/);
  assert.doesNotMatch(src, /All tamper-evident records are intact/);
});

test('AI Act bundle: no SDK that does not exist (D-SITE-055)', () => {
  const src = read(AI_ACT);
  assert.doesNotMatch(src, /Logging SDK|@orbit\/sdk|orbit-sdk|com\.orbit\.sdk|LoggingSDK/);
});

test('AI Act bundle: the chain specification is labelled as design until v2 is verified on stored events', () => {
  const src = read(AI_ACT);
  assert.match(src, /Hash Chain Specification \(chain v2\)/);
  assert.match(src, /Design — in development/);
});

test('AI Act bundle: generates an Annex IV draft only, and stays behind the sign-in gate (D-SITE-102)', () => {
  const src = read(AI_ACT);
  for (const m of src.matchAll(/annex:\s*'([^']*)'/g)) {
    assert.doesNotMatch(m[1], /Annex (VIII|XI)/, `bundle output tagged ${m[1]}`);
  }
  assert.doesNotMatch(src, /annex(VIII|XI|8|11)\s*:/i);
  const layout = read('src/app/apps/stea/orbit/AI-Act-Technical-DocumentationBundle/layout.js');
  assert.match(layout, /enforceGate\('\/apps\/stea\/orbit\/AI-Act-Technical-DocumentationBundle'\)/);
});

// The "external" verifier checks Orbit's own HMAC with Orbit's own secret (D-SITE-102).
const SIMULATED = "Simulated: checks Orbit's own signature, not an external party";

test('simulated verifier: one label, used by the route and the PoC, never presented as external', async () => {
  const { SIMULATED_VERIFIER_LABEL } = await import('../../src/lib/orbit/claims.js');
  assert.equal(SIMULATED_VERIFIER_LABEL, SIMULATED);
  const routeSrc = read('src/app/api/orbit/verify/external/route.js');
  assert.match(routeSrc, /SIMULATED_VERIFIER_LABEL/);
  assert.doesNotMatch(routeSrc, /'Simulated verifier · Orbit v1'/);
  const poc = read('src/app/apps/stea/orbit/poc/page.js');
  assert.match(poc, /SIMULATED_VERIFIER_LABEL/);
  assert.doesNotMatch(poc, /Simulate External Verification/);
  assert.doesNotMatch(poc, /Requesting external verification|External verification complete/);
  assert.doesNotMatch(poc, /'✓ VERIFIED'/);
});

test('charity PoC: every integrity element says simulated, and no tick for anything not computed', () => {
  const src = read('src/app/apps/stea/orbit-charity/poc/page.js');
  assert.doesNotMatch(src, /[✓✔]/);
  assert.match(src, /simulated · prev: \{shortHash/);
  assert.match(src, /'INTACT \(simulated\)'/);
  assert.match(src, /Alerts \(predefined examples\)/);
});

test('PII statements say what is stored and where', () => {
  for (const p of [...PAGES, README]) {
    for (const line of read(p).split('\n')) {
      if (!/\bPII\b/.test(line)) continue;
      assert.doesNotMatch(line, /\b(never|no|without)\b[^.]{0,30}\bPII\b/i, `${p}: ${line.trim()}`);
    }
  }
  assert.match(read(README), /orbit_snapshots`[^\n]*fictional profile data/);
});

// D-SITE-104: the blanket "never claims independent verification" rule is replaced by a scoped one.
// An affirmative claim that records can be checked without Orbit comes only from ANCHORED_CLAIM in
// src/lib/orbit/claims.js, rendered only when verifyPublicChain reports the anchor matches.
// Negations ("verified by Orbit, not independently") stay allowed.
const AFFIRMATIVE_INDEPENDENCE = [
  /(?<!not (yet )?)\bindependent(ly)?\s+(verif\w*|check\w*|integrity|audit\w*|time-?stamp\w*|anchor\w*|proof)/i,
  /(?<!not (yet )?)\b(verifiable|verified|verify|checkable|checked|check)\s+independently/i,
];
// The owner-only ledger (D-SITE-063) states its own verified anchoring and is out of scope here.
const LEDGER = 'src/app/apps/stea/orbit/evidence/EvidenceTimeline.js';

for (const page of [...PAGES, ...LISTINGS]) {
  test(`${page}: no affirmative independence claim outside ANCHORED_CLAIM`, () => {
    const src = read(page);
    for (const re of AFFIRMATIVE_INDEPENDENCE) assert.doesNotMatch(src, re, `${page} matches ${re}`);
    if (page !== LEDGER) assert.doesNotMatch(src, /time-stamped by/i, `${page}: anchoring wording must come from ANCHORED_CLAIM`);
  });
}

test('the scoped rule still catches raw claims, and allows negations', () => {
  const hit = (s) => AFFIRMATIVE_INDEPENDENCE.some((re) => re.test(s));
  assert.ok(hit('Every event is independently verifiable and can be verified independently'));
  assert.ok(hit('independent verification by two authorities'));
  assert.ok(!hit('The legacy check is verified by Orbit, not independently.'));
  assert.ok(!hit('Integrity layer (verified by Orbit, not yet independently)'));
});

test('ANCHORED_CLAIM renders the scoped wording, and anchoredClaimFor renders it only on a matching anchor', async () => {
  const { ANCHORED_CLAIM, anchoredClaimFor } = await import('../../src/lib/orbit/claims.js');
  const text = ANCHORED_CLAIM('demo-agency-b', 3, '2026-12-19T14:02:31Z', ['DigiCert', 'Sectigo']);
  assert.equal(text, 'Records up to block 3 of chain demo-agency-b were time-stamped by DigiCert and Sectigo at 14:02 UTC on 19 December 2026. You can check them yourself with openssl ts -verify.');
  const anchor = { orgId: 'demo-agency-b', blockIndex: 3, tsas: { digicert: { vendor: 'DigiCert', genTime: '2026-12-19T14:02:30Z' }, sectigo: { vendor: 'Sectigo', genTime: '2026-12-19T14:02:31Z' } } };
  assert.equal(anchoredClaimFor({ anchor: { matches: true } }, anchor), text, 'uses the later of the two times');
  assert.equal(anchoredClaimFor({ anchor: { matches: false } }, anchor), null);
  assert.equal(anchoredClaimFor(null, anchor), null);
  assert.equal(anchoredClaimFor({ anchor: { matches: true } }, null), null);
});
