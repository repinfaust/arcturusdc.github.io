import { createHash } from 'node:crypto';
import { BetaAnalyticsDataClient } from '@google-analytics/data';

import { getDialledMtbAdmin } from '@/lib/dialledMtbAdmin';

const SNAPSHOT_COLLECTION = 'dashboardSnapshots';
const ASK_SNAPSHOT_DOC = 'latestForAsk';
const SNAPSHOT_SCHEMA_VERSION = 3;
const GA4_LAUNCH_DATE = '2026-05-01';
const DAY_MS = 24 * 60 * 60 * 1000;

const FUNNEL_STAGES = [
  { stage: 'registered', label: 'Registered' },
  { stage: 'bikeCreated', label: 'Bike Created' },
  { stage: 'setupComplete', label: 'Setup Complete' },
  { stage: 'stravaConnected', label: 'Strava Connected' },
  { stage: 'premium', label: 'Premium' },
  { stage: 'rideLogged', label: 'Ride Logged' },
  { stage: 'maintenance', label: 'Maintenance' },
];

// D-153 (mtb repo): the three new home/maintenance GA4 events, in funnel order.
// Event counts only — dueCount/hasActiveBike/navSource are logged as GA4 event
// params but are NOT queryable via the Data API until registered as GA4
// custom dimensions (a manual GA4 Admin step, not done yet). Until then this
// answers "where in shown -> tapped -> viewed -> logged do users drop off"
// but not the finer per-value breakdowns. Note: the arrival-context param is
// named navSource, not "source" — GA4 already has a built-in traffic-source
// dimension called source (session/user-scoped, from UTM/referrer), and
// reusing that name for our own event param would create exactly the kind
// of same-name-different-thing ambiguity that leads to the wrong dimension
// being queried or read in reports.
const MAINTENANCE_FUNNEL_EVENTS = [
  { stage: 'shown', eventName: 'home_due_tasks_card_shown', label: 'Home loads (including no bike)' },
  { stage: 'visible', eventName: 'home_maintenance_card_visible', label: 'Card visible (new builds)' },
  { stage: 'completed', eventName: 'maintenance_complete', label: 'Individual tasks completed' },
  { stage: 'tapped', eventName: 'home_due_tasks_card_tapped', label: 'Card tapped' },
  { stage: 'viewed', eventName: 'maintenance_tab_viewed', label: 'Maintenance tab viewed' },
  { stage: 'logged', eventName: ['maintenance_create', 'service_logged'], label: 'Maintenance logged' },
];

// dueCount arrives as GA4 rows already grouped by (dueCount, hasActiveBike) pair
// counts — fold into: bucketed due-count histogram (active-bike shown events
// only, since a due count is meaningless without a bike) + a single
// noActiveBike total (bike-less shown events, regardless of the dueCount value
// GA4 happens to log for them).
function buildDueCountBreakdown(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { available: false, buckets: [], noActiveBikeCount: 0, totalShown: 0 };
  }
  let noActiveBikeCount = 0;
  let unknown = 0;
  let totalShown = 0;
  const withBike = new Map();
  for (const row of rows) {
    totalShown += row.count;
    if (row.hasActiveBike == null || (row.hasActiveBike && !Number.isFinite(row.dueCount))) {
      unknown += row.count;
      continue;
    }
    if (!row.hasActiveBike) {
      noActiveBikeCount += row.count;
      continue;
    }
    const bucketKey = row.dueCount === 0 ? '0' : row.dueCount <= 2 ? '1-2' : row.dueCount <= 5 ? '3-5' : '6+';
    withBike.set(bucketKey, (withBike.get(bucketKey) || 0) + row.count);
  }
  const bucketOrder = ['0', '1-2', '3-5', '6+'];
  const buckets = bucketOrder
    .filter((key) => withBike.has(key))
    .map((key) => ({ label: key === '0' ? '0 due' : `${key} due`, count: withBike.get(key) }));
  if (unknown) buckets.push({ label: 'Unknown / missing dimensions', count: unknown });
  if (noActiveBikeCount) buckets.push({ label: 'No active bike', count: noActiveBikeCount });
  return { available: true, buckets, noActiveBikeCount, unknown, totalShown };
}

function buildNavSourceBreakdown(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { available: false, sources: [], total: 0 };
  }
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const sources = rows
    .map((row) => ({ navSource: row.navSource, count: row.count }))
    .sort((a, b) => b.count - a.count);
  return { available: true, sources, total };
}

function buildMaintenanceEngagementFunnel(ga4) {
  if (!ga4 || ga4.error || !Array.isArray(ga4.eventCounts)) {
    return {
      available: false,
      reason: ga4?.error || 'GA4 metrics were not fetched.',
      stages: [],
      dueCountBreakdown: { available: false, buckets: [], noActiveBikeCount: 0, totalShown: 0 },
      navSourceBreakdown: { available: false, sources: [], total: 0 },
    };
  }
  const countsByName = new Map(ga4.eventCounts.map((row) => [row.eventName, row]));
  const sumCounts = (names, key) =>
    (Array.isArray(names) ? names : [names]).reduce((total, name) => total + (countsByName.get(name)?.[key] || 0), 0);

  const stages = MAINTENANCE_FUNNEL_EVENTS.map(({ stage, eventName, label }) => ({
    stage,
    label,
    lifetime: sumCounts(eventName, 'lifetime'),
    last30d: sumCounts(eventName, 'last30d'),
  }));

  return {
    available: true,
    stages,
    dueCountBreakdown: buildDueCountBreakdown(ga4.shownByDueCountAndBike),
    navSourceBreakdown: buildNavSourceBreakdown(ga4.viewedByNavSource),
  };
}

