/**
 * Optional fields in firestore.rules: sparse real-world tokens and documents (D-SITE-113).
 *
 * A bare dot-access on an absent field is an evaluation error, not null. Firestore's || and && tolerate
 * errors, so most of these produce the same decision as `false`. They are still a hazard: any negation
 * or comparison built on them fails closed, and one already did (the built-in template read below).
 * These tests seed the sparse shapes real tokens and documents have, check the decisions, and read the
 * emulator's rule-coverage report to assert that none of these fields raises "Property X is undefined".
 *
 * Run: npm run test:rules (emulator). Uses its own project ID, so coverage is not shared.
 */
const fs = require('fs');
const path = require('path');
const { initializeTestEnvironment, assertFails, assertSucceeds } = require('@firebase/rules-unit-testing');
const { setDoc, getDoc, updateDoc, doc } = require('firebase/firestore');

const PROJECT_ID = 'stea-775cd-sparse';
const RULES = fs.readFileSync(path.resolve(__dirname, '..', 'firestore.rules'), 'utf8');
let env;

beforeAll(async () => {
  env = await initializeTestEnvironment({ projectId: PROJECT_ID, firestore: { rules: RULES } });
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'tenant_members/alice@x.com_tenantA'), { userEmail: 'alice@x.com', tenantId: 'tenantA', status: 'active', role: 'member' });
    await setDoc(doc(db, 'tenants/tenantA'), { name: 'Tenant A', ownerEmail: 'owner@x.com', plan: 'team', allowedSteaApps: [] });
    await setDoc(doc(db, 'stea_cards/cardA'), { tenantId: 'tenantA', title: 'A' });
    // A built-in template as the sync writes it: isBuiltIn true and NO tenantId field.
    await setDoc(doc(db, 'stea_doc_templates/builtin1'), { name: 'PRD', isBuiltIn: true });
    // A custom template with no isBuiltIn field.
    await setDoc(doc(db, 'stea_doc_templates/custom1'), { name: 'Mine', tenantId: 'tenantA' });
    // A track created without createdBy (creation is unvalidated).
    await setDoc(doc(db, 'apextwin_tracks/track1'), { name: 'Track' });
  });
});

afterAll(async () => {
  await env?.cleanup();
});

// Tokens as they really arrive: no superadmin claim; an anonymous-style token has no email either.
const member = () => env.authenticatedContext('alice-uid', { email: 'alice@x.com' }).firestore();
const noEmail = () => env.authenticatedContext('anon-uid', {}).firestore();

describe('decisions with sparse tokens and documents', () => {
  test('a member reads a built-in template that has no tenantId field (was denied by an evaluation error)', async () => {
    await assertSucceeds(getDoc(doc(member(), 'stea_doc_templates/builtin1')));
  });

  test('a member still reads their own tenant card without a superadmin claim', async () => {
    await assertSucceeds(getDoc(doc(member(), 'stea_cards/cardA')));
  });

  test('a token without an email reads no tenant data and no memberships', async () => {
    await assertFails(getDoc(doc(noEmail(), 'stea_cards/cardA')));
    await assertFails(getDoc(doc(noEmail(), 'tenant_members/alice@x.com_tenantA')));
    await assertFails(getDoc(doc(noEmail(), 'tenants/tenantA')));
  });

  test('a custom template without isBuiltIn is treated as built-in: not updatable', async () => {
    await assertFails(updateDoc(doc(member(), 'stea_doc_templates/custom1'), { name: 'Changed' }));
  });

  test('a track without createdBy cannot be updated by an ordinary user', async () => {
    await assertFails(updateDoc(doc(member(), 'apextwin_tracks/track1'), { name: 'Changed' }));
  });
});

describe('no evaluation errors from optional fields', () => {
  test('rule coverage shows no "Property … is undefined" for superadmin, email, isBuiltIn, createdBy or the template tenantId', async () => {
    const host = process.env.FIRESTORE_EMULATOR_HOST;
    const res = await fetch(`http://${host}/emulator/v1/projects/${PROJECT_ID}:ruleCoverage`);
    const report = await res.json();
    const lines = RULES.split('\n');
    const templateBlock = [lines.findIndex((l) => l.includes('match /stea_doc_templates/')) + 1];
    templateBlock.push(templateBlock[0] + lines.slice(templateBlock[0]).findIndex((l) => /^    }/.test(l)) + 1);

    const errors = [];
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      for (const v of Array.isArray(node.values) ? node.values : []) {
        const cause = v.value?.undefined?.causeMessage;
        const line = node.sourcePosition?.line;
        if (!cause) continue;
        const m = cause.match(/Property (\w+) is undefined/);
        if (!m) continue;
        const inTemplates = line >= templateBlock[0] && line <= templateBlock[1];
        if (['superadmin', 'email', 'isBuiltIn', 'createdBy'].includes(m[1]) || (m[1] === 'tenantId' && inTemplates)) {
          errors.push(`line ${line}: ${cause}`);
        }
      }
      for (const child of Object.values(node)) if (typeof child === 'object') walk(child);
    };
    walk(report);
    expect([...new Set(errors)]).toEqual([]);
  });
});
