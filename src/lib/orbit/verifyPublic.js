/**
 * Browser verification of a public demo chain (D-SITE-104), using WebCrypto only.
 *
 * Checks, per block: the SHA-256 hash recomputed from the block's contents, and the link to the
 * previous block's recomputed hash and index. Then whether the anchor's imprint matches the
 * imprint recomputed from the chain, and so which blocks it covers.
 *
 * Does NOT check Orbit's HMAC signatures (the demo secret was discarded) or the time-stamp
 * tokens' signatures (verify.sh in the proof pack does that with openssl).
 */

import { canonicalV2, pick, NOT_HASHED, GENESIS_HASH, anchorRecord } from './canonical.js';

async function sha256Hex(text) {
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function eventHashV2Web(event) {
  return sha256Hex(canonicalV2(pick(event, NOT_HASHED)));
}

export function imprintWeb(record) {
  return sha256Hex(anchorRecord(record));
}

/**
 * `anchor` is { orgId, blockIndex, eventHash, imprint } or null. Never mutates its input.
 * Block integrity: 'anchored' (the matching anchor covers it), 'after-last-anchor' (intact, not
 * yet covered by an anchor) or 'failed'.
 */
export async function verifyPublicChain(events, anchor) {
  const recomputed = [];
  for (const e of events) {
    try {
      recomputed.push(await eventHashV2Web(e));
    } catch {
      recomputed.push(null);
    }
  }
  const checks = events.map((e, i) => ({
    blockIndex: e.blockIndex,
    eventId: e.eventId,
    hash: recomputed[i] !== null && recomputed[i] === e.eventHash,
    link: e.blockIndex === i + 1 && e.previousEventHash === (i === 0 ? GENESIS_HASH : recomputed[i - 1]),
  }));

  let anchorResult = { present: false, blockIndex: null, imprintMatches: false, matches: false };
  if (anchor) {
    const head = recomputed[anchor.blockIndex - 1];
    const imprintMatches = !!head && !!events[0] && anchor.orgId === events[0].orgId
      && (await imprintWeb({ orgId: anchor.orgId, blockIndex: anchor.blockIndex, eventHash: head })) === anchor.imprint;
    const covered = checks.slice(0, anchor.blockIndex);
    const matches = imprintMatches && covered.length === anchor.blockIndex && covered.every((b) => b.hash && b.link);
    anchorResult = { present: true, blockIndex: anchor.blockIndex, imprintMatches, matches };
  }

  const blocks = checks.map((b) => {
    const underAnchor = anchorResult.present && b.blockIndex <= anchorResult.blockIndex;
    let integrity;
    if (underAnchor) integrity = anchorResult.matches ? 'anchored' : 'failed';
    else integrity = b.hash && b.link ? 'after-last-anchor' : 'failed';
    return { ...b, integrity };
  });

  return {
    ok: blocks.every((b) => b.hash && b.link) && (!anchorResult.present || anchorResult.matches),
    blocks,
    anchor: anchorResult,
    signatures: 'not-checked',
  };
}
