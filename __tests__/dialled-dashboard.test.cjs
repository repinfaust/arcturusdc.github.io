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
}}).outputText)(api, () => ({}));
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
