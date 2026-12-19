#!/usr/bin/env node
/**
 * Build the public credit-correction demo bundles (D-SITE-104) into public/orbit/demo/credit/.
 *
 * SAFETY
 *   - Dry run by default: prints what would be built and how many time-stamp requests it would
 *     make, and sends nothing.
 *   - --send builds every scenario and sends each chain head's imprint (a SHA-256 of
 *     {orgId, blockIndex, eventHash} for fictional records; nothing else) to DigiCert and
 *     Sectigo. Every reply is verified with openssl, every bundle is checked with its own
 *     verify.sh, and only then are files moved into place. 30 requests in all.
 *   - Refuses to replace an existing bundle unless --rebuild is passed.
 *   - --repack rewrites only the generated scripts, README, manifest file hashes and zips of the
 *     existing bundles, with no request; chains and time-stamp tokens are left byte for byte.
 *   - No Firebase, no credentials, and nothing read from or written to any evidence ledger.
 *     HMAC secrets are random per run and never written.
 *
 * USAGE (from this repo's root, Node 24)
 *   node scripts/orbit/build-credit-demo.mjs [--send] [--rebuild] [--only receipt,applied] [--ca-file roots.pem]
 * openssl must support `ts` (OpenSSL 3; on macOS set ORBIT_OPENSSL=$(brew --prefix openssl@3)/bin/openssl
 * if the system LibreSSL refuses). Without --ca-file the machine's trusted roots are used.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ANCHOR_TSAS } from '../../src/lib/orbit/anchors.js';
import { creditDemoEvents, scenarios } from '../../src/lib/orbit/creditCase.js';
import { httpPost, systemRootsFile } from './anchor.mjs';
import { buildCreditDemo, repackCreditDemo } from './creditDemo.mjs';

const OUT = fileURLToPath(new URL('../../public/orbit/demo/credit/', import.meta.url));
const args = process.argv.slice(2);
const value = (n) => (args.indexOf(n) >= 0 ? args[args.indexOf(n) + 1] : undefined);

export async function main({ send, rebuild, only, caFileArg, log = console.log }) {
  const keys = scenarios.map(([k]) => k).filter((k) => !only || only.includes(k));
  const heads = keys.reduce((n, k) => n + Object.keys(creditDemoEvents(k).payloads).length, 0);
  if (!send) {
    log(`dry run: would build ${keys.join(', ')} into ${OUT}`);
    log(`would send ${heads * ANCHOR_TSAS.length} time-stamp requests (${heads} chain heads x ${ANCHOR_TSAS.map((t) => t.url).join(', ')})`);
    log('re-run with --send');
    return { status: 'dry-run', requests: 0 };
  }
  const roots = systemRootsFile(caFileArg);
  try {
    const tsas = ANCHOR_TSAS.map((t) => ({ ...t, post: httpPost(t.url) }));
    const r = await buildCreditDemo({ outRoot: OUT, tsas, rootsPem: readFileSync(roots.caFile, 'utf8'), rebuild, only, log });
    log(`built ${r.scenarios.join(', ')} with ${r.requests} time-stamp requests`);
    return { status: 'built', ...r };
  } finally {
    roots.cleanup();
  }
}

if (import.meta.url === `file://${process.argv[1]}` && args.includes('--repack')) {
  const r = repackCreditDemo({ outRoot: OUT });
  console.log(`repacked ${r.scenarios.join(', ')}; no time-stamp requests`);
} else if (import.meta.url === `file://${process.argv[1]}`) {
  main({ send: args.includes('--send'), rebuild: args.includes('--rebuild'), only: value('--only')?.split(','), caFileArg: value('--ca-file') })
    .catch((e) => {
      console.error(e.message);
      process.exit(1);
    });
}
