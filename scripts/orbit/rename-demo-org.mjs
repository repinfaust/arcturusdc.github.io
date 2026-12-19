#!/usr/bin/env node
/**
 * Rename the shared sandbox's "Experian (Demo)" organisation to "Agency A (Demo)" (D-SITE-108).
 *
 * SAFETY
 *   - Dry run by default: prints the one document and the change, and writes nothing.
 *   - --apply updates `displayName` and `updatedAt` on that document only, in a transaction, and
 *     only if the current name is exactly "Experian (Demo)". Running it again is a no-op.
 *   - The org ID `experian` is NOT changed: stored sandbox events, their v1 HMAC signatures, API key
 *     records and the verifier route all refer to it. No event, key or other document is touched.
 *   - Local only, with Application Default Credentials against stea-775cd.
 *
 * USAGE (from this repo's root, Node 24)
 *   node scripts/orbit/rename-demo-org.mjs           # dry run
 *   node scripts/orbit/rename-demo-org.mjs --apply
 */

export const ORG_ID = 'experian';
export const FROM = 'Experian (Demo)';
export const TO = 'Agency A (Demo)';
const COLLECTION = 'orbit_orgs';

export async function renameDemoOrg(db, { apply = false, serverTimestamp }) {
  const orgs = db.collection(COLLECTION);
  const found = await orgs.where('orgId', '==', ORG_ID).get();
  if (found.empty) return { status: 'not-found' };
  if (found.size > 1) throw new Error(`more than one ${COLLECTION} document has orgId ${ORG_ID}; nothing changed`);
  const ref = orgs.doc(found.docs[0].id);
  const path = `${COLLECTION}/${found.docs[0].id}`;
  const current = found.docs[0].data().displayName;
  if (current === TO) return { status: 'already-renamed', path };
  if (current !== FROM) throw new Error(`unexpected display name ${JSON.stringify(current)} at ${path}; nothing changed`);
  if (!apply) return { status: 'dry-run', path, from: FROM, to: TO };

  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const name = snap.exists ? snap.data().displayName : undefined;
    if (name === TO) return { status: 'already-renamed', path };
    if (name !== FROM) throw new Error(`unexpected display name ${JSON.stringify(name)} at ${path}; nothing changed`);
    tx.update(ref, { displayName: TO, updatedAt: serverTimestamp() });
    return { status: 'renamed', path, from: FROM, to: TO };
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { default: admin } = await import('firebase-admin');
  admin.initializeApp({ projectId: 'stea-775cd' });
  const apply = process.argv.includes('--apply');
  renameDemoOrg(admin.firestore(), { apply, serverTimestamp: () => admin.firestore.FieldValue.serverTimestamp() })
    .then((r) => {
      if (r.status === 'dry-run') console.log(`dry run: ${r.path} displayName ${JSON.stringify(r.from)} -> ${JSON.stringify(r.to)} (re-run with --apply)`);
      else console.log(`${r.status}${r.path ? `: ${r.path}` : ''}`);
    })
    .catch((e) => {
      console.error(e.message);
      process.exit(1);
    });
}
