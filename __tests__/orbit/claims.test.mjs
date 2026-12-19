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

test('the guard covers every Orbit route named in D-SITE-102', () => {
  for (const p of [
    'src/app/apps/stea/orbit/page.js',
    'src/app/apps/stea/orbit/overview/page.js',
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
];

for (const page of [...PAGES, README]) {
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

// Until an external anchor exists (D-SITE-048 follow-up), integrity is verified by Orbit only.
// WS2 (D-SITE-104) replaces this with a rule scoped to ANCHORED_CLAIM.
for (const page of PAGES) {
  test(`${page}: never claims independent verification`, () => {
    const src = read(page);
    assert.doesNotMatch(src, /independent(ly)?\s+(verif\w*|integrity|audit\w*)/i);
    assert.doesNotMatch(src, /(verifiable|verified|verify)\s+independently/i);
  });
}
