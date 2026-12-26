// The v1 sandbox is owner-only, checked on the server (D-SITE-126). The public demo needs no session.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { state } from './fakes/state.mjs';
import { storedKeyFields } from '../../src/lib/orbit/orgKeys.js';
import { PROTECTED_ROUTES } from '../../src/lib/protectedRoutes.js';
import { isSteaAppAllowed, getSteaAppForPath, STEA_APP_KEYS } from '../../src/lib/steaAppCatalog.js';

const API = 'src/app/api/orbit/';
// The AI documentation prototype has its own workspace check and is not part of the sandbox.
const ROUTES = readdirSync(API, { recursive: true }).map(String).filter((f) => f.endsWith('route.js') && !f.startsWith('ai-act/')).sort();
const user = (email, emailVerified = true) => ({ authenticated: true, user: { uid: 'u', email, emailVerified } });
const OWNER = user('repinfaust@gmail.com');
const NOT_OWNER = {
  'signed out': { authenticated: false },
  'no session object': null,
  'a verified account': user('someone@example.test'),
  'another STEa super admin': user('dialled.app@gmail.com'),
  'the owner address, unverified': user('repinfaust@gmail.com', false),
  'a lookalike address': user('repinfaust@gmail.com.example.test'),
  'no email': user(undefined),
};
const ORG = { orgId: 'experian', ...storedKeyFields('test'), signingSecret: 'x'.repeat(64), keyExpiresAt: new Date(Date.now() + 600000), isSandbox: true, signingKeyId: 'sandbox-v2' };
// A request that carries a valid organisation key and a body each route would otherwise accept.
const request = (file) => {
  const seen = { body: false };
  const event = { userId: 'user_12345', orgId: 'experian', eventType: 'DATA_USED', purpose: 'credit_check', scopes: ['credit_score'] };
  const body = file === 'events/route.js' ? event : { userId: 'user_12345', orgId: 'experian', displayName: 'Demo', claimId: 'verified_kyc', eventType: 'DATA_USED', purpose: 'credit_check',
    scopes: ['credit_score'], confirm: 'RESET', deleteOrgs: true, event: { orgId: 'experian', eventId: 'e1', signature: 'x' } };
  return { seen, url: 'https://x.test/api/orbit/x?userId=user_12345&orgId=experian', json: async () => { seen.body = true; return body; },
    headers: { get: (n) => ({ 'X-Orbit-Org-Id': 'experian', 'X-Orbit-Api-Key': 'test' })[n] ?? null }, cookies: { get: () => undefined } };
};
beforeEach(() => { state.reset(); state.orgs = [ORG]; });

test('the route list is the whole sandbox API', () => {
  assert.deepEqual(ROUTES, ['alerts/route.js', 'consent/route.js', 'events/route.js', 'orgs/route.js', 'reset/route.js', 'snapshots/route.js',
    'verification/request/route.js', 'verify/external/route.js', 'verify/route.js']);
});

for (const file of ROUTES) {
  test(`${file}: 403 for everyone but the owner, before the body or any record is read`, async () => {
    const mod = await import(`../../${API}${file}`);
    const methods = Object.keys(mod).filter((k) => /^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/.test(k));
    assert.ok(methods.length > 0);
    for (const method of methods) {
      state.reset();
      state.orgs = [ORG];
      for (const [who, session] of Object.entries(NOT_OWNER)) {
        state.session = session;
        const r = request(file);
        const res = await mod[method](r);
        const where = `${method} ${file}, ${who}`;
        assert.equal(res.status, 403, where);
        assert.deepEqual(res.body, { error: 'Not available' }, where);
        assert.equal(r.seen.body, false, where);
        assert.deepEqual([state.reads, state.upserts, state.deleted], [[], [], []], where);
      }
      state.session = OWNER;
      assert.equal((await mod[method](request(file))).status, 200, `${method} ${file}: the owner is let through`);
    }
  });
}

