// The only wording Orbit pages may use for scoped integrity claims (D-SITE-102).
// No Node imports: this module is shared by API routes and client components.

export const SIMULATED_VERIFIER_LABEL = "Simulated: checks Orbit's own signature, not an external party";

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const pad = (n) => String(n).padStart(2, '0');
function utcMinute(iso) {
  const d = new Date(iso);
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} UTC on ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

/**
 * The only affirmative anchoring claim an Orbit page may make (D-SITE-104). Pages render it via
 * anchoredClaimFor, which returns it only when the browser check found the anchor matches.
 */
export const ANCHORED_CLAIM = (orgId, blockIndex, genTime, tsas) =>
  `Records up to block ${blockIndex} of chain ${orgId} were time-stamped by ${andList(tsas)} at ${utcMinute(genTime)}. You can check them yourself with openssl ts -verify.`;

/** `verification` is verifyPublicChain's result; `anchor` is the bundle's anchor-<orgId>.json. */
export function anchoredClaimFor(verification, anchor) {
  if (!verification?.anchor?.matches || !anchor) return null;
  const tokens = Object.values(anchor.tsas || {});
  if (!tokens.length) return null;
  const latest = tokens.map((t) => t.genTime).sort().at(-1);
  return ANCHORED_CLAIM(anchor.orgId, anchor.blockIndex, latest, tokens.map((t) => t.vendor));
}

/**
 * What the check found for a whole chain (D-SITE-120). Only 'covered' may be shown with a tick: the
 * anchor matches, every block passes, and the anchor covers every block. 'later-records' are intact
 * but came after the time-stamp; 'later-broken' ones came after it and don't match.
 */
export function chainCoverage(verification, anchor) {
  if (!anchoredClaimFor(verification, anchor)) return 'not-covered';
  if (!verification.ok) return 'later-broken';
  return verification.blocks.every((b) => b.integrity === 'anchored') ? 'covered' : 'later-records';
}