export const METRIC_DEFINITIONS = `
- registeredUsers: count of user profile documents. Schema 3 removes known internal and reviewed test profiles and their records from rider metrics. GA4 remains aggregate and can include test traffic. Profile lookup and create failures are attempts, not unique sign-ups.
- premiumUsers: users whose RevenueCat-mirrored subscription.isPremium is true right now (churned users count as free).
- bikeProfiles: bikes not archived; bikeProfilesArchived counted separately.
- Funnel stages (distinct users, not sequential-gated): registered; bikeCreated = owns >=1 bike (incl. archived); setupComplete = >=1 bike with numeric recommended front pressure (same baseline rule as the app checklist); stravaConnected = Strava OAuth connection exists; premium; rideLogged = >=1 ride document; maintenance = >=1 logged service event (a completed/recorded service, not an auto-generated schedule task).
- aiConversations: AI advisor/insight exchanges (aiInsights docs + advisor chat history docs).
- Schema 2 and later lastActiveAt is a recorded-action proxy using manual ride creation, bike creation, latest saved setup, recorded service entries and AI. Imported rides and generic updatedAt never prove a visit. Earlier snapshots included imported rides. No timestamp is not evidence of inactivity.
- active7d / active30d count accounts with these timestamps in the rolling window. events30d counts the available timestamps, not full edit history. GA4 retention is separate and consent-dependent.
- daysToFirstBike: whole days between user signup and their earliest bike creation.
- ga4 section: aggregate Google Analytics data (sessions, active users, event counts). It cannot be split by free vs premium.
- ga4.countryActiveUsers: lifetime GA4 active-user observations grouped by country. The client merges duplicate country labels and normalizes the rows into a 100% distribution; it must not present these observations as registered-rider counts. Country is aggregate analytics geography, not a Firestore profile field; anonymous/pre-registration activity is included, the same person may count in more than one country over the period, analytics-consent/thresholding applies, and internal accounts cannot be removed because GA4 is not joined to Firebase users. City is deliberately not queried or reported.
- trends.registrations: cumulative registered users over time, derived from each user's createdAt (accurate for the full lifetime).
- trends.premiumVsFree: daily registered/premium/free counts taken from stored daily dashboard snapshots. Premium start dates are not recorded anywhere, so this history only exists from the first stored snapshot onward and grows one point per day. Never extrapolate premium status backwards.
- trends.bikeAdoption: cumulative % of *currently free* users with >=1 bike over time, derived from each user's own createdAt/firstBikeAt (only known bike dates contribute to the numerator). Scoped to today's free users only — anyone who is premium today is excluded from this line entirely, even for dates before they upgraded, so upgrading never causes the line to drop.
- distributions section: how bikes/rides/maintenanceEntries/aiConversations counts are spread across all riders (bucketed histograms + min/median/mean/p90/max), independent of free vs premium. Shows whether usage is concentrated in a few power users or spread evenly.
- onboarding.bikesCreatedLast30d: platform-wide count of users whose first bike was created in the last 30 days. Used alongside GA4's empty_garage_prompt_shown/_dismissed/_cta_tapped events as a correlational read on the home-screen empty-garage prompt — GA4 events cannot be joined to individual users here, so this is not per-tapper attribution.
- maintenanceEngagementFunnel contains independent GA4 counts. Legacy shown events count Home loads, not visibility. Single task completions differ from service history entries. Unknown dimensions and nav sources cannot be attributed. Never infer a conversion rate from these totals.
`.trim();

// What the dashboard's "ask" may send to OpenAI. Strava's API Policy (5.3) bans its data, and
// anything worked out from it, from AI prompts (D-SITE-116).
export const ASK_METRIC_DEFINITIONS = METRIC_DEFINITIONS
  .replace(' stravaConnected = Strava OAuth connection exists;', '')
  .replace(/^- maintenanceEngagementFunnel.*$/m, '- maintenanceDue counts only jobs due by date.');

const mentionsStrava = (value) => /strava/i.test(String(value));

function withoutStrava(value) {
  if (Array.isArray(value)) {
    return value
      .filter((item) => !(item && typeof item === 'object' ? Object.values(item) : [item])
        .some((field) => typeof field === 'string' && mentionsStrava(field)))
      .map(withoutStrava);
  }
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value).filter(([key]) => !mentionsStrava(key)).map(([key, item]) => [key, withoutStrava(item)]),
  );
}

/** Built from data with Strava taken out first, so no total can include it. */
export function buildAskSnapshot(raw, options) {
  const snapshot = buildSnapshot({
    ...raw,
    rides: raw.rides.filter((ride) => normalizeRideSource(ride.source) !== 'strava' && !ride.stravaActivityId),
    stravaConnections: [],
    users: raw.users.map((user) => ({ ...user, stravaConnected: false })),
    // Jobs due by rides, hours or distance are worked out from totals that include Strava rides.
    maintenanceTasks: raw.maintenanceTasks.map((task) => ({ ...task, isDue: task.triggerType === 'calendar' && task.isDue === true })),
  }, options);
  delete snapshot.actorEmail;
  // The app reports these with the rider's due count, which has the same problem.
  delete snapshot.maintenanceEngagementFunnel;
  if (snapshot.ga4.shownByDueCountAndBike) {
    const { shownByDueCountAndBike, ...ga4 } = snapshot.ga4;
    snapshot.ga4 = ga4;
  }
  return withoutStrava(snapshot);
}

function toIso(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
  }
  if (typeof value === 'object' && typeof value._seconds === 'number') {
    return new Date(value._seconds * 1000).toISOString();
  }
  return null;
}

function maxIso(...values) {
  const valid = values.filter(Boolean).sort();
  return valid.length ? valid[valid.length - 1] : null;
}

function minIso(...values) {
  const valid = values.filter(Boolean).sort();
  return valid.length ? valid[0] : null;
}