test('the app tile is offered to the owner only, whatever the workspace allows', () => {
  assert.ok(!STEA_APP_KEYS.includes('orbit-poc'), 'not assignable to a workspace');
  assert.equal(getSteaAppForPath('/apps/stea/orbit/poc')?.key, 'orbit-poc');
  const tenant = { id: 't', name: 'Orbit POC', allowedSteaApps: ['orbit-poc'] };
  for (const isSuperAdmin of [true, false]) {
    assert.equal(isSteaAppAllowed({ appKey: 'orbit-poc', tenant, userEmail: 'someone@example.test', isSuperAdmin }), false);
    assert.equal(isSteaAppAllowed({ appKey: 'orbit-poc', tenant: { id: 't' }, userEmail: 'dialled.app@gmail.com', isSuperAdmin }), false);
  }
  assert.equal(isSteaAppAllowed({ appKey: 'orbit-poc', tenant, userEmail: 'repinfaust@gmail.com', isSuperAdmin: true }), true);
  assert.equal(isSteaAppAllowed({ appKey: 'orbit-poc', tenant: { id: 't' }, userEmail: 'repinfaust@gmail.com' }), true);
});

// ---- Reset: owner's button, typed confirmation ----
const RESET_UI = '../../src/app/apps/stea/orbit/poc/ResetSandbox.js';
const nodes = (el) => (el && typeof el === 'object' ? [el, ...[el.props?.children].flat(Infinity).flatMap(nodes)] : []);

test('Reset button: rendered for the verified owner only', async () => {
  const { createElement } = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { default: ResetSandbox } = await import(RESET_UI);
  const html = (u) => renderToStaticMarkup(createElement(ResetSandbox, { user: u, onReset() {} }));
  assert.match(html({ email: 'repinfaust@gmail.com', emailVerified: true }), /Reset Sandbox/);
  for (const u of [null, { email: 'someone@example.test', emailVerified: true }, { email: 'repinfaust@gmail.com', emailVerified: false }]) assert.equal(html(u), '');
});

test('Reset needs RESET typed exactly before it can be submitted', async () => {
  const { ResetConfirm } = await import(RESET_UI);
  for (const [text, allowed] of [['', false], ['reset', false], ['RESET ', false], ['RESE', false], ['RESET', true]]) {
    let resets = 0;
    const form = ResetConfirm({ text, onText() {}, onCancel() {}, onConfirm() { resets += 1; } });
    const submit = nodes(form).find((n) => n.type === 'button' && n.props.type === 'submit');
    assert.equal(submit.props.disabled, !allowed, `"${text}"`);
    form.props.onSubmit({ preventDefault() {} }); // Enter submits the form even where the button is disabled
    assert.equal(resets, allowed ? 1 : 0, `"${text}"`);
  }
  const page = readFileSync('src/app/apps/stea/orbit/poc/page.js', 'utf8');
  assert.match(page, /<ResetSandbox /);
  assert.match(page, /confirm: 'RESET'/);
  assert.doesNotMatch(page, /onClick=\{resetSandbox\}/, 'no way round the confirmation');
});

// ---- The public demo is static and unaffected ----
test('the public page and its bundles sit outside every gate and make no Orbit API call', async () => {
  for (const path of ['/apps/stea/orbit', '/orbit', '/orbit/demo/credit/applied/manifest.json']) {
    assert.ok(!PROTECTED_ROUTES.some((r) => path === r.base || path.startsWith(`${r.base}/`)), path);
  }
  for (const f of ['page.js', 'CreditCase.js', 'CheckYourself.js', 'TrackedLink.js']) {
    assert.doesNotMatch(readFileSync(`src/app/apps/stea/orbit/${f}`, 'utf8'), /\/api\/|enforceGate|isOrbitOwner|useTenant/, f);
  }
  state.session = { authenticated: false };
  const { loadCreditBundle } = await import('../../src/lib/orbit/creditBundle.js');
  const { verifyPublicChain } = await import('../../src/lib/orbit/verifyPublic.js');
  const { scenarios } = await import('../../src/lib/orbit/creditCase.js');
  for (const [scenario] of scenarios) {
    const bundle = await loadCreditBundle(scenario, async (url) => {
      assert.ok(url.startsWith('/orbit/demo/credit/'), url);
      return { ok: true, json: async () => JSON.parse(readFileSync(`public${url}`, 'utf8')) };
    });
    for (const [orgId, events] of Object.entries(bundle.chains)) assert.equal((await verifyPublicChain(events, bundle.anchors[orgId])).ok, true, `${scenario} ${orgId}`);
  }
});
