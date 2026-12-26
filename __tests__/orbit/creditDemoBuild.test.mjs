// The credit demo bundle builder (D-SITE-104), end to end against two local TSAs. No network.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, readdirSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildCreditDemo } from '../../scripts/orbit/creditDemo.mjs';
import { readZipEntries } from '../../scripts/orbit/zipStore.mjs';
import { scenarios } from '../../src/lib/orbit/creditCase.js';
import { anchorImprint } from '../../src/lib/orbit/anchors.js';
import { localTsa } from './fakes/localTsa.mjs';

const digicert = localTsa({ org: 'DigiCert Test', policy: '1.3.6.1.4.1.99999.1' });
const sectigo = localTsa({ org: 'Sectigo Test' });
let posts = 0;
const counted = (t) => async (q) => { posts += 1; return t.post(q); };
const TSAS = [
  { id: 'digicert', url: 'local:digicert', vendor: 'DigiCert', post: counted(digicert) },
  { id: 'sectigo', url: 'local:sectigo', vendor: 'Sectigo', post: counted(sectigo) },
];
const ROOTS = readFileSync(digicert.caFile, 'utf8') + readFileSync(sectigo.caFile, 'utf8');
const SECRETS = [];

const out = mkdtempSync(join(tmpdir(), 'orbit-credit-demo-'));
const built = await buildCreditDemo({ outRoot: out, tsas: TSAS, rootsPem: ROOTS, now: () => new Date(), log: () => {}, onSecret: (s) => SECRETS.push(s) });
const SCENARIOS = scenarios.map(([k]) => k);
const sh = (dir) => spawnSync('sh', ['verify.sh'], { cwd: dir, encoding: 'utf8' });

test('one bundle per scenario plus the CA folder; every organisation has a chain', () => {
  assert.deepEqual(readdirSync(out).sort(), [...SCENARIOS, 'ca'].sort());
  assert.deepEqual(readdirSync(join(out, 'ca')).sort(), ['digicert.pem', 'sectigo.pem']);
  for (const s of SCENARIOS) {
    const files = readdirSync(join(out, s));
    for (const f of ['manifest.json', 'verify.sh', 'verify-chain.mjs', 'README.txt', `proof-pack-${s}.zip`]) assert.ok(files.includes(f), `${s}/${f}`);
    const orgs = ['demo-lender', 'demo-agency-a', 'demo-agency-b'];
    for (const o of orgs) for (const f of [`chain-${o}.json`, `anchor-${o}.json`, `${o}.tsq`, `${o}-digicert.tsr`, `${o}-sectigo.tsr`]) assert.ok(files.includes(f), `${s}/${f}`);
  }
});

test('two TSA requests per chain head, and nothing else', () => {
  const heads = SCENARIOS.reduce((n, s) => n + JSON.parse(readFileSync(join(out, s, 'manifest.json'), 'utf8')).heads.length, 0);
  assert.equal(heads, 15);
  assert.equal(posts, heads * 2);
  assert.equal(built.requests, posts);
});

test('files: chains without recordedAt; anchors carry imprint and both tokens; manifest names heads and tools', () => {
  const dir = join(out, 'conflict');
  const m = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
  assert.equal(m.scenario, 'conflict');
  assert.equal(m.caseRef, 'CF-017');
  assert.match(m.tools.node, /^v\d+/);
  assert.match(m.tools.openssl, /OpenSSL/);
  assert.equal(m.hashAlg, 'sha256');
  assert.ok(m.builtAt);
  for (const h of m.heads) {
    const events = JSON.parse(readFileSync(join(dir, `chain-${h.orgId}.json`), 'utf8'));
    assert.ok(events.every((e) => !('recordedAt' in e)));
    assert.equal(events.at(-1).eventHash, h.eventHash);
    const a = JSON.parse(readFileSync(join(dir, `anchor-${h.orgId}.json`), 'utf8'));
    assert.equal(a.imprint, anchorImprint(h));
    assert.equal(a.imprint, h.imprint);
    assert.equal(a.hashAlg, 'sha256');
    for (const t of ['digicert', 'sectigo']) {
      assert.ok(a.tsas[t].genTime && a.tsas[t].serial && a.tsas[t].policyOid);
      assert.equal(a.tsas[t].tsaSigAlg, 'rsaEncryption with sha256');
      assert.ok(Buffer.from(a.tsas[t].tokenDer, 'base64').length > 100);
    }
  }
});