function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function bucketDistribution(values, buckets) {
  const counts = buckets.map(() => 0);
  for (const value of values) {
    const index = buckets.findIndex((bucket) => value >= bucket.min && value <= bucket.max);
    counts[index === -1 ? buckets.length - 1 : index] += 1;
  }
  return buckets.map((bucket, index) => ({ label: bucket.label, count: counts[index] }));
}

function distributionSummary(values) {
  if (!values.length) return { min: 0, max: 0, median: 0, mean: 0, p90: 0 };
  const sorted = [...values].sort((a, b) => a - b);
  const sum = sorted.reduce((total, value) => total + value, 0);
  const p90Index = Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.9) - 1);
  return {
    min: sorted[0],
    max: sorted[sorted.length - 1],
    median: median(sorted),
    mean: Math.round((sum / sorted.length) * 10) / 10,
    p90: sorted[p90Index],
  };
}

function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

function isoWeekStart(isoDate) {
  const date = new Date(isoDate);
  const day = (date.getUTCDay() + 6) % 7; // Monday = 0
  const monday = new Date(date.getTime() - day * DAY_MS);
  return monday.toISOString().slice(0, 10);
}

function normalizeRideSource(source) {
  const value = String(source || '').toLowerCase();
  if (value.includes('strava')) return 'strava';
  if (value.includes('health')) return 'health';
  return 'manual';
}

function mapDocs(snapshot) {
  return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
}

async function fetchFirestoreSource(db) {
  const [
    users,
    bikes,
    rides,
    maintenanceEntries,
    maintenanceTasks,
    stravaConnections,
    aiInsights,
    feedback,
    userFeatureFlags,
    advisorHistorySnap,
    serviceEvents,
  ] = await Promise.all([
    db.collection('users').get(),
    db.collection('bikes').get(),
    db.collection('rides').get(),
    db.collection('maintenanceEntries').get(),
    db.collection('maintenanceTasks').get(),
    db.collection('stravaConnections').get(),
    db.collection('aiInsights').get(),
    db.collection('feedback').get(),
    db.collection('userFeatureFlags').get(),
    db.collectionGroup('advisorHistory').get(),
    // Completed services live at bikes/{bikeId}/serviceEvents; the top-level
    // maintenanceEntries collection is empty in production but kept in the union.
    db.collectionGroup('serviceEvents').get(),
  ]);

  return {
    users: mapDocs(users),
    bikes: mapDocs(bikes),
    rides: mapDocs(rides),
    maintenanceEntries: [...mapDocs(maintenanceEntries), ...mapDocs(serviceEvents)],
    maintenanceTasks: mapDocs(maintenanceTasks),
    stravaConnections: mapDocs(stravaConnections),
    aiInsights: mapDocs(aiInsights),
    feedback: mapDocs(feedback),
    userFeatureFlags: mapDocs(userFeatureFlags),
    advisorHistory: advisorHistorySnap.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
      ownerUid: doc.ref.parent.parent?.id || null,
    })),
  };
}

function groupByOwner(items, ownerKey = 'ownerUid') {
  const map = new Map();
  for (const item of items) {
    const uid = item[ownerKey];
    if (!uid) continue;
    if (!map.has(uid)) map.set(uid, []);
    map.get(uid).push(item);
  }
  return map;
}

// D-SITE-119. These are exact SHA-256 fingerprints of the eight accounts reviewed
// on 25 Dec and the sparse QA profile. Never infer review status from Gmail syntax,
// provider, subscription, missing data, or timing. Keep these out of client bundles.
const reviewedTestIds = new Set([
  '2d04ce1c9382df8f31c5d5188d32ea961a2d5194cb82f40c70f51e97e8f366c8',
  '97930641edce2037e625a09f905cf37fe658e45cc8e3e27faee432b5ead19bd0',
  '54d90ec8fd2333973a8230c8eec362d9e6475bd13e736568774ebe51db099d7b',
  '30a16b4807f392536c2df903fe718c804ef6581bc5bb0b34dfa5f23e50714b95',
  'd3bf5c1104dd2c292f0e59df006061d72809a7f775f2168a0b3593ba5056e17e',
  '969fea4e3ac3b109c84cf720f2f055bb5934fce0366861051acd01bd726ff72e',
  'd45481c8dbc9fccc4653364a4bf0c00d740cb7bde10c9fdb8d0f29ed25f1c50e',
  'b3b5e89a748bd27200011e2bbfe839174e2f17645fb92a4ec31e425920c6b4e6',
  '1f48c06124bca68d7cade9fe6fba762237a6f24da6fd5c261b1395bca4600533',
]);

function reviewedId(uid) {
  return typeof uid === 'string' && reviewedTestIds.has(createHash('sha256').update(uid).digest('hex'));
}

export function isDashboardTestAccount(uid, profile) {
  if (profile.internalType === 'founder' || profile.internalType === 'device_test' || reviewedId(uid)) return true;
  const email = typeof profile.email === 'string' ? profile.email.trim().toLowerCase() : '';
  const [alias] = email.split(/[+@]/);
  return email.endsWith('@cloudtestlabaccounts.com') || email.includes('repinfaust') ||
    alias === 'arcturustester1' || alias === 'wodexists';
}

// Recount each stored day's actual plan mix. Never apply today's plan to an older day.
function planHistory(history, excluded) {
  const known = new Map();
  return history.flatMap(({ date, users, registeredUsers }) => {
    if (!Array.isArray(users) || (registeredUsers != null && users.length !== registeredUsers) ||
        users.some(row => !row.uid || typeof row.isPremium !== 'boolean')) return [];
    const riders = users.filter(({ uid }) => {
      if (!known.has(uid)) known.set(uid, excluded.has(uid) || reviewedId(uid));
      return !known.get(uid);
    });
    const premiumUsers = riders.filter(row => row.isPremium).length;
    return [{ date, registeredUsers: riders.length, premiumUsers, freeUsers: riders.length - premiumUsers }];
  });
}

