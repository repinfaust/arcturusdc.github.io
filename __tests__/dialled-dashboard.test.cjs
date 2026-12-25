// node --test __tests__/dialled-dashboard.test.cjs
const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../src/lib/dialledDashboard.js'), 'utf8');
const api = {};
// Only pure exports and injected GA clients run here. Never load production credentials.
new Function('exports', 'require', ts.transpileModule(source, {compilerOptions:{
  module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022
}}).outputText)(api, name => name === 'node:crypto' ? require(name) : {});
const generatedAt='2026-12-17T12:00:00.000Z', recent='2026-12-16T00:00:00.000Z', old='2026-06-01T00:00:00.000Z';
function fixture(data={},ga4=null){
  return api.buildSnapshot({users:[{id:'u',createdAt:old}],bikes:[],rides:[],maintenanceTasks:[],
   maintenanceEntries:[],aiInsights:[],advisorHistory:[],feedback:[],stravaConnections:[],userFeatureFlags:[],...data},
  {generatedAt,ga4});
}
test('imports count as rides but never as deliberate activity',()=>{
 const s=fixture({rides:['health','strava'].map(source=>({ownerUid:'u',source,createdAt:recent}))});
 assert.equal(s.users[0].rides,2);
 assert.equal(s.users[0].lastActiveAt,null);
 assert.equal(s.onboarding.timeToFirstBike.never,1);
});
test('unknown bike dates survive separately, setup saves are visible',()=>{
 const s=fixture({bikes:[{ownerUid:'u',setupData:{updatedAt:recent,recommendedFrontPsi:22}}]});
 assert.equal(s.onboarding.timeToFirstBike.unknown,1);
 assert.equal(s.onboarding.pctNeverCreatedBike,0);
 assert.equal(s.users[0].lastActiveAt,recent);
 assert.equal(s.engagement.activity.free.active7d,1);
});
test('generic bike edits cannot prove use, and manual rides can',()=>{
 const bike={ownerUid:'u',createdAt:old,updatedAt:recent};
 assert.equal(fixture({bikes:[bike]}).users[0].lastActiveAt,old);
 assert.equal(fixture({rides:[{ownerUid:'u',source:'manual',createdAt:recent}]}).users[0].lastActiveAt,recent);
});
test('missing dimensions remain unknown and task completions stay separate',()=>{
 const s=fixture({}, {eventCounts:[{eventName:'maintenance_complete',lifetime:5,last30d:1}],
 shownByDueCountAndBike:['1','true','false','0','(not set)'].map(flag=>({hasActiveBike:api.parseBikeFlag(flag),dueCount:0,count:1}))});
 const f=s.maintenanceEngagementFunnel;
 assert.equal(f.dueCountBreakdown.unknown,1);
 assert.equal(f.dueCountBreakdown.noActiveBikeCount,2);
 assert.equal(f.stages.find(x=>x.stage==='completed').lifetime,5);
 assert.equal(f.stages.find(x=>x.stage==='logged').lifetime,0);
});
test('daily retention uses mature cohorts and leaves unreported rows distinct',async()=>{
 const result=await api.fetchRetention({runReport:async req=>{
   assert.equal(req.cohortSpec.cohorts.length,7);
   assert.equal(req.cohortSpec.cohortsRange.endOffset,30);
   return [{rows:[{dimensionValues:[{value:'day0'},{value:'0007'}],metricValues:[{value:'2'},{value:'8'}]}]}];
 }},'properties/example',new Date(generatedAt));
 assert.equal(result.end,'2026-11-14');
 assert.deepEqual(result.days[1],{day:7,active:2,total:8,reported:1});
 assert.equal(result.days[3].reported,0);
});
test('ask copy leaves out Strava and anything worked out from it',()=>{
 const raw={users:[{id:'u',createdAt:old,stravaConnected:true}],bikes:[],aiInsights:[],advisorHistory:[],feedback:[],maintenanceEntries:[],
  rides:[{ownerUid:'u',source:'strava',createdAt:recent},{ownerUid:'u',source:'health',createdAt:old},{ownerUid:'u',source:'manual',stravaActivityId:'9',createdAt:recent}],
  maintenanceTasks:[{ownerUid:'u',triggerType:'hours',isDue:true},{ownerUid:'u',triggerType:'calendar',isDue:true}],
  stravaConnections:[{id:'u'}],userFeatureFlags:[]};
 const ga4={eventCounts:[{eventName:'strava_connect_success',lifetime:3},{eventName:'bike_created',lifetime:2}],
  shownByDueCountAndBike:[{hasActiveBike:true,dueCount:4,count:1}]};
 const before=JSON.stringify(ga4);
 const s=api.buildAskSnapshot(raw,{generatedAt,ga4,actorEmail:'someone@example.com'});
 assert.doesNotMatch(JSON.stringify(s),/strava|dueCount|example\.com/i);
 assert.equal(s.totals.totalRides,1);
 assert.equal(s.users[0].rides,1);
 assert.equal(s.users[0].lastRideAt,old);
 assert.equal(s.users[0].maintenanceDue,1);
 assert.deepEqual(s.ga4.eventCounts.map(e=>e.eventName),['bike_created']);
 assert.equal(JSON.stringify(ga4),before);
 assert.doesNotMatch(api.ASK_METRIC_DEFINITIONS,/strava/i);
});

test('rider and Ask snapshots exclude reviewed accounts and their activity, keeping comped riders', () => {
  const users = [
    {id:'owner',internalType:'founder'}, {id:'device',internalType:'device_test'},
    {id:'lab',email:'one@cloudtestlabaccounts.com'}, {id:'alias',email:'RepinFaust+ios@example.org'},
    {id:'test',email:'arcturustester1@example.org'}, {id:'other',email:'WodExists@example.org'},
    {id:'real',internalType:'friendly',email:'rider.12345@gmail.com',subscription:{store:'promotional',isPremium:true}},
    {id:'sparse'}, {id:'more', email:'arcturustester10@example.org'},
  ].map(user => ({createdAt:old,...user}));
  const owned = users.map(({id})=>({ownerUid:id,createdAt:recent}));
  const raw={users,bikes:owned,rides:owned,maintenanceEntries:owned,maintenanceTasks:owned,aiInsights:owned,
    advisorHistory:owned,feedback:users.map(({id})=>({uid:id})),stravaConnections:[],userFeatureFlags:[]};
  const ga4={eventCounts:[{eventName:'profile_create_failed',last30d:4,lifetime:4}]};
  const history=[{date:'2026-12-15',users:[{uid:'owner',isPremium:true},{uid:'real',isPremium:false}]}];
  for(const build of [api.buildSnapshot,api.buildAskSnapshot]){
    const snap=build(raw,{generatedAt,ga4,history});
    assert.deepEqual(snap.users.map(row=>row.uid).sort(),['more','real','sparse']);
    assert.equal(snap.excludedProfiles,6);
    assert.equal(snap.totals.premiumUsers,1);
    assert.equal(snap.totals.totalRides,3);
    assert.equal(snap.totals.bikeProfiles,3);
    assert.equal(snap.totals.feedbackCount,3);
    assert.equal(snap.totals.aiConversations,6);
    assert.equal(snap.funnel[0].count,3);
    assert.deepEqual(snap.trends.premiumVsFree[0],{date:'2026-12-15',registeredUsers:1,premiumUsers:0,freeUsers:1});
    assert.equal(snap.ga4.eventCounts[0].last30d,4);
    assert.doesNotMatch(JSON.stringify(snap),/example\.org|gmail\.com|cloudtestlabaccounts/);
  }
  assert.equal(raw.users.length,9);
});