test('the per-run HMAC secret is never written', () => {
  assert.ok(SECRETS.length >= 15);
  const all = SCENARIOS.flatMap((s) => readdirSync(join(out, s)).map((f) => readFileSync(join(out, s, f)).toString('latin1'))).join('\n');
  for (const secret of SECRETS) assert.ok(!all.includes(secret));
});

test('verify.sh passes on every bundle, from the public folder layout', () => {
  for (const s of SCENARIOS) {
    const r = sh(join(out, s));
    assert.equal(r.status, 0, `${s}: ${r.stdout}${r.stderr}`);
    assert.match(r.stdout, /ALL CHECKS PASSED/);
    assert.match(r.stdout, /chain: OK/);
  }
});

test('verify.sh passes from the unzipped proof pack alone, and fails on any edit', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'orbit-pack-'));
  const entries = readZipEntries(readFileSync(join(out, 'applied', 'proof-pack-applied.zip')));
  const names = entries.map((e) => e.name);
  assert.ok(names.includes('proof-pack-applied/verify.sh'));
  assert.ok(names.includes('proof-pack-applied/ca/digicert.pem'));
  for (const e of entries) {
    const p = join(tmp, e.name);
    execFileSync('mkdir', ['-p', join(p, '..')]);
    writeFileSync(p, e.data);
  }
  const dir = join(tmp, 'proof-pack-applied');
  assert.equal(sh(dir).status, 0, sh(dir).stdout);

  const chainFile = join(dir, 'chain-demo-agency-b.json');
  const original = readFileSync(chainFile, 'utf8');
  writeFileSync(chainFile, original.replace('"outcome": "applied"', '"outcome": "rejected"'));
  const tampered = sh(dir);
  assert.notEqual(tampered.status, 0);
  assert.match(tampered.stdout, /FAIL/);
  writeFileSync(chainFile, original);

  const manifestFile = join(dir, 'manifest.json');
  const m = readFileSync(manifestFile, 'utf8');
  const head = JSON.parse(m).heads[0];
  writeFileSync(manifestFile, m.replaceAll(head.imprint, '0'.repeat(64)));
  assert.notEqual(sh(dir).status, 0, 'an imprint that no token covers fails');
});

test('idempotent: refuses to overwrite without --rebuild, and makes no request when refusing', async () => {
  const before = posts;
  await assert.rejects(buildCreditDemo({ outRoot: out, tsas: TSAS, rootsPem: ROOTS, now: () => new Date(), log: () => {} }), /--rebuild/);
  assert.equal(posts, before);
});

test('nothing is written if a TSA fails', async () => {
  const fresh = mkdtempSync(join(tmpdir(), 'orbit-credit-fail-'));
  const broken = [TSAS[0], { ...TSAS[1], post: async () => { throw new Error('connection refused'); } }];
  await assert.rejects(buildCreditDemo({ outRoot: fresh, tsas: broken, rootsPem: ROOTS, now: () => new Date(), log: () => {} }), /connection refused/);
  assert.deepEqual(readdirSync(fresh).filter((f) => !f.startsWith('.staging')), []);
});

test('the copy in the repo matches what the builder writes (no stale proof pack docs)', () => {
  const readme = readFileSync(join(out, 'receipt', 'README.txt'), 'utf8');
  assert.match(readme, /Fictional data only/);
  assert.match(readme, /openssl ts -verify/);
  assert.match(readme, /does not show that a declaration is true/i);
  assert.ok(existsSync(join(out, 'receipt', 'verify-chain.mjs')));
  cpSync(join(out, 'receipt'), mkdtempSync(join(tmpdir(), 'orbit-copy-')), { recursive: true });
});