export function buildSnapshot(source, { generatedAt = new Date().toISOString(), trigger = 'manual', actorEmail = null, ga4 = null, history = [] } = {}) {
  const now = new Date(generatedAt).getTime();
  const cutoff7d = new Date(now - 7 * DAY_MS).toISOString();
  const cutoff30d = new Date(now - 30 * DAY_MS).toISOString();

  const excluded = new Set(source.users.filter(user => isDashboardTestAccount(user.id, user)).map(user => user.id));
  const users = source.users.filter(user => !excluded.has(user.id));
  const riderIds = new Set(users.map(user => user.id));
  const owned = item => riderIds.has(item.ownerUid);
  const raw = {
    users,
    bikes: source.bikes.filter(owned),
    rides: source.rides.filter(owned),
    maintenanceEntries: source.maintenanceEntries.filter(owned),
    maintenanceTasks: source.maintenanceTasks.filter(owned),
    aiInsights: source.aiInsights.filter(owned),
    advisorHistory: source.advisorHistory.filter(owned),
    feedback: source.feedback.filter(item => riderIds.has(item.uid || item.ownerUid)),
    stravaConnections: source.stravaConnections.filter(item => riderIds.has(item.id)),
    userFeatureFlags: source.userFeatureFlags.filter(item => riderIds.has(item.id)),
  };
  const bikesByOwner = groupByOwner(raw.bikes);
  const ridesByOwner = groupByOwner(raw.rides);
  const maintenanceByOwner = groupByOwner(raw.maintenanceEntries);
  const tasksByOwner = groupByOwner(raw.maintenanceTasks);
  const aiByOwner = groupByOwner(raw.aiInsights);
  const advisorByOwner = groupByOwner(raw.advisorHistory);
  const feedbackByOwner = groupByOwner(
    raw.feedback.map((item) => ({ ...item, ownerUid: item.uid || item.ownerUid || null })),
  );
  const stravaUids = new Set(raw.stravaConnections.map((doc) => doc.id));
  const flagsByUid = new Map(raw.userFeatureFlags.map((doc) => [doc.id, doc]));

  const userRows = raw.users.map((userDoc) => {
    const uid = userDoc.id;
    const createdAt = toIso(userDoc.createdAt);
    const isPremium = userDoc.subscription?.isPremium === true;

    const bikes = bikesByOwner.get(uid) || [];
    const rides = ridesByOwner.get(uid) || [];
    const maintenance = maintenanceByOwner.get(uid) || [];
    const tasks = tasksByOwner.get(uid) || [];
    const ai = [...(aiByOwner.get(uid) || []), ...(advisorByOwner.get(uid) || [])];
    const feedbackItems = feedbackByOwner.get(uid) || [];

    const ridesBySource = { manual: 0, strava: 0, health: 0 };
    for (const ride of rides) ridesBySource[normalizeRideSource(ride.source)] += 1;

    const bikeCreatedTimes = bikes.map((bike) => toIso(bike.createdAt)).filter(Boolean);
    const firstBikeAt = minIso(...bikeCreatedTimes);
    const lastRideAt = maxIso(...rides.map((ride) => toIso(ride.createdAt)));
    const lastAiAt = maxIso(...ai.map((item) => toIso(item.createdAt)));

    // Task completion updates a mutable counter, not necessarily a service-history entry.
    // Keep its latest known date separate: historical service dates are not visit dates.
    const lastServiceDate = maxIso(...tasks.map(task => toIso(task.lastServicedAt)));
    const actionTimes = [
      ...bikeCreatedTimes,
      ...bikes.map(b => toIso(b.setupData?.updatedAt)),
      ...rides.filter(r => r.source === 'manual').map(r => toIso(r.createdAt)),
      ...ai.map(a => toIso(a.createdAt)), ...maintenance.map(m => toIso(m.createdAt)),
    ].filter(time => time && time <= generatedAt);
    const lastActiveAt = maxIso(...actionTimes);

    let daysToFirstBike = null;
    if (createdAt && firstBikeAt && firstBikeAt >= createdAt && bikeCreatedTimes.length === bikes.length) {
      daysToFirstBike = Math.max(0, Math.floor((new Date(firstBikeAt) - new Date(createdAt)) / DAY_MS));
    }

    const events30d = new Set(actionTimes.filter(time => time >= cutoff30d)).size;

    const flagsDoc = flagsByUid.get(uid) || {};
    const labsFlags = Object.entries(flagsDoc)
      .filter(([key, value]) => key !== 'id' && value === true)
      .map(([key]) => key);

    return {
      uid,
      createdAt,
      isPremium,
      bikes: bikes.length,
      bikesArchived: bikes.filter((bike) => bike.isArchived === true).length,
      bikesWithSetup: bikes.filter((bike) => Number.isFinite(bike.setupData?.recommendedFrontPsi)).length,
      rides: rides.length,
      ridesBySource,
      lastRideAt,
      maintenanceEntries: maintenance.length,
      lastServiceDate,
      maintenanceDue: tasks.filter((task) => task.isDue === true).length,
      stravaConnected: stravaUids.has(uid) || userDoc.stravaConnected === true,
      aiConversations: ai.length,
      lastAiAt,
      feedback: feedbackItems.length,
      labsFlags,
      firstBikeAt: daysToFirstBike == null ? null : firstBikeAt,
      daysToFirstBike,
      lastActiveAt,
      events30d,
    };
  });

  const premiumRows = userRows.filter((row) => row.isPremium);
  const freeRows = userRows.filter((row) => !row.isPremium);

  const totals = {
    registeredUsers: userRows.length,
    premiumUsers: premiumRows.length,
    freeUsers: freeRows.length,
    bikeProfiles: raw.bikes.filter((bike) => bike.isArchived !== true).length,
    bikeProfilesArchived: raw.bikes.filter((bike) => bike.isArchived === true).length,
    totalRides: raw.rides.length,
    ridesBySource: raw.rides.reduce(
      (acc, ride) => {
        acc[normalizeRideSource(ride.source)] += 1;
        return acc;
      },
      { manual: 0, strava: 0, health: 0 },
    ),
    stravaConnectedUsers: userRows.filter((row) => row.stravaConnected).length,
    usersWithMaintenanceActivity: userRows.filter((row) => row.maintenanceEntries > 0).length,
    usersWithMaintenanceDue: userRows.filter((row) => row.maintenanceDue > 0).length,
    aiConversations: raw.aiInsights.length + raw.advisorHistory.length,
    usersWithAi: userRows.filter((row) => row.aiConversations > 0).length,
    feedbackCount: raw.feedback.length,
  };

  const stageTest = {
    registered: () => true,
    bikeCreated: (row) => row.bikes > 0,
    setupComplete: (row) => row.bikesWithSetup > 0,
    stravaConnected: (row) => row.stravaConnected,
    premium: (row) => row.isPremium,
    rideLogged: (row) => row.rides > 0,
    maintenance: (row) => row.maintenanceEntries > 0,
  };

  const funnel = FUNNEL_STAGES.map(({ stage, label }) => ({
    stage,
    label,
    count: userRows.filter(stageTest[stage]).length,
  }));

  const featureTests = [
    { feature: 'bikeCreated', label: 'Bike created', test: (row) => row.bikes > 0, events: (row) => row.bikes },
    { feature: 'setupCompleted', label: 'Setup completed', test: (row) => row.bikesWithSetup > 0, events: (row) => row.bikesWithSetup },
    { feature: 'rideLoggedManual', label: 'Rides — manual', test: (row) => row.ridesBySource.manual > 0, events: (row) => row.ridesBySource.manual },
    { feature: 'rideLoggedStrava', label: 'Rides — Strava', test: (row) => row.ridesBySource.strava > 0, events: (row) => row.ridesBySource.strava },
    { feature: 'rideLoggedHealth', label: 'Rides — Health', test: (row) => row.ridesBySource.health > 0, events: (row) => row.ridesBySource.health },
    { feature: 'stravaConnected', label: 'Strava connected', test: (row) => row.stravaConnected, events: (row) => (row.stravaConnected ? 1 : 0) },
    { feature: 'serviceDate', label: 'Service date on record (accounts)', test: row => !!row.lastServiceDate, events: row => Number(!!row.lastServiceDate) },
    { feature: 'maintenanceLogged', label: 'Maintenance logged', test: (row) => row.maintenanceEntries > 0, events: (row) => row.maintenanceEntries },
    { feature: 'aiAdvisorUsed', label: 'AI advisor used', test: (row) => row.aiConversations > 0, events: (row) => row.aiConversations },
    { feature: 'feedbackSent', label: 'Feedback sent', test: (row) => row.feedback > 0, events: (row) => row.feedback },
    { feature: 'labsFlagEnabled', label: 'Labs feature enabled', test: (row) => row.labsFlags.length > 0, events: (row) => row.labsFlags.length },
  ];

  function segmentStats(rows, { test, events }) {
    const using = rows.filter(test);
    return {
      users: using.length,
      events: rows.reduce((sum, row) => sum + events(row), 0),
      pctOfSegment: pct(using.length, rows.length),
    };
  }

  const featureMatrix = featureTests.map(({ feature, label, test, events }) => ({
    feature,
    label,
    free: segmentStats(freeRows, { test, events }),
    premium: segmentStats(premiumRows, { test, events }),
  }));

  function activityStats(rows) {
    const active30 = rows.filter((row) => row.lastActiveAt && row.lastActiveAt >= cutoff30d);
    const totalEvents30d = active30.reduce((sum, row) => sum + row.events30d, 0);
    return {
      active7d: rows.filter((row) => row.lastActiveAt && row.lastActiveAt >= cutoff7d).length,
      active30d: active30.length,
      neverActive: rows.filter((row) => !row.lastActiveAt).length,
      avgEventsPerActive30d: active30.length ? Math.round((totalEvents30d / active30.length) * 10) / 10 : 0,
    };
  }

  const timeToFirstBike = { sameDay: 0, d1to3: 0, d4to7: 0, d8plus: 0, never: 0, unknown: 0 };
  const daysToBikeValues = [];
  for (const row of userRows) {
    if (row.daysToFirstBike == null) {
      if (row.bikes > 0) timeToFirstBike.unknown += 1;
      else timeToFirstBike.never += 1;
      continue;
    }
    daysToBikeValues.push(row.daysToFirstBike);
    if (row.daysToFirstBike === 0) timeToFirstBike.sameDay += 1;
    else if (row.daysToFirstBike <= 3) timeToFirstBike.d1to3 += 1;
    else if (row.daysToFirstBike <= 7) timeToFirstBike.d4to7 += 1;
    else timeToFirstBike.d8plus += 1;
  }

  const cohortMap = new Map();
  for (const row of userRows) {
    if (!row.createdAt) continue;
    const weekStart = isoWeekStart(row.createdAt);
    if (!cohortMap.has(weekStart)) {
      cohortMap.set(weekStart, {
        weekStart,
        registered: 0,
        bikeCreated: 0,
        setupComplete: 0,
        stravaConnected: 0,
        premium: 0,
        rideLogged: 0,
      });
    }
    const cohort = cohortMap.get(weekStart);
    cohort.registered += 1;
    if (row.bikes > 0) cohort.bikeCreated += 1;
    if (row.bikesWithSetup > 0) cohort.setupComplete += 1;
    if (row.stravaConnected) cohort.stravaConnected += 1;
    if (row.isPremium) cohort.premium += 1;
    if (row.rides > 0) cohort.rideLogged += 1;
  }
  const weeklyCohorts = [...cohortMap.values()].sort((a, b) => a.weekStart.localeCompare(b.weekStart));

  const recentRegistrantsWithoutBike = userRows
    .filter((row) => row.bikes === 0 && row.createdAt && row.createdAt >= cutoff30d)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((row) => ({
      uid: row.uid,
      createdAt: row.createdAt,
      daysSinceSignup: Math.floor((now - new Date(row.createdAt).getTime()) / DAY_MS),
      stravaConnected: row.stravaConnected,
      aiUsed: row.aiConversations > 0,
    }));

  // Platform-wide count, not per-tapper attribution — GA4 events can't be joined to
  // individual users here (same limitation as the premium/free trend), so this is
  // shown alongside the empty-garage prompt funnel as a correlational signal only.
  const bikesCreatedLast30d = userRows.filter((row) => row.firstBikeAt && row.firstBikeAt >= cutoff30d).length;

  const BIKE_BUCKETS = [
    { label: '0', min: 0, max: 0 },
    { label: '1', min: 1, max: 1 },
    { label: '2', min: 2, max: 2 },
    { label: '3+', min: 3, max: Infinity },
  ];
  const RIDE_BUCKETS = [
    { label: '0', min: 0, max: 0 },
    { label: '1-2', min: 1, max: 2 },
    { label: '3-5', min: 3, max: 5 },
    { label: '6-15', min: 6, max: 15 },
    { label: '16+', min: 16, max: Infinity },
  ];
  const MAINTENANCE_BUCKETS = [
    { label: '0', min: 0, max: 0 },
    { label: '1-2', min: 1, max: 2 },
    { label: '3-5', min: 3, max: 5 },
    { label: '6+', min: 6, max: Infinity },
  ];
  const AI_BUCKETS = [
    { label: '0', min: 0, max: 0 },
    { label: '1-2', min: 1, max: 2 },
    { label: '3-5', min: 3, max: 5 },
    { label: '6+', min: 6, max: Infinity },
  ];

  const distributions = {
    bikes: {
      buckets: bucketDistribution(userRows.map((row) => row.bikes), BIKE_BUCKETS),
      summary: distributionSummary(userRows.map((row) => row.bikes)),
    },
    rides: {
      buckets: bucketDistribution(userRows.map((row) => row.rides), RIDE_BUCKETS),
      summary: distributionSummary(userRows.map((row) => row.rides)),
    },
    maintenanceEntries: {
      buckets: bucketDistribution(userRows.map((row) => row.maintenanceEntries), MAINTENANCE_BUCKETS),
      summary: distributionSummary(userRows.map((row) => row.maintenanceEntries)),
    },
    aiConversations: {
      buckets: bucketDistribution(userRows.map((row) => row.aiConversations), AI_BUCKETS),
      summary: distributionSummary(userRows.map((row) => row.aiConversations)),
    },
  };

  const dayKey = generatedAt.slice(0, 10);
  const registrations = [];
  for (const date of userRows.map((row) => row.createdAt).filter(Boolean).map((iso) => iso.slice(0, 10)).sort()) {
    const last = registrations[registrations.length - 1];
    if (last && last.date === date) last.count += 1;
    else registrations.push({ date, count: (last?.count || 0) + 1 });
  }
  const lastRegistration = registrations[registrations.length - 1];
  if (lastRegistration && lastRegistration.date < dayKey) {
    registrations.push({ date: dayKey, count: lastRegistration.count });
  }

  // Bike adoption is derived from each user's own createdAt/firstBikeAt, so unlike
  // premium status this history is accurate for the full lifetime (no snapshot backfill needed).
  // Scoped to users who are free as of today: a user who started free, added a bike, then
  // upgraded is excluded from this line entirely going forward (we only know current plan),
  // rather than being folded into a "premium" line retroactively or dropping the line's numerator.
  const bikeAdoptionEvents = freeRows
    .map((row) => ({ registeredAt: row.createdAt, bikeAt: row.firstBikeAt }))
    .filter((row) => row.registeredAt)
    .sort((a, b) => a.registeredAt.localeCompare(b.registeredAt));
  const bikeAdoption = [];
  {
    let registeredSoFar = 0;
    let withBikeSoFar = 0;
    const dates = [...new Set(
      bikeAdoptionEvents.flatMap((row) => [row.registeredAt.slice(0, 10), row.bikeAt ? row.bikeAt.slice(0, 10) : null]).filter(Boolean),
    )].sort();
    for (const date of dates) {
      registeredSoFar += bikeAdoptionEvents.filter((row) => row.registeredAt.slice(0, 10) === date).length;
      withBikeSoFar += bikeAdoptionEvents.filter((row) => row.bikeAt && row.bikeAt.slice(0, 10) === date).length;
      bikeAdoption.push({
        date,
        registeredUsers: registeredSoFar,
        usersWithBike: withBikeSoFar,
        pctWithBike: pct(withBikeSoFar, registeredSoFar),
      });
    }
    const lastPoint = bikeAdoption[bikeAdoption.length - 1];
    if (lastPoint && lastPoint.date < dayKey) {
      bikeAdoption.push({ ...lastPoint, date: dayKey });
    }
  }

  // Premium/free history can only come from stored daily snapshots — Firestore
  // does not record when a user became premium, so no backfill is possible.
  const premiumVsFree = [
    ...planHistory(history.filter((point) => point.date !== dayKey), excluded),
    {
      date: dayKey,
      registeredUsers: totals.registeredUsers,
      premiumUsers: totals.premiumUsers,
      freeUsers: totals.freeUsers,
    },
  ].sort((a, b) => a.date.localeCompare(b.date));

  return {
    schemaVersion: SNAPSHOT_SCHEMA_VERSION,
    excludedProfiles: excluded.size,
    generatedAt,
    trigger,
    actorEmail,
    totals,
    trends: {
      registrations,
      premiumVsFree,
      bikeAdoption: { points: bikeAdoption },
    },
    ga4: ga4 || { error: 'GA4 metrics were not fetched.' },
    maintenanceEngagementFunnel: buildMaintenanceEngagementFunnel(ga4),
    funnel,
    engagement: {
      featureMatrix,
      activity: { free: activityStats(freeRows), premium: activityStats(premiumRows) },
    },
    onboarding: {
      pctNeverCreatedBike: pct(timeToFirstBike.never, userRows.length),
      medianDaysToFirstBike: median(daysToBikeValues),
      timeToFirstBike,
      weeklyCohorts,
      recentRegistrantsWithoutBike,
      bikesCreatedLast30d,
    },
    distributions,
    users: userRows.sort((a, b) => String(b.lastActiveAt || '').localeCompare(String(a.lastActiveAt || ''))),
  };
}

