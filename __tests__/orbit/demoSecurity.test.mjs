import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { state } from './fakes/state.mjs';
import { storedKeyFields } from '../../src/lib/orbit/orgKeys.js';
import { authenticateOrg } from '../../src/lib/orbit/orgAuth.js';

const route = (p) => import('../../src/app/api/orbit/' + p + '/route.js');
const req = (body) => ({
  json: async () => body, headers: { get: name => ({ 'X-Orbit-Org-Id': 'experian', 'X-Orbit-Api-Key': 'test' })[name] },
});
const org = { orgId: 'experian', ...storedKeyFields('test'), signingSecret: 'x'.repeat(64),
  keyExpiresAt: new Date(Date.now()+600000), isSandbox: true, signingKeyId: 'sandbox-v2' };
beforeEach(() => {
  state.reset();
  state.session = {authenticated:true,user:{uid:'user1',email:'repinfaust@gmail.com',emailVerified:true}};
  state.orgs = [org];
});

test('expired, malformed, revoked and retired sandbox keys fail closed', async () => {
  for (const extra of [{keyExpiresAt:new Date(0)}, {keyExpiresAt:'invalid'}, {keyExpiresAt:null},
    {keyRevokedAt:new Date()}, {signingKeyId:'org-experian-key-1'}]) {
    assert.equal((await authenticateOrg(req(),async()=>({...org,...extra}))).authenticated,false);
  }
  assert.equal((await authenticateOrg(req(),async()=>org)).authenticated,true);
});

for (const path of ['events','snapshots','verification/request']) {
  test(path + ' refuses writes outside the sandbox subject', async () => {
    const { POST } = await route(path);
    const result = await POST(req({userId:'other',orgId:'experian',claimId:'verified_kyc',
      eventType:'DATA_USED',purpose:'credit_check',scopes:['credit_score'],data:{example:true}}));
    assert.equal(result.status,403);
    assert.deepEqual(state.reads,[]);
  });
}

test('demo seeding never returns a signing secret or renews an existing key', async () => {
  const { POST } = await route('orgs');
  const seed = () => POST(req({orgId:'experian', displayName:'Agency A (Demo)'}));
  const existing = await seed();
  assert.equal(existing.status,200);
  assert.equal(state.upserts.length,0);
  state.orgs=[];
  const first = await seed();
  assert.equal(first.status,200);
  assert.ok(!JSON.stringify(first.body).includes(state.upserts[0].signingSecret));
  assert.match(first.body.org.apiKey,/^org_[a-f0-9]{32}$/);
  assert.notEqual((await seed()).body.org.apiKey, first.body.org.apiKey);
});

test('no embedded credentials or unqualified audit exports in the demo', () => {
  for (const file of ['src/app/apps/stea/orbit/poc/page.js','src/lib/orbit/handlers/orgs.js',
    'src/app/api/orbit/ai-act/ingest-logs/route.js','src/app/api/orbit/ai-act/generate-bundle/route.js']) {
    assert.doesNotMatch(readFileSync(file,'utf8'), /org_demo_|demo_secret_|demo_system_secret_|hashChainIntact|allEventsSigned/);
  }
});

