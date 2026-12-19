// One source for app listings (D-SITE-109): the homepage and /apps derive live and in-development
// apps from src/data/apps.json `status`, through src/lib/appCatalogue.js. No hardcoded status lists.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalogueFrom, DISPLAY_ORDER } from '../../src/lib/appCatalogue.js';

const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const HOME = readFileSync('src/components/ArcturusRefreshHome.jsx', 'utf8');
const CATALOGUE = readFileSync('src/app/apps/AppsClient.js', 'utf8');

test('apps.json: every app has a known status and an optional boolean "hidden"', () => {
  for (const a of apps) {
    assert.ok(['live', 'development'].includes(a.status), `${a.id}: ${a.status}`);
    assert.ok(!('hidden' in a) || typeof a.hidden === 'boolean', `${a.id}: hidden must be boolean`);
  }
  assert.ok(apps.every((a) => 'hidden' in a), 'the field exists on every entry, so it is discoverable');
});

test('membership comes from status alone; hidden apps are left out of every list and count', () => {
  const c = catalogueFrom(apps);
  const visible = apps.filter((a) => !a.hidden);
  assert.deepEqual(c.live.map((a) => a.id).sort(), visible.filter((a) => a.status === 'live').map((a) => a.id).sort());
  assert.deepEqual(c.development.map((a) => a.id).sort(), visible.filter((a) => a.status === 'development').map((a) => a.id).sort());
  assert.equal(c.total, c.live.length + c.development.length);
  const withHidden = apps.map((a) => (a.id === 'benzel' ? { ...a, hidden: true } : a));
  assert.ok(!catalogueFrom(withHidden).live.some((a) => a.id === 'benzel'));
  assert.equal(catalogueFrom(withHidden).total, c.total - 1);
});

test('current catalogue: 9 live, 6 in development, including returno-companion and thereabouts', () => {
  const c = catalogueFrom(apps);
  assert.equal(c.live.length, 9);
  assert.equal(c.development.length, 6);
  for (const id of ['returno-companion', 'thereabouts']) assert.ok(c.development.some((a) => a.id === id), id);
  assert.ok(c.live.some((a) => a.id === 'rehabpath'), 'rehabpath is live, as apps.json says');
});

test('order: DISPLAY_ORDER first (newest first), then any other app in apps.json order', () => {
  const c = catalogueFrom(apps);
  assert.deepEqual(c.live.map((a) => a.id), ['sidestand', 'dialled-mtb', 'rehabpath', 'sprocket', 'unload', 'mandrake', 'toume', 'adhd-acclaim', 'benzel']);
  const extra = [...apps, { id: 'zz-new', status: 'live', hidden: false }];
  assert.equal(catalogueFrom(extra).live.at(-1).id, 'zz-new', 'an app missing from DISPLAY_ORDER is still listed');
  assert.ok(DISPLAY_ORDER.every((id) => typeof id === 'string'));
});

test('homepage and /apps both read apps.json through catalogueFrom, so their counts match', () => {
  for (const [name, src] of [['homepage', HOME], ['catalogue', CATALOGUE]]) {
    assert.match(src, /catalogueFrom\(/, name);
    assert.doesNotMatch(src, /LIVE_APP_IDS|DEV_APP_IDS|LIVE_IDS|DEV_IDS/, `${name} keeps a hardcoded status list`);
    assert.doesNotMatch(src, /\b(Six|Seven|Eight|Nine|Ten|Eleven|Twelve) apps\b/, `${name} hardcodes a count in copy`);
  }
  assert.match(HOME, /from "@\/data\/apps\.json"/);
  assert.match(readFileSync('src/app/apps/page.js', 'utf8'), /from "@\/data\/apps\.json"/);
  assert.match(HOME, /\["Live apps", String\(catalogue\.live\.length\)/);
  assert.match(CATALOGUE, /\["Live", String\(catalogue\.live\.length\)/);
  assert.match(HOME, /\["Catalogue", String\(catalogue\.total\)/);
  assert.match(CATALOGUE, /\["Total", String\(catalogue\.total\)/);
});