function readGa4Credentials() {
  const raw =
    process.env.DIALLED_MTB_FIREBASE_SERVICE_ACCOUNT_KEY_JSON ||
    process.env.DIALLED_MTB_FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw) throw new Error('Dialled MTB service account is not configured.');
  const trimmed = raw.trim();
  const jsonString = trimmed.startsWith('{') ? trimmed : Buffer.from(trimmed, 'base64').toString('utf8');
  return JSON.parse(jsonString);
}

export function parseBikeFlag(value) {
  if (['1', 'true'].includes(value)) return true;
  if (['0', 'false'].includes(value)) return false;
  return null;
}

// GA4 day cohorts have a single acquisition date. Keep a full 30 days of
// follow-up plus two processing days. Missing rows are not zero returns.
export async function fetchRetention(client, property, now = new Date()) {
  const dates = Array.from({ length: 7 }, (_, i) =>
    new Date(now.getTime() - (39 - i) * DAY_MS).toISOString().slice(0, 10));
  const cohorts = dates.map((day, i) => ({
    name: 'day' + i, dimension: 'firstSessionDate', dateRange: { startDate: day, endDate: day },
  }));
  const [report] = await client.runReport({
    property, dimensions: [{ name: 'cohort' }, { name: 'cohortNthDay' }],
    metrics: [{ name: 'cohortActiveUsers' }, { name: 'cohortTotalUsers' }],
    cohortSpec: { cohorts, cohortsRange: { granularity: 'DAILY', startOffset: 0, endOffset: 30 } },
    keepEmptyRows: true,
  });
  const rows = report.rows || [];
  const days = [1, 7, 14, 30].map(day => {
    const entries = rows.filter(row => Number(row.dimensionValues[1].value) === day);
    const count = index => entries.reduce((sum, row) => sum + Number(row.metricValues[index].value), 0);
    return { day, active: count(0), total: count(1), reported: entries.length };
  });
  return { start: dates[0], end: dates[6], days, thresholded: !!report.metadata?.subjectToThresholding };
}

