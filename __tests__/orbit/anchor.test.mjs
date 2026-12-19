// RFC 3161 anchoring of the evidence head (D-SITE-063), against local test TSAs only.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { anchorImprint, anchorDocId, ANCHOR_TSAS, checkAnchors } from '../../src/lib/orbit/anchors.js';
import { makeQuery, verifyReply, anchorHead } from '../../scripts/orbit/anchor.mjs';
import { appendEvidenceEvent, readEvidenceChain } from '../../src/lib/orbit/evidenceStore.js';
import { memoryFirestore } from './fakes/memoryFirestore.mjs';
import { localTsa } from './fakes/localTsa.mjs';

const ORG = 'evidence-org';
const SECRET = 'a'.repeat(64);
const NOW = () => new Date();
const digicert = localTsa({ org: 'DigiCert Test', policy: '1.3.6.1.4.1.99999.1' });
const sectigo = localTsa({ org: 'Sectigo Test' });
const rogue = localTsa({ org: 'Rogue Test' });
const TSAS = [
  { id: 'digicert', url: 'local:digicert', vendor: 'DigiCert', caFile: digicert.caFile, post: digicert.post },
  { id: 'sectigo', url: 'local:sectigo', vendor: 'Sectigo', caFile: sectigo.caFile, post: sectigo.post },
];
const payload = (n) => ({ eventType: 'EVALUATION_RUN', orgId: ORG, eventId: `ev_${n}aa`, system: 'sys-a', version: 'v1', commit: 'abcdef1', modelSnapshots: [], decisionId: 'D-001', metrics: { n }, occurredAt: '2026-10-26', chainVersion: 2 });
async function chain(n = 2) {
  const db = memoryFirestore();
  for (let i = 1; i <= n; i++) await appendEvidenceEvent(db, { orgId: ORG, payload: payload(i), signingSecret: SECRET, signingKeyId: 'k', serverTimestamp: () => 'ts' });
  return db;
}

test('the configured TSAs are DigiCert and Sectigo', () => {
  assert.deepEqual(ANCHOR_TSAS.map((t) => [t.id, t.url, t.vendor]), [
    ['digicert', 'http://timestamp.digicert.com', 'DigiCert'],
    ['sectigo', 'http://timestamp.sectigo.com', 'Sectigo'],
  ]);
});

test('imprint: sha256 of the canonical head record; any change changes it', () => {
  const h = { orgId: ORG, blockIndex: 3, eventHash: 'f'.repeat(64) };
  assert.match(anchorImprint(h), /^[0-9a-f]{64}$/);
  assert.equal(anchorImprint(h), anchorImprint({ ...h }));
  assert.notEqual(anchorImprint(h), anchorImprint({ ...h, blockIndex: 4 }));
  assert.notEqual(anchorImprint(h), anchorImprint({ ...h, eventHash: 'e'.repeat(64) }));
  assert.equal(anchorDocId(ORG, 3), `${ORG}__00000003`);
});

test('a genuine reply verifies, and its time, serial and policy are read', async () => {
  const imprint = anchorImprint({ orgId: ORG, blockIndex: 1, eventHash: 'a'.repeat(64) });
  const q = makeQuery(imprint);
  const r = verifyReply({ queryDer: q, replyDer: await digicert.post(q), caFile: digicert.caFile, vendor: 'DigiCert', now: NOW() });
  assert.equal(r.ok, true, r.error);
  assert.equal(r.status, 'Granted');
  assert.ok(Math.abs(Date.parse(r.genTime) - Date.now()) < 120_000);
  assert.match(r.serial, /^0x[0-9A-Fa-f]+$/);
  assert.equal(r.policy, '1.3.6.1.4.1.99999.1');
});