test('only owner can update config or replace a demo key, prior events remain readable', async () => {
  const { POST, GET } = await route('orgs');
  const { signEvent, verifyEventSignature } = await import('../../src/lib/orbit/signatures.js');
  const { apiKeyMatches, eventSecret } = await import('../../src/lib/orbit/orgKeys.js');
  const event = { orgId: org.orgId, eventId:'example', signingKeyId:org.signingKeyId };
  event.signature = signEvent(event, org.signingSecret);
  const renew = () => POST(req({ orgId:org.orgId,displayName:'Demo',renew:true }));
  state.orgs.push({...org,orgId:'other'});
  const owner = state.session.user;
  state.session.user = {uid:'user2',email:'person@example.test',emailVerified:true};
  assert.equal((await POST(req({orgId:'other',displayName:'Renamed'}))).status,403);
  assert.equal((await renew()).status,403);
  assert.equal(state.upserts.length,0);
  state.session.user = owner;
  const result = await renew();
  assert.equal(result.status,200);
  const updated = {...org, ...state.upserts[0]};
  assert.equal(apiKeyMatches(updated,'test'), false);
  assert.equal(apiKeyMatches(updated,result.body.org.apiKey),true);
  assert.notEqual(updated.signingKeyId,org.signingKeyId);
  assert.ok(verifyEventSignature(event, eventSecret(updated,event)));
  state.orgs = [updated];
  const view = await GET({url:'https://x.test/api/orbit/orgs'});
  assert.doesNotMatch(JSON.stringify(view.body), /retiredSecrets|signingSecret|apiKey/);
  for (const secret of [org.signingSecret,updated.signingSecret]) {
    assert.ok(!JSON.stringify([view.body,result.body]).includes(secret));
  }
});

test('v1 writes reject caller metadata, inconsistent consent and supplied sandbox profiles', async () => {
  const body = { userId:'user_12345',orgId:'experian',eventType:'CONSENT_GRANTED',consentScope:'credit_score',consentStatus:'GRANTED' };
  const { POST } = await route('events');
  for (const more of [{consentStatus:'REVOKED'}, {blockIndex:9}, {extra:{value:1}}, {consentScope:{value:1}}]) {
    assert.equal((await POST(req({...body,...more}))).status,400);
  }
  const snapshot = await route('snapshots');
  assert.equal((await snapshot.POST(req({userId:body.userId,scopes:['credit_profile'],data:{name:'test'}}))).status,400);
  assert.equal((await snapshot.POST(req({userId:body.userId,scopes:['credit_profile']}))).status,200);
  assert.equal((await POST(req(body))).status,200);
  assert.equal((await POST(req({userId:body.userId,orgId:'experian',eventType:'DATA_USED',scopes:['credit_score'],purpose:'credit_check'}))).status,200);
  assert.ok(state.reads.some(([kind]) => kind === 'consent'));
});

test('AI demo refuses to ingest or generate without a configured system secret', async () => {
  const prior = process.env.ORBIT_SYSTEM_SECRET;
  try {
    delete process.env.ORBIT_SYSTEM_SECRET;
    for (const path of ['ingest-logs','generate-bundle']) {
      const { POST } = await route('ai-act/'+path);
      assert.equal((await POST(req({}))).status,503);
    }
  } finally {
    if (prior !== undefined) process.env.ORBIT_SYSTEM_SECRET = prior;
  }
});

test('lineage never infers approval or a model version from absent records', async () => {
  const { reconstructLineageFromLogs } = await import('../../src/lib/orbit/lineage.js');
  assert.deepEqual(reconstructLineageFromLogs([]).nodes,[]);
  const result = reconstructLineageFromLogs([{ type:'model_inference',entries:[{}, {status:'REJECTED'}] }]);
  assert.equal(result.nodes.find(n=>n.type==='model').version,null);
  assert.equal(result.nodes.find(n=>n.type==='decision').label,'Decision: REJECTED');
});

test('real session helper checks the verified workspace before write access', async () => {
  const { verifySession } = await import('../../src/lib/orbit/auth.js');
  const claims = { uid:'u',email:'person@example.test',email_verified:true };
  state.auth = { verifySessionCookie: async () => claims };
  const request = { ...req(), cookies:{get:() => ({value:'fixture'})} };
  assert.equal((await verifySession(request,'orbit')).status,403);
  state.memberships = [claims.email + '_FqhckqMaorJMAQ6B29mP'];
  assert.equal((await verifySession(request,'ai-act')).authenticated,true);
  assert.equal((await verifySession(request,'orbit')).status,403);
  state.memberships = [claims.email + '_l5nH79ZIiknHuqPT8YW7'];
  assert.equal((await verifySession(request,'orbit')).authenticated,true);
  claims.email_verified = false;
  assert.equal((await verifySession(request,'orbit')).status,403);
});