async function fetchGa4Metrics() {
  const propertyId = process.env.DIALLED_MTB_GA4_PROPERTY_ID;
  if (!propertyId) return { error: 'DIALLED_MTB_GA4_PROPERTY_ID is not set.' };

  try {
    const credentials = readGa4Credentials();
    const client = new BetaAnalyticsDataClient({
      credentials: {
        client_email: credentials.client_email,
        private_key: credentials.private_key,
      },
    });
    const property = `properties/${propertyId}`;

    const [lifetime, last30, dailySessions, eventsLifetime, events30, dueCountByBike, navSourceCounts, countriesLifetime, screens] = await Promise.all([
      client.runReport({
        property,
        dateRanges: [{ startDate: GA4_LAUNCH_DATE, endDate: 'today' }],
        metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
      }),
      client.runReport({
        property,
        dateRanges: [{ startDate: '30daysAgo', endDate: 'yesterday' }],
        metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
      }),
      client.runReport({
        property,
        dateRanges: [{ startDate: '30daysAgo', endDate: 'yesterday' }],
        dimensions: [{ name: 'date' }],
        metrics: [{ name: 'sessions' }],
        orderBys: [{ dimension: { dimensionName: 'date' } }],
      }),
      client.runReport({
        property,
        dateRanges: [{ startDate: GA4_LAUNCH_DATE, endDate: 'today' }],
        dimensions: [{ name: 'eventName' }],
        metrics: [{ name: 'eventCount' }, { name: 'totalUsers' }],
        limit: 1000,
      }),
      client.runReport({
        property,
        dateRanges: [{ startDate: '30daysAgo', endDate: 'yesterday' }],
        dimensions: [{ name: 'eventName' }],
        metrics: [{ name: 'eventCount' }, { name: 'totalUsers' }],
        limit: 1000,
      }),
      // D-153 breakdowns — GA4 custom event-scoped dimensions, registered 2026-07-14.
      // No backfill: only events logged after registration carry these values, so
      // early rows may show as empty until real post-registration usage accrues.
      client.runReport({
        property,
        dateRanges: [{ startDate: GA4_LAUNCH_DATE, endDate: 'today' }],
        dimensions: [{ name: 'customEvent:dueCount' }, { name: 'customEvent:hasActiveBike' }],
        metrics: [{ name: 'eventCount' }],
        dimensionFilter: {
          filter: { fieldName: 'eventName', stringFilter: { value: 'home_due_tasks_card_shown' } },
        },
        limit: 100,
      }),
      client.runReport({
        property,
        dateRanges: [{ startDate: GA4_LAUNCH_DATE, endDate: 'today' }],
        dimensions: [{ name: 'customEvent:navSource' }],
        metrics: [{ name: 'eventCount' }],
        dimensionFilter: {
          filter: { fieldName: 'eventName', stringFilter: { value: 'maintenance_tab_viewed' } },
        },
        limit: 100,
      }),
      client.runReport({
        property,
        dateRanges: [{ startDate: GA4_LAUNCH_DATE, endDate: 'today' }],
        dimensions: [{ name: 'country' }],
        metrics: [{ name: 'activeUsers' }],
        orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
        limit: 50,
      }),
      client.runReport({
        property,
        dateRanges: [{ startDate: '30daysAgo', endDate: 'yesterday' }],
        dimensions: [{ name: 'unifiedScreenName' }],
        metrics: [{ name: 'screenPageViews' }, { name: 'totalUsers' }],
        dimensionFilter: { filter: { fieldName: 'unifiedScreenName', inListFilter: {
          values: ['setup', 'quick_setup', 'bike_detail', 'maintenance_list', 'service_history', 'ride_form'],
        } } },
      }).catch(error => {
        console.warn('[dialled-dashboard] GA4 screen report failed', error.message);
        return null;
      }),
    ]);

    const metricValue = (report, index = 0) =>
      Number(report[0]?.rows?.[0]?.metricValues?.[index]?.value || 0);

    const events30Map = new Map(
      (events30[0]?.rows || []).map((row) => [row.dimensionValues[0].value, Number(row.metricValues[0].value)]),
    );

    const users30Map = new Map(
      (events30[0]?.rows || []).map(row => [row.dimensionValues[0].value, Number(row.metricValues[1].value)]),
    );
    const shownByDueCountAndBike = (dueCountByBike[0]?.rows || []).map((row) => ({
      dueCount: /^\d+$/.test(row.dimensionValues[0].value) ? Number(row.dimensionValues[0].value) : null,
      hasActiveBike: parseBikeFlag(row.dimensionValues[1].value),
      count: Number(row.metricValues[0].value),
    }));

    const viewedByNavSource = (navSourceCounts[0]?.rows || []).map((row) => ({
      navSource: row.dimensionValues[0].value || '(not set)',
      count: Number(row.metricValues[0].value),
    }));

    return {
      screens: screens ? (screens[0].rows || []).map(row => ({
        name: row.dimensionValues[0].value, views: Number(row.metricValues[0].value),
        users: Number(row.metricValues[1].value),
      })) : null,
      retention: await fetchRetention(client, property).catch(error => {
        console.warn('[dialled-dashboard] GA4 retention failed', error.message);
        return { error: 'Cohort report unavailable. Check the dashboard server log.' };
      }),
      sessionsLifetime: metricValue(lifetime, 0),
      activeUsersLifetime: metricValue(lifetime, 1),
      sessions30d: metricValue(last30, 0),
      activeUsers30d: metricValue(last30, 1),
      dailySessions30d: (dailySessions[0]?.rows || []).map((row) => ({
        date: row.dimensionValues[0].value,
        sessions: Number(row.metricValues[0].value),
      })),
      eventCounts: (eventsLifetime[0]?.rows || [])
        .map((row) => ({
          eventName: row.dimensionValues[0].value,
          lifetime: Number(row.metricValues[0].value),
          last30d: events30Map.get(row.dimensionValues[0].value) || 0,
          users30d: users30Map.get(row.dimensionValues[0].value) ?? null,
        }))
        .sort((a, b) => b.lifetime - a.lifetime),
      shownByDueCountAndBike,
      viewedByNavSource,
      countryActiveUsers: (countriesLifetime[0]?.rows || []).map((row) => ({
        country: row.dimensionValues?.[0]?.value === '(not set)' ? 'Unknown' : (row.dimensionValues?.[0]?.value || 'Unknown'),
        activeUsers: Number(row.metricValues?.[0]?.value || 0),
      })),
    };
  } catch (error) {
    console.warn('[dialled-dashboard] GA4 fetch failed', error?.message);
    return { error: `GA4 unavailable: ${error?.message || 'unknown error'}` };
  }
}