test('refused: a reply to another query, the wrong CA, the wrong vendor, a skewed clock', async () => {
  const q1 = makeQuery(anchorImprint({ orgId: ORG, blockIndex: 1, eventHash: 'a'.repeat(64) }));
  const q2 = makeQuery(anchorImprint({ orgId: ORG, blockIndex: 2, eventHash: 'b'.repeat(64) }));
  const reply1 = await digicert.post(q1);
  assert.equal(verifyReply({ queryDer: q2, replyDer: reply1, caFile: digicert.caFile, vendor: 'DigiCert', now: NOW() }).ok, false);
  assert.equal(verifyReply({ queryDer: q1, replyDer: reply1, caFile: sectigo.caFile, vendor: 'DigiCert', now: NOW() }).ok, false);
  const rogueReply = await rogue.post(q1);
  const v = verifyReply({ queryDer: q1, replyDer: rogueReply, caFile: rogue.caFile, vendor: 'DigiCert', now: NOW() });
  assert.equal(v.ok, false);
  assert.match(v.error, /vendor/);
  const skew = verifyReply({ queryDer: q1, replyDer: reply1, caFile: digicert.caFile, vendor: 'DigiCert', now: new Date(Date.now() + 3_600_000) });
  assert.equal(skew.ok, false);
  assert.match(skew.error, /time/);
  assert.equal(verifyReply({ queryDer: q1, replyDer: Buffer.from('not der'), caFile: digicert.caFile, vendor: 'DigiCert', now: NOW() }).ok, false);
});

test('anchorHead: both TSAs verified, then one record; a second run is a no-op', async () => {
  const db = await chain(2);
  const r = await anchorHead(db, { orgId: ORG, tsas: TSAS, now: NOW, serverTimestamp: () => 'ts' });
  assert.equal(r.status, 'anchored');
  assert.equal(r.blockIndex, 2);
  const doc = db.docs.get(`orbit_evidence_anchors/${anchorDocId(ORG, 2)}`);
  assert.deepEqual(Object.keys(doc.tokens).sort(), ['digicert', 'sectigo']);
  assert.equal(doc.imprint, anchorImprint({ orgId: ORG, blockIndex: 2, eventHash: doc.eventHash }));
  assert.ok(Buffer.from(doc.tokens.digicert.replyDer, 'base64').length > 100);
  assert.equal((await anchorHead(db, { orgId: ORG, tsas: TSAS, now: NOW, serverTimestamp: () => 'ts' })).status, 'already-anchored');
});

test('anchorHead: if either TSA fails, nothing is stored', async () => {
  const db = await chain(1);
  const broken = [TSAS[0], { ...TSAS[1], post: async () => { throw new Error('connection refused'); } }];
  await assert.rejects(anchorHead(db, { orgId: ORG, tsas: broken, now: NOW, serverTimestamp: () => 'ts' }), /sectigo: connection refused/);
  const wrongVendor = [TSAS[0], { ...TSAS[1], caFile: rogue.caFile, post: rogue.post }];
  await assert.rejects(anchorHead(db, { orgId: ORG, tsas: wrongVendor, now: NOW, serverTimestamp: () => 'ts' }), /sectigo/);
  assert.equal([...db.docs.keys()].filter((k) => k.startsWith('orbit_evidence_anchors/')).length, 0);
});

test('anchorHead: dry run sends nothing', async () => {
  const db = await chain(1);
  let sent = 0;
  const counting = TSAS.map((t) => ({ ...t, post: async (q) => { sent++; return t.post(q); } }));
  const r = await anchorHead(db, { orgId: ORG, tsas: counting, now: NOW, serverTimestamp: () => 'ts', send: false });
  assert.equal(r.status, 'dry-run');
  assert.match(r.imprint, /^[0-9a-f]{64}$/);
  assert.equal(sent, 0);
});

test('checkAnchors: an anchor must match a stored block exactly', async () => {
  const db = await chain(2);
  await anchorHead(db, { orgId: ORG, tsas: TSAS, now: NOW, serverTimestamp: () => 'ts' });
  const { events } = await readEvidenceChain(db, ORG);
  const anchors = [...db.docs.entries()].filter(([k]) => k.startsWith('orbit_evidence_anchors/')).map(([, v]) => v);
  const ok = checkAnchors(anchors, events);
  assert.equal(ok.ok, true);
  assert.equal(ok.anchors[0].blockIndex, 2);
  assert.deepEqual(ok.anchors[0].tsas.map((t) => t.id).sort(), ['digicert', 'sectigo']);
  const rewritten = events.map((e) => (e.blockIndex === 2 ? { ...e, eventHash: '0'.repeat(64) } : e));
  assert.equal(checkAnchors(anchors, rewritten).ok, false);
  assert.equal(checkAnchors(anchors, events.slice(0, 1)).ok, false);
  assert.equal(checkAnchors([{ ...anchors[0], imprint: '1'.repeat(64) }], events).ok, false);
});

