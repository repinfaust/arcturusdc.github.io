/**
 * Chain v2 canonicalisation, shared by Node (chainV2.js, anchors.js) and the browser
 * (verifyPublic.js). No Node imports (D-SITE-104).
 */

export const GENESIS_HASH = '0'.repeat(64);
export const BOOKKEEPING = ['id', 'recordedAt']; // Firestore doc id and server write time: not part of the record
export const NOT_HASHED = new Set(['eventHash', ...BOOKKEEPING]);

function isPlainObject(v) {
  if (v === null || typeof v !== 'object') return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

/** Deterministic JSON: keys sorted at every depth. Throws on anything that isn't plain JSON. */
export function canonicalV2(value) {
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

export const pick = (event, excluded) => Object.fromEntries(Object.entries(event).filter(([k]) => !excluded.has(k)));

/** The record an anchor imprint commits to. */
export const anchorRecord = ({ orgId, blockIndex, eventHash }) => canonicalV2({ orgId, blockIndex, eventHash });