async function fetchSnapshotHistory(db) {
  const snap = await db
    .collection(SNAPSHOT_COLLECTION)
    .select('totals.registeredUsers', 'users')
    .get();
  return snap.docs
    .filter((doc) => /^\d{4}-\d{2}-\d{2}$/.test(doc.id))
    .map((doc) => {
      const { totals, users } = doc.data();
      return { date: doc.id, registeredUsers: totals?.registeredUsers, users };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function computeDashboardSnapshot({ trigger = 'manual', actorEmail = null } = {}) {
  const startedAt = Date.now();
  const { db } = getDialledMtbAdmin();

  const [raw, ga4, history] = await Promise.all([fetchFirestoreSource(db), fetchGa4Metrics(), fetchSnapshotHistory(db)]);

  const options = { generatedAt: new Date().toISOString(), trigger, actorEmail, ga4, history };
  const snapshot = buildSnapshot(raw, options);
  snapshot.durationMs = Date.now() - startedAt;

  const dayKey = snapshot.generatedAt.slice(0, 10);
  const batch = db.batch();
  batch.set(db.collection(SNAPSHOT_COLLECTION).doc(dayKey), snapshot);
  batch.set(db.collection(SNAPSHOT_COLLECTION).doc('latest'), snapshot);
  batch.set(db.collection(SNAPSHOT_COLLECTION).doc(ASK_SNAPSHOT_DOC), buildAskSnapshot(raw, options));
  await batch.commit();

  return snapshot;
}

export async function getLatestDashboardSnapshot() {
  const { db } = getDialledMtbAdmin();
  const doc = await db.collection(SNAPSHOT_COLLECTION).doc('latest').get();
  return doc.exists ? doc.data() : null;
}

export async function getLatestAskSnapshot() {
  const { db } = getDialledMtbAdmin();
  const doc = await db.collection(SNAPSHOT_COLLECTION).doc(ASK_SNAPSHOT_DOC).get();
  return doc.exists ? doc.data() : null;
}
