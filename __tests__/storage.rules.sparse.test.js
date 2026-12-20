/**
 * Optional token fields in storage.rules: sparse real-world tokens (D-SITE-115).
 *
 * Same hazard as D-SITE-113: a bare dot-access on an absent claim is an evaluation error, not null.
 * `||` and `&&` tolerate errors, so the decisions match `false`; the error is still raised and logged.
 * The storage emulator has no rule-coverage endpoint. It logs each evaluation error (the first one per
 * denied request) as "EvaluationException: Error: storage.rules line [N] … Property X is undefined",
 * which firebase-tools writes to firebase-debug.log in the working directory while the emulators run.
 * These tests make denied requests with sparse tokens and assert that no such error appears.
 *
 * Run: npm run test:rules (starts the Firestore and Storage emulators).
 */
const fs = require('fs');
const path = require('path');
const { initializeTestEnvironment, assertFails, assertSucceeds } = require('@firebase/rules-unit-testing');
const { setDoc, doc } = require('firebase/firestore');
const { ref, getBytes, uploadString } = require('firebase/storage');

// storage.rules reads tenant_members through firestore.get(), which the storage emulator resolves in the
// CLI's project, so the seed must go there. emulators:exec sets GCLOUD_PROJECT (emulator only; the other
// rules suites use their own project IDs).
const PROJECT_ID = process.env.GCLOUD_PROJECT;
if (!PROJECT_ID) throw new Error('GCLOUD_PROJECT is not set: run via npm run test:rules');
const RULES = fs.readFileSync(path.resolve(__dirname, '..', 'storage.rules'), 'utf8');
const DEBUG_LOG = path.resolve(process.cwd(), 'firebase-debug.log');
const FILE_A = 'ruby-files/tenantA/doc1/a.txt';
const FILE_B = 'ruby-files/tenantB/doc1/b.txt';
let env;
let logStart = 0;

beforeAll(async () => {
  env = await initializeTestEnvironment({ projectId: PROJECT_ID, storage: { rules: RULES } });
  await env.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore(), 'tenant_members/alice@x.com_tenantA'), { userEmail: 'alice@x.com', tenantId: 'tenantA', status: 'active', role: 'member' });
    await uploadString(ref(ctx.storage(), FILE_A), 'a');
    await uploadString(ref(ctx.storage(), FILE_B), 'b');
  });
  logStart = fs.existsSync(DEBUG_LOG) ? fs.statSync(DEBUG_LOG).size : 0;
});

afterAll(async () => {
  await env?.cleanup();
});

// Tokens as they really arrive: most have no superadmin claim; anonymous, phone and custom tokens have no email.
const storageAs = (uid, token) => env.authenticatedContext(uid, token).storage();
const member = () => storageAs('alice-uid', { email: 'alice@x.com' });
const noEmail = () => storageAs('anon-uid', {});
const claimOnly = () => storageAs('admin-uid', { superadmin: true });
const adminEmailNoClaim = () => storageAs('david-uid', { email: 'repinfaust@gmail.com' });

describe('decisions with sparse tokens', () => {
  test('a member without the superadmin claim reads their own tenant file', async () => {
    await assertSucceeds(getBytes(ref(member(), FILE_A)));
  });

  test('a member is denied another tenant’s file', async () => {
    await assertFails(getBytes(ref(member(), FILE_B)));
  });

  test('a token without an email is denied tenant files', async () => {
    await assertFails(getBytes(ref(noEmail(), FILE_A)));
    await assertFails(getBytes(ref(noEmail(), FILE_B)));
  });

  test('the superadmin claim alone (no email) still grants access', async () => {
    await assertSucceeds(getBytes(ref(claimOnly(), FILE_B)));
  });

  test('the admin email without the claim still grants access', async () => {
    await assertSucceeds(getBytes(ref(adminEmailNoClaim(), FILE_B)));
  });
});

describe('no evaluation errors from optional token fields', () => {
  test('the emulator log shows no "Property superadmin|email is undefined" from storage.rules', async () => {
    await new Promise((r) => setTimeout(r, 1000)); // let the emulator flush its log
    expect(fs.existsSync(DEBUG_LOG)).toBe(true);
    const log = fs.readFileSync(DEBUG_LOG).subarray(logStart).toString('utf8');
    const errors = [...log.matchAll(/storage\.rules line \[(\d+)\], column \[\d+\]\. Property (superadmin|email) is undefined/g)]
      .map((m) => `line ${m[1]}: ${m[2]} is undefined`);
    expect([...new Set(errors)]).toEqual([]);
  });
});
