// Orbit demo proof pack: recompute every block's SHA-256 hash and link, and each anchor imprint.
// Needs Node 18 or later (verify.sh checks the version first); no other dependency. Does not check HMAC signatures (the demo secret
// was discarded) or the time-stamp tokens (verify.sh does that with openssl).
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

/**
 * Chain v2 canonicalisation, shared by Node (chainV2.js, anchors.js) and the browser
 * (verifyPublic.js). No Node imports (D-SITE-104).
 */

const GENESIS_HASH = '0'.repeat(64);
const BOOKKEEPING = ['id', 'recordedAt']; // Firestore doc id and server write time: not part of the record
const NOT_HASHED = new Set(['eventHash', ...BOOKKEEPING]);

function isPlainObject(v) {
  if (v === null || typeof v !== 'object') return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

/** Deterministic JSON: keys sorted at every depth. Throws on anything that isn't plain JSON. */
function canonicalV2(value) {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('canonicalV2: non-finite number');
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return `[${value.map(canonicalV2).join(',')}]`;
  if (isPlainObject(value)) {
    const keys = Object.keys(value).sort();
    return `{${keys.map((k) => {
      if (value[k] === undefined) throw new Error(`canonicalV2: undefined at ${k}`);
      return `${JSON.stringify(k)}:${canonicalV2(value[k])}`;
    }).join(',')}}`;
  }
  throw new Error(`canonicalV2: unsupported value (${typeof value})`);
}

const pick = (event, excluded) => Object.fromEntries(Object.entries(event).filter(([k]) => !excluded.has(k)));

/** The record an anchor imprint commits to. */
const anchorRecord = ({ orgId, blockIndex, eventHash }) => canonicalV2({ orgId, blockIndex, eventHash });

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