// ---- The browser's view of a built bundle (D-SITE-104) ----
test('loadCreditBundle reads only the static bundle files, then verifies and assesses them', async () => {
  const { loadCreditBundle, bundleBase } = await import('../../src/lib/orbit/creditBundle.js');
  const { verifyPublicChain } = await import('../../src/lib/orbit/verifyPublic.js');
  const { assessEvidence } = await import('../../src/lib/orbit/creditCase.js');
  const seen = [];
  const fakeFetch = async (url) => {
    seen.push(url);
    const rel = url.replace(/^\/orbit\/demo\/credit\//, '');
    return { ok: true, json: async () => JSON.parse(readFileSync(join(out, rel), 'utf8')) };
  };
  const bundle = await loadCreditBundle('rejected', fakeFetch);
  assert.ok(seen.every((u) => u.startsWith('/orbit/demo/credit/rejected/')), seen.join(' '));
  assert.equal(bundleBase('rejected'), '/orbit/demo/credit/rejected/');
  const verifications = {};
  for (const [orgId, events] of Object.entries(bundle.chains)) verifications[orgId] = await verifyPublicChain(events, bundle.anchors[orgId]);
  const a = assessEvidence(bundle, verifications);
  assert.equal(a.agencies.B.status, 'rejected');
  assert.equal(a.agencies.B.integrity, 'anchored');
  await assert.rejects(loadCreditBundle('nope', fakeFetch), /Unknown/);
  await assert.rejects(loadCreditBundle('rejected', async () => ({ ok: false, status: 404 })), /not published/);
});

test('a missing output folder is created before any request, so no time-stamp is wasted', async () => {
  const parent = mkdtempSync(join(tmpdir(), 'orbit-credit-fresh-'));
  const outRoot = join(parent, 'public', 'orbit', 'demo', 'credit');
  let requests = 0;
  const tsas = TSAS.map((t) => ({ ...t, post: async (q) => { requests += 1; assert.ok(existsSync(outRoot), 'folder exists before the first request'); return t.post(q); } }));
  const r = await buildCreditDemo({ outRoot, tsas, rootsPem: ROOTS, now: () => new Date(), log: () => {}, only: ['applied'] });
  assert.equal(r.requests, requests);
  assert.ok(existsSync(join(outRoot, 'applied', 'manifest.json')));
});

// ---- verify.sh output: verdict first; token lines say what they prove (David, 19 Dec) ----
test('verify.sh prints the overall verdict first, and token lines say "token valid for the recorded hash"', () => {
  const ok = sh(join(out, 'applied'));
  const lines = ok.stdout.trim().split('\n');
  assert.equal(lines[0], 'RESULT: ALL CHECKS PASSED');
  assert.ok(lines.some((l) => /digicert: token valid for the recorded hash$/.test(l)), ok.stdout);
  assert.ok(!lines.some((l) => /time-stamp verified/.test(l)));

  const tmp = mkdtempSync(join(tmpdir(), 'orbit-verdict-'));
  cpSync(join(out, 'applied'), join(tmp, 'applied'), { recursive: true });
  cpSync(join(out, 'ca'), join(tmp, 'ca'), { recursive: true });
  const chainFile = join(tmp, 'applied', 'chain-demo-agency-b.json');
  writeFileSync(chainFile, readFileSync(chainFile, 'utf8').replace('"outcome": "applied"', '"outcome": "rejected"'));
  const bad = sh(join(tmp, 'applied'));
  assert.equal(bad.status, 1);
  assert.equal(bad.stdout.trim().split('\n')[0], 'RESULT: CHECKS FAILED');
});

test('repack rewrites the scripts, manifest file hashes and zip with no request, and keeps every chain and token byte', async () => {
  const { repackCreditDemo } = await import('../../scripts/orbit/creditDemo.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'orbit-repack-'));
  cpSync(out, dir, { recursive: true });
  const evidence = (s) => readdirSync(join(dir, s)).filter((f) => /^(chain-|anchor-).*\.json$|\.tsr$|\.tsq$/.test(f)).sort()
    .map((f) => [f, readFileSync(join(dir, s, f)).toString('base64')]);
  const before = Object.fromEntries(SCENARIOS.map((s) => [s, evidence(s)]));
  writeFileSync(join(dir, 'applied', 'verify.sh'), '#!/bin/sh\necho old\n');
  const postsBefore = posts;
  const r = repackCreditDemo({ outRoot: dir, log: () => {} });
  assert.deepEqual(r.scenarios.sort(), [...SCENARIOS].sort());
  assert.equal(posts, postsBefore);
  for (const s of SCENARIOS) {
    assert.deepEqual(evidence(s), before[s], `${s}: evidence bytes unchanged`);
    const m = JSON.parse(readFileSync(join(dir, s, 'manifest.json'), 'utf8'));
    const { createHash } = await import('node:crypto');
    for (const [name, hash] of Object.entries(m.files)) {
      assert.equal(createHash('sha256').update(readFileSync(join(dir, s, name))).digest('hex'), hash, `${s}/${name}`);
    }
    const zipped = readZipEntries(readFileSync(join(dir, s, `proof-pack-${s}.zip`)));
    assert.equal(zipped.find((e) => e.name.endsWith('/verify.sh')).data.toString(), readFileSync(join(dir, s, 'verify.sh'), 'utf8'));
    assert.equal(sh(join(dir, s)).status, 0);
  }
});

// ---- verify.sh never reports a pass unless the record check ran and passed (David, 19 Dec) ----
// Runs the real script with a PATH that holds only the tools it needs, so Node is genuinely absent
// or genuinely old. OPENSSL is passed as an absolute path.
const which = (bin) => execFileSync('sh', ['-c', `command -v ${bin}`], { encoding: 'utf8' }).trim();
function pathWith(nodeBin) {
  const bin = mkdtempSync(join(tmpdir(), 'orbit-path-'));
  for (const tool of ['grep', 'sed', 'cut', 'tr', 'tail', 'dirname', 'cat']) execFileSync('ln', ['-s', which(tool), join(bin, tool)]);
  if (nodeBin) execFileSync('ln', ['-s', nodeBin, join(bin, 'node')]);
  return bin;
}
const OPENSSL_BIN = which('openssl');
const run = (dir, path) => spawnSync(which('sh'), ['verify.sh'], { cwd: dir, encoding: 'utf8', env: { PATH: path, OPENSSL: OPENSSL_BIN } });
const firstLine = (r) => r.stdout.trim().split('\n')[0];
function tamperedCopy() {
  const tmp = mkdtempSync(join(tmpdir(), 'orbit-tamper-'));
  cpSync(join(out, 'applied'), join(tmp, 'applied'), { recursive: true });
  cpSync(join(out, 'ca'), join(tmp, 'ca'), { recursive: true });
  const f = join(tmp, 'applied', 'chain-demo-agency-b.json');
  writeFileSync(f, readFileSync(f, 'utf8').replace('"outcome": "applied"', '"outcome": "rejected"'));
  return join(tmp, 'applied');
}

test('clean bundle with a supported Node: PASSED, exit 0', () => {
  const r = run(join(out, 'applied'), pathWith(process.execPath));
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(firstLine(r), 'RESULT: ALL CHECKS PASSED');
});

test('no Node: INCOMPLETE, exit 2, never ALL CHECKS PASSED, even for a tampered record', () => {
  for (const dir of [join(out, 'applied'), tamperedCopy()]) {
    const r = run(dir, pathWith(null));
    assert.equal(r.status, 2, r.stdout + r.stderr);
    assert.equal(firstLine(r), 'RESULT: INCOMPLETE: time-stamps verified, records NOT checked (Node not found)');
    assert.doesNotMatch(r.stdout, /ALL CHECKS PASSED/);
    assert.match(r.stdout, /Node 18 or later/);
  }
});

const NODE18 = (() => {
  try {
    const v = readdirSync(join(process.env.HOME, '.nvm/versions/node')).find((d) => d.startsWith('v18.'));
    return v ? join(process.env.HOME, '.nvm/versions/node', v, 'bin/node') : null;
  } catch { return null; }
})();
test('Node 18, the floor: the records are checked; a clean pack passes and an edited one fails (D-SITE-122)', { skip: NODE18 ? false : 'no Node 18 installed' }, () => {
  const clean = run(join(out, 'applied'), pathWith(NODE18));
  assert.equal(clean.status, 0, clean.stdout + clean.stderr);
  assert.equal(firstLine(clean), 'RESULT: ALL CHECKS PASSED');
  assert.match(clean.stdout, /chain: OK/);
  const edited = run(tamperedCopy(), pathWith(NODE18));
  assert.equal(edited.status, 1, edited.stdout + edited.stderr);
  assert.match(edited.stdout, /chain: FAILED/);
});

test('tampered record with a supported Node: CHECKS FAILED, exit 1', () => {
  const r = run(tamperedCopy(), pathWith(process.execPath));
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.equal(firstLine(r), 'RESULT: CHECKS FAILED');
});

test('README states the requirements first and points to the in-browser record check', () => {
  const readme = readFileSync(join(out, 'applied', 'README.txt'), 'utf8');
  const head = readme.split('\n').slice(0, 12).join('\n');
  assert.match(head, /REQUIREMENTS/);
  assert.match(head, /OpenSSL 3[^\n]*time-stamps/);
  assert.match(head, /Node 18 or later[^\n]*record/);
  assert.match(head, /INCOMPLETE/);
  assert.match(readme, /https:\/\/www\.arcturusdc\.com\/apps\/stea\/orbit/);
  assert.doesNotMatch(readme, /Node 2\d/);
});

test('every proof pack is self-contained: ca/ inside, no ../ or absolute entry names, passes alone', () => {
  for (const s of SCENARIOS) {
    const entries = readZipEntries(readFileSync(join(out, s, `proof-pack-${s}.zip`)));
    for (const e of entries) {
      assert.ok(e.name.startsWith(`proof-pack-${s}/`), e.name);
      assert.ok(!e.name.split('/').includes('..') && !e.name.startsWith('/'), e.name);
    }
    for (const f of ['ca/digicert.pem', 'ca/sectigo.pem', 'verify.sh', 'verify-chain.mjs', 'README.txt', 'manifest.json']) {
      assert.ok(entries.some((e) => e.name === `proof-pack-${s}/${f}`), `${s}: ${f}`);
    }
    const tmp = mkdtempSync(join(tmpdir(), 'orbit-alone-'));
    for (const e of entries) {
      execFileSync('mkdir', ['-p', join(tmp, e.name, '..')]);
      writeFileSync(join(tmp, e.name), e.data);
    }
    const r = run(join(tmp, `proof-pack-${s}`), pathWith(process.execPath));
    assert.equal(r.status, 0, `${s}: ${r.stdout}`);
  }
});

test('Node below the floor: INCOMPLETE, exit 2, with the exact version found, and verify-chain.mjs never started', () => {
  for (const [version, want] of [['16.20.2', 2], ['17.9.1', 2], ['18.0.0', 1]]) {
    const bin = pathWith(null);
    // Reports `version` to the gate; anything else it is asked to run exits 9.
    writeFileSync(join(bin, 'node'), `#!/bin/sh\nif [ "$1" = "-e" ]; then printf ${version}; exit 0; fi\nexit 9\n`, { mode: 0o755 });
    const r = run(join(out, 'applied'), bin);
    assert.equal(r.status, want, `${version}: ${r.stdout}${r.stderr}`);
    if (want === 2) {
      assert.equal(firstLine(r), `RESULT: INCOMPLETE: time-stamps verified, records NOT checked (found Node v${version}, need 18+)`);
      assert.match(r.stdout, new RegExp(`Node ${version} found; Node 18 or later`));
    } else assert.equal(firstLine(r), 'RESULT: CHECKS FAILED', 'at the floor, a checker that cannot run is a failure, never a pass');
  }
});

test('one floor everywhere: the published packs and the page name the builder’s MIN_NODE', async () => {
  const { MIN_NODE } = await import('../../scripts/orbit/creditDemo.mjs');
  assert.equal(MIN_NODE, 18);
  assert.match(readFileSync('src/app/apps/stea/orbit/CheckYourself.js', 'utf8'), new RegExp(`Node ${MIN_NODE} or later`));
  for (const s of SCENARIOS) {
    const files = Object.fromEntries(['verify.sh', 'verify-chain.mjs', 'README.txt'].map((f) => [f, readFileSync(join('public/orbit/demo/credit', s, f), 'utf8')]));
    for (const [f, text] of Object.entries(files)) {
      assert.deepEqual([...new Set([...text.matchAll(/Node (\d+)/g)].map((m) => m[1]))], [String(MIN_NODE)], `${s}/${f}`);
      assert.equal(text, readFileSync(join(out, s, f), 'utf8'), `${s}/${f} is what the builder writes`);
    }
  }
});
