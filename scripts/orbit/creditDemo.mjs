/**
 * Builds the public credit-correction demo bundles (D-SITE-104).
 *
 * For each scenario in creditCase.js, each fictional organisation's events are linked into its
 * own chain v2 with a per-run random HMAC secret that is never written anywhere, and each chain
 * head is time-stamped by every TSA (anchor.mjs: one query, every reply verified with openssl).
 * Files are staged, checked with the generated verify.sh, and only then moved into place.
 *
 * No network here: `tsas[].post` is injected. build-credit-demo.mjs passes real HTTP posts.
 */

import { randomBytes, createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync, renameSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { linkEventV2 } from '../../src/lib/orbit/chainV2.js';
import { anchorImprint } from '../../src/lib/orbit/anchors.js';
import { creditDemoEvents, scenarios, CASE_REF } from '../../src/lib/orbit/creditCase.js';
import { timestampImprint, tokenDerFromReply, rootForToken, verifyTokenPlain, opensslVersion, IMPRINT_HASH_ALG } from './anchor.mjs';
import { zipStore } from './zipStore.mjs';

export const HMAC_KEY_ID = 'demo-hmac-discarded';
/**
 * The oldest Node major that verify.sh accepts for the record check: the lowest on which every
 * published pack passes and every single-field edit is caught (D-SITE-122). Re-run
 * sweep-proof-packs.mjs before changing it.
 */
export const MIN_NODE = 18;
const CANONICAL_SRC = new URL('../../src/lib/orbit/canonical.js', import.meta.url);

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const json = (v) => `${JSON.stringify(v, null, 2)}\n`;

/** The manifest, with each head on one line so verify.sh can read it with grep and sed. */
function manifestText(manifest) {
  const heads = manifest.heads.map((h) => `    {"orgId":"${h.orgId}","blockIndex":${h.blockIndex},"eventHash":"${h.eventHash}","imprint":"${h.imprint}"}`);
  return json({ ...manifest, heads: '__HEADS__' }).replace('"__HEADS__"', `[\n${heads.join(',\n')}\n  ]`);
}

export const VERIFY_SH = `#!/bin/sh
# Orbit demo proof pack. Fictional data only.
# Requirements: OpenSSL 3 for the time-stamps; Node ${MIN_NODE} or later for the records themselves.
# Prints the overall result first, then each check:
#   1. the imprint, recomputed with openssl from each head's orgId, blockIndex and eventHash in manifest.json;
#   2. both time-stamp tokens, with openssl ts -verify against the CA files in ca/;
#   3. every block's hash and link (verify-chain.mjs, Node ${MIN_NODE} or later).
# Exit 0: all checks passed. Exit 1: a check failed. Exit 2: INCOMPLETE, the time-stamps were checked
# but the records were not (no Node ${MIN_NODE}+), so an edited record would not be caught.
# macOS: brew install openssl@3, then OPENSSL=$(brew --prefix openssl@3)/bin/openssl sh verify.sh
set -u
cd "$(dirname "$0")"
OPENSSL="\${OPENSSL:-openssl}"
if [ -d ca ]; then CA=ca; else CA=../ca; fi
fail=0
incomplete=0
why=""
report=""
say() { report="$report$1
"; }
heads=$(grep -o '{"orgId":"[a-z0-9_-]*","blockIndex":[0-9]*,"eventHash":"[0-9a-f]*","imprint":"[0-9a-f]*"}' manifest.json)
if [ -z "$heads" ]; then say "FAIL no chain heads found in manifest.json"; fail=1; fi
for head in $heads; do
  org=$(printf '%s' "$head" | sed 's/.*"orgId":"\\([^"]*\\)".*/\\1/')
  block=$(printf '%s' "$head" | sed 's/.*"blockIndex":\\([0-9]*\\).*/\\1/')
  hash=$(printf '%s' "$head" | sed 's/.*"eventHash":"\\([0-9a-f]*\\)".*/\\1/')
  imprint=$(printf '%s' "$head" | sed 's/.*"imprint":"\\([0-9a-f]*\\)".*/\\1/')
  record="{\\"blockIndex\\":$block,\\"eventHash\\":\\"$hash\\",\\"orgId\\":\\"$org\\"}"
  got=$(printf '%s' "$record" | "$OPENSSL" dgst -sha256 -r | cut -d' ' -f1)
  if [ "$got" = "$imprint" ]; then
    say "OK   $org block $block: imprint matches the recorded hash ($imprint)"
  else
    say "FAIL $org block $block: imprint recomputes to $got, manifest says $imprint"; fail=1
  fi
  for tsa in digicert sectigo; do
    if out=$("$OPENSSL" ts -verify -digest "$imprint" -in "$org-$tsa.tsr" -CAfile "$CA/$tsa.pem" 2>&1); then
      say "OK   $org block $block: $tsa: token valid for the recorded hash"
    else
      say "FAIL $org block $block: $tsa: token not valid for the recorded hash: $(printf '%s' "$out" | tail -n 2 | tr '\\n' ' ')"; fail=1
    fi
  done
done
say "(the token lines check the hash recorded in manifest.json; the chain lines check the records behind it)"
if ! command -v node >/dev/null 2>&1; then
  say "NOT CHECKED records: Node not found. Install Node ${MIN_NODE} or later to check every record's hash and link."
  incomplete=1; why="Node not found"
else
  node_version=$(node -e 'process.stdout.write(process.versions.node)' 2>/dev/null || echo unknown)
  node_major=$(printf '%s' "$node_version" | cut -d. -f1)
  case "$node_major" in ''|*[!0-9]*) node_major=0 ;; esac
  if [ "$node_major" -lt ${MIN_NODE} ]; then
    say "NOT CHECKED records: Node $node_version found; Node ${MIN_NODE} or later is needed to check every record's hash and link."
    incomplete=1; why="found Node v$node_version, need ${MIN_NODE}+"
  elif chain=$(node verify-chain.mjs 2>&1); then
    say "$chain"
  else
    say "$chain"; fail=1
  fi
fi
if [ "$fail" -ne 0 ]; then
  echo "RESULT: CHECKS FAILED"; status=1
elif [ "$incomplete" -ne 0 ]; then
  echo "RESULT: INCOMPLETE: time-stamps verified, records NOT checked ($why)"; status=2
else
  echo "RESULT: ALL CHECKS PASSED"; status=0
fi
printf '%s' "$report"
exit $status
`;

/** Standalone chain check; canonicalisation is copied verbatim from src/lib/orbit/canonical.js. */
export function verifyChainScript() {
  const canonical = readFileSync(CANONICAL_SRC, 'utf8').replace(/^export /gm, '');
  return `// Orbit demo proof pack: recompute every block's SHA-256 hash and link, and each anchor imprint.
// Needs Node ${MIN_NODE} or later (verify.sh checks the version first); no other dependency. Does not check HMAC signatures (the demo secret
// was discarded) or the time-stamp tokens (verify.sh does that with openssl).
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

${canonical}
const sha = (s) => createHash('sha256').update(s).digest('hex');
const manifest = JSON.parse(readFileSync(new URL('./manifest.json', import.meta.url), 'utf8'));
let fail = false;
const bad = (m) => { console.log('FAIL ' + m); fail = true; };
for (const head of manifest.heads) {
  const events = JSON.parse(readFileSync(new URL('./chain-' + head.orgId + '.json', import.meta.url), 'utf8'));
  const anchor = JSON.parse(readFileSync(new URL('./anchor-' + head.orgId + '.json', import.meta.url), 'utf8'));
  let prev = GENESIS_HASH;
  events.forEach((e, i) => {
    const h = sha(canonicalV2(pick(e, NOT_HASHED)));
    if (h !== e.eventHash) bad(head.orgId + ' block ' + (i + 1) + ': contents do not match its hash');
    if (e.blockIndex !== i + 1 || e.previousEventHash !== prev) bad(head.orgId + ' block ' + (i + 1) + ': link');
    if (e.orgId !== head.orgId) bad(head.orgId + ' block ' + (i + 1) + ': belongs to another chain');
    prev = h;
  });
  if (events.length !== head.blockIndex || prev !== head.eventHash) bad(head.orgId + ': last block is not the anchored head');
  if (sha(anchorRecord(head)) !== head.imprint || anchor.imprint !== head.imprint) bad(head.orgId + ': anchor imprint');
}
console.log(fail ? 'chain: FAILED' : 'chain: OK (' + manifest.heads.length + ' chains, every block hash and link recomputed)');
process.exit(fail ? 1 : 0);
`;
}

function readmeText(scenario, label) {
  return `Orbit proof pack: credit file correction, scenario "${label}" (${scenario})
Fictional data only. Every organisation, reference and date is invented.

REQUIREMENTS
  OpenSSL 3            checks the time-stamps.
  Node ${MIN_NODE} or later     checks the records themselves: every record's hash and link.
Without Node ${MIN_NODE}+, verify.sh reports INCOMPLETE and exits 2: the time-stamps are checked, but an
edited record would not be caught. You can check the records in your browser instead, in "Check it
yourself" at https://www.arcturusdc.com/apps/stea/orbit
(macOS: brew install openssl@3, then OPENSSL=$(brew --prefix openssl@3)/bin/openssl sh verify.sh)

WHAT THIS IS
Case ${CASE_REF}: a lender corrected a disputed missed payment and sent correction C17 to two
credit reference agencies. Each fictional organisation has its own chain of records:
  chain-demo-lender.json      what the lender declared
  chain-demo-agency-a.json    what Agency A declared
  chain-demo-agency-b.json    what Agency B declared
Each record's SHA-256 hash covers its contents and the previous record's hash. The last record
of each chain was time-stamped by DigiCert and by Sectigo (RFC 3161). Each authority signed
"this imprint existed at this time", where the imprint is the SHA-256 of
{"blockIndex":N,"eventHash":"...","orgId":"..."}.

CHECK IT YOURSELF
  sh verify.sh
The first line is the result: ALL CHECKS PASSED (exit 0), CHECKS FAILED (exit 1) or INCOMPLETE
(exit 2). It recomputes each imprint, runs openssl ts -verify on both time-stamp tokens against the
CA files in ca/, and recomputes every record's hash and link.
For one head by hand:
  openssl ts -verify -digest <imprint from manifest.json> -in demo-lender-digicert.tsr -CAfile ca/digicert.pem
Edit any record and run it again: the check fails.

WHAT IT SHOWS AND WHAT IT DOESN'T
It shows the records are unchanged since the time in each time-stamp.
It does not show that a declaration is true, or that every action was reported.
Orbit's own HMAC signatures used a one-off secret that was discarded after the build, so nobody,
including Orbit, can check or recreate them. They are not part of this check.
`;
}

/**
 * Build every scenario (or `only`). Refuses before any request if a bundle exists and
 * `rebuild` is false. Returns { requests, scenarios }.
 */
export async function buildCreditDemo({ outRoot, tsas, rootsPem, now = () => new Date(), rebuild = false, only, log = console.log, onSecret = () => {} }) {
  const keys = scenarios.map(([k]) => k).filter((k) => !only || only.includes(k));
  for (const k of keys) {
    if (existsSync(join(outRoot, k)) && !rebuild) throw new Error(`${k} already exists in ${outRoot}; pass --rebuild to replace it`);
  }
  // Before any request: a failure after this point keeps every received time-stamp in staging.
  mkdirSync(outRoot, { recursive: true });
  const staging = mkdtempSync(join(outRoot, '.staging-'));
  const work = mkdtempSync(join(tmpdir(), 'orbit-credit-build-'));
  writeFileSync(join(work, 'roots.pem'), rootsPem);
  const stampTsas = tsas.map((t) => ({ ...t, caFile: t.caFile ?? join(work, 'roots.pem') }));

  let requests = 0;
  const built = [];
  try {
    for (const scenario of keys) {
      const { payloads } = creditDemoEvents(scenario);
      const orgs = [];
      for (const [orgId, list] of Object.entries(payloads)) {
        const secret = randomBytes(32).toString('hex');
        onSecret(secret);
        let head = null;
        const events = list.map((p) => {
          const e = linkEventV2(p, head, secret, HMAC_KEY_ID);
          head = { blockIndex: e.blockIndex, eventHash: e.eventHash };
          return e;
        });
        const imprint = anchorImprint({ orgId, ...head });
        requests += tsas.length;
        const stamp = await timestampImprint({ imprint, tsas: stampTsas, now });
        const keep = join(staging, scenario);
        mkdirSync(keep, { recursive: true });
        writeFileSync(join(keep, `chain-${orgId}.json`), json(events));
        writeFileSync(join(keep, `${orgId}.tsq`), stamp.queryDer);
        for (const [id, t] of Object.entries(stamp.tokens)) writeFileSync(join(keep, `${orgId}-${id}.tsr`), t.replyDer);
        log(`${scenario} ${orgId}: block ${head.blockIndex} time-stamped (${Object.entries(stamp.tokens).map(([id, t]) => `${id} ${t.genTime}`).join(', ')})`);
        orgs.push({ orgId, events, head: { orgId, ...head, imprint }, stamp });
      }
      built.push({ scenario, label: scenarios.find(([k]) => k === scenario)[1], orgs });
    }

    // The root each token chains to, alone, so verify.sh's plain openssl check passes.
    const caPems = Object.fromEntries(tsas.map((t) => [t.id, new Set()]));
    for (const { orgs } of built) {
      for (const o of orgs) {
        for (const t of tsas) {
          const replyDer = o.stamp.tokens[t.id].replyDer;
          const current = [...caPems[t.id]].join('');
          const fits = current && verifyTokenPlain({ imprint: o.head.imprint, replyDer, caFile: (writeFileSync(join(work, 'ca.pem'), current), join(work, 'ca.pem')) }).ok;
          if (!fits) caPems[t.id].add(rootForToken({ imprint: o.head.imprint, replyDer, rootsPem }));
        }
      }
    }

    mkdirSync(join(staging, 'ca'));
    const caFiles = {};
    for (const t of tsas) {
      caFiles[`${t.id}.pem`] = [...caPems[t.id]].join('');
      writeFileSync(join(staging, 'ca', `${t.id}.pem`), caFiles[`${t.id}.pem`]);
    }
    const tools = { node: process.version, openssl: opensslVersion() };
    const builtAt = now().toISOString();

    for (const { scenario, label, orgs } of built) {
      const dir = join(staging, scenario);
      mkdirSync(dir, { recursive: true });
      const files = {};
      const put = (name, data) => { files[name] = Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf8'); writeFileSync(join(dir, name), files[name]); };
      for (const { orgId, events, head, stamp } of orgs) {
        put(`chain-${orgId}.json`, json(events));
        put(`${orgId}.tsq`, stamp.queryDer);
        const anchor = { ...head, hashAlg: IMPRINT_HASH_ALG, tsas: {} };
        for (const t of tsas) {
          const tok = stamp.tokens[t.id];
          put(`${orgId}-${t.id}.tsr`, tok.replyDer);
          anchor.tsas[t.id] = { vendor: tok.vendor, url: tok.url, genTime: tok.genTime, serial: tok.serial, policyOid: tok.policy, tsaSigAlg: tok.tsaSigAlg, tokenDer: tokenDerFromReply(tok.replyDer).toString('base64') };
        }
        put(`anchor-${orgId}.json`, json(anchor));
      }
      put('verify.sh', VERIFY_SH);
      put('verify-chain.mjs', verifyChainScript());
      put('README.txt', readmeText(scenario, label));
      const manifest = {
        scenario,
        label,
        caseRef: CASE_REF,
        fictional: true,
        orgs: orgs.map((o) => o.orgId),
        heads: orgs.map((o) => o.head),
        tsas: tsas.map((t) => ({ id: t.id, vendor: t.vendor, url: t.url })),
        hashAlg: IMPRINT_HASH_ALG,
        imprint: 'sha256 of {"blockIndex":N,"eventHash":"...","orgId":"..."} (keys sorted, no spaces)',
        hmac: `HMAC-SHA256 with a per-run random secret per organisation (key id ${HMAC_KEY_ID}); the secret was discarded after the build and cannot be checked`,
        builtAt,
        tools,
        files: Object.fromEntries(Object.entries(files).map(([n, b]) => [n, sha256(b)])),
      };
      put('manifest.json', manifestText(manifest));
      const prefix = `proof-pack-${scenario}`;
      const zipEntries = [
        ...Object.entries(files).map(([name, data]) => ({ name: `${prefix}/${name}`, data, mode: name === 'verify.sh' ? 0o100755 : 0o100644 })),
        ...Object.entries(caFiles).map(([name, data]) => ({ name: `${prefix}/ca/${name}`, data })),
      ];
      writeFileSync(join(dir, `${prefix}.zip`), zipStore(zipEntries));

      const check = (() => {
        try {
          return { ok: true, out: execFileSync('sh', ['verify.sh'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
        } catch (e) {
          return { ok: false, out: `${e.stdout || ''}${e.stderr || ''}` };
        }
      })();
      if (!check.ok) throw new Error(`verify.sh failed on the staged ${scenario} bundle (kept at ${staging}):\n${check.out}`);
      log(`${scenario}: verify.sh passed`);
    }

    for (const { scenario } of built) {
      if (existsSync(join(outRoot, scenario))) rmSync(join(outRoot, scenario), { recursive: true });
      renameSync(join(staging, scenario), join(outRoot, scenario));
    }
    if (existsSync(join(outRoot, 'ca'))) rmSync(join(outRoot, 'ca'), { recursive: true });
    renameSync(join(staging, 'ca'), join(outRoot, 'ca'));
    rmSync(staging, { recursive: true });
    return { requests, scenarios: built.map((b) => b.scenario) };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/**
 * Rewrite the generated scripts, README, manifest file hashes and proof-pack zip of existing bundles,
 * without any request. Chains, anchors, queries and replies are left byte for byte as they are.
 * Each bundle's verify.sh must pass afterwards.
 */
export function repackCreditDemo({ outRoot, log = console.log }) {
  const caDir = join(outRoot, 'ca');
  const caFiles = Object.fromEntries(readdirSync(caDir).filter((f) => f.endsWith('.pem')).sort().map((f) => [f, readFileSync(join(caDir, f))]));
  const done = [];
  for (const scenario of scenarios.map(([k]) => k)) {
    const dir = join(outRoot, scenario);
    if (!existsSync(join(dir, 'manifest.json'))) continue;
    const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
    writeFileSync(join(dir, 'verify.sh'), VERIFY_SH);
    writeFileSync(join(dir, 'verify-chain.mjs'), verifyChainScript());
    writeFileSync(join(dir, 'README.txt'), readmeText(scenario, manifest.label));
    const files = Object.fromEntries(Object.keys(manifest.files).map((n) => [n, readFileSync(join(dir, n))]));
    writeFileSync(join(dir, 'manifest.json'), manifestText({ ...manifest, files: Object.fromEntries(Object.entries(files).map(([n, b]) => [n, sha256(b)])) }));
    files['manifest.json'] = readFileSync(join(dir, 'manifest.json'));
    const prefix = `proof-pack-${scenario}`;
    writeFileSync(join(dir, `${prefix}.zip`), zipStore([
      ...Object.entries(files).map(([name, data]) => ({ name: `${prefix}/${name}`, data, mode: name === 'verify.sh' ? 0o100755 : 0o100644 })),
      ...Object.entries(caFiles).map(([name, data]) => ({ name: `${prefix}/ca/${name}`, data })),
    ]));
    try {
      execFileSync('sh', ['verify.sh'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (e) {
      throw new Error(`verify.sh failed after repacking ${scenario}:\n${e.stdout || ''}${e.stderr || ''}`);
    }
    log(`${scenario}: repacked, verify.sh passed`);
    done.push(scenario);
  }
  return { scenarios: done };
}
