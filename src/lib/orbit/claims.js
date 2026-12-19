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