test('firestore.rules: anchors are server-only', () => {
  const rules = readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8');
  assert.match(rules, /match \/orbit_evidence_anchors\/\{\w+\} \{\s*allow read, write: if false;\s*\}/);
});

test('a stored token re-verifies from the imprint alone; a different imprint does not', async () => {
  const { verifyStoredToken } = await import('../../scripts/orbit/anchor.mjs');
  const imprint = anchorImprint({ orgId: ORG, blockIndex: 1, eventHash: 'c'.repeat(64) });
  const replyDer = await digicert.post(makeQuery(imprint));
  assert.equal(verifyStoredToken({ imprint, replyDer, caFile: digicert.caFile, vendor: 'DigiCert' }).ok, true);
  assert.equal(verifyStoredToken({ imprint: '0'.repeat(64), replyDer, caFile: digicert.caFile, vendor: 'DigiCert' }).ok, false);
  assert.equal(verifyStoredToken({ imprint, replyDer, caFile: digicert.caFile, vendor: 'Sectigo' }).ok, false);
});

test('httpPost: sends the DER query with the RFC 3161 content type, refuses a non-2xx reply', async () => {
  const { httpPost } = await import('../../scripts/orbit/anchor.mjs');
  let seen;
  const fake = async (url, init) => { seen = { url, init }; return { ok: true, status: 200, arrayBuffer: async () => new Uint8Array([1, 2]).buffer }; };
  const out = await httpPost('http://tsa.example', fake)(Buffer.from([9]));
  assert.equal(seen.init.headers['Content-Type'], 'application/timestamp-query');
  assert.deepEqual([...out], [1, 2]);
  await assert.rejects(httpPost('http://tsa.example', async () => ({ ok: false, status: 503 }))(Buffer.from([9])), /HTTP 503/);
});

test('a chain failure reports openssl\'s real error and the token\'s certificates, not the config preamble', async () => {
  const q = makeQuery(anchorImprint({ orgId: ORG, blockIndex: 9, eventHash: 'd'.repeat(64) }));
  const v = verifyReply({ queryDer: q, replyDer: await digicert.post(q), caFile: sectigo.caFile, vendor: 'DigiCert', now: NOW() });
  assert.equal(v.ok, false);
  assert.doesNotMatch(v.error, /Using configuration from/);
  assert.match(v.error, /verif|certificate|issuer/i);
  assert.match(v.error, /certificates in the token: .*subject=.*DigiCert Test/);
});

// ---- ESS fallback (D-SITE-069) ----
test('rootsWithoutShadowed: drops only self-signed roots that share a name with a cert the token carries', async () => {
  const { rootsWithoutShadowed } = await import('../../scripts/orbit/anchor.mjs');
  const a = readFileSync(digicert.caFile, 'utf8'); // self-signed "DigiCert Test Root"
  const b = readFileSync(sectigo.caFile, 'utf8'); // self-signed "Sectigo Test Root"
  const out = rootsWithoutShadowed(a + b, [a]);
  assert.ok(!out.includes(a.trim()), 'the shadowed self-signed root is dropped');
  assert.ok(out.includes(b.trim()), 'unrelated roots are kept');
  assert.equal(rootsWithoutShadowed(a + b, []), (a + b).trim() + '\n');
});

test('verification still passes for a normal token (no fallback needed)', async () => {
  const q = makeQuery(anchorImprint({ orgId: ORG, blockIndex: 11, eventHash: 'e'.repeat(64) }));
  const v = verifyReply({ queryDer: q, replyDer: await sectigo.post(q), caFile: sectigo.caFile, vendor: 'Sectigo', now: NOW() });
  assert.equal(v.ok, true, v.error);
  assert.equal(v.chain, 'machine roots');
});

// A real Sectigo reply to a random throwaway digest (2026-10-27), and the two public roots:
// USERTrust RSA (which the token's cross-signed R46 chains to) and Sectigo's self-signed R46
// (which macOS also trusts). With both, plain openssl fails "ess cert id not found", exactly as on
// David's Mac (D-SITE-069); the fallback must verify it through the token's own chain.
test('real Sectigo token: verifies with macOS-like roots via the fallback, and plainly without the shadowing root', async () => {
  const dir = new URL('./fixtures/sectigo/', import.meta.url).pathname;
  const { mkdtempSync, writeFileSync: write } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join: pjoin } = await import('node:path');
  const queryDer = readFileSync(dir + 'query.tsq');
  const replyDer = readFileSync(dir + 'reply.tsr');
  const now = new Date('2026-10-27T20:25:00Z');
  const usertrust = readFileSync(dir + 'usertrust-rsa-root.pem', 'utf8');
  const r46 = readFileSync(dir + 'sectigo-ts-root-r46-selfsigned.pem', 'utf8');
  const tmp = mkdtempSync(pjoin(tmpdir(), 'orbit-sectigo-'));
  write(pjoin(tmp, 'mac-like.pem'), usertrust + r46);
  write(pjoin(tmp, 'usertrust.pem'), usertrust);
  const macLike = verifyReply({ queryDer, replyDer, caFile: pjoin(tmp, 'mac-like.pem'), vendor: 'Sectigo', now });
  assert.equal(macLike.ok, true, macLike.error);
  assert.match(macLike.chain, /token-named chain/);
  const plain = verifyReply({ queryDer, replyDer, caFile: pjoin(tmp, 'usertrust.pem'), vendor: 'Sectigo', now });
  assert.equal(plain.ok, true, plain.error);
  assert.equal(plain.chain, 'machine roots');
  // Only R46 self-signed, no USERTrust: setting R46 aside leaves no trusted root, so it must fail.
  write(pjoin(tmp, 'r46-only.pem'), r46);
  assert.equal(verifyReply({ queryDer, replyDer, caFile: pjoin(tmp, 'r46-only.pem'), vendor: 'Sectigo', now }).ok, false);
});

// ---- D-SITE-107: algorithm metadata on new anchors ----
test('tokenSigAlg reads the signer algorithm from the token (real Sectigo fixture and local TSA)', async () => {
  const { tokenSigAlg } = await import('../../scripts/orbit/anchor.mjs');
  const sectigoReply = readFileSync(new URL('./fixtures/sectigo/reply.tsr', import.meta.url));
  assert.equal(tokenSigAlg(sectigoReply), 'rsaEncryption with sha384');
  const q = makeQuery(anchorImprint({ orgId: ORG, blockIndex: 1, eventHash: 'a'.repeat(64) }));
  assert.equal(tokenSigAlg(await digicert.post(q)), 'rsaEncryption with sha256');
});

test('new anchor records carry hashAlg and each token its tsaSigAlg; older records without them still check', async () => {
  const db = await chain(1);
  await anchorHead(db, { orgId: ORG, tsas: TSAS, now: NOW, serverTimestamp: () => 'ts' });
  const doc = db.docs.get(`orbit_evidence_anchors/${anchorDocId(ORG, 1)}`);
  assert.equal(doc.hashAlg, 'sha256');
  for (const t of ['digicert', 'sectigo']) assert.equal(doc.tokens[t].tsaSigAlg, 'rsaEncryption with sha256');
  const { events } = await readEvidenceChain(db, ORG);
  const { hashAlg, ...legacy } = doc;
  const legacyTokens = Object.fromEntries(Object.entries(doc.tokens).map(([k, { tsaSigAlg, ...rest }]) => [k, rest]));
  assert.equal(checkAnchors([{ ...legacy, tokens: legacyTokens }], events).ok, true);
});
