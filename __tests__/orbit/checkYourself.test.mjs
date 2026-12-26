// "Check it yourself", rendered from the real component and the published bundles (D-SITE-120).
// The tick and the table say only what the browser check found.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import CheckYourself, { ORG_NAMES } from '../../src/app/apps/stea/orbit/CheckYourself.js';
import { loadCreditBundle } from '../../src/lib/orbit/creditBundle.js';
import { verifyPublicChain } from '../../src/lib/orbit/verifyPublic.js';
import { linkEventV2 } from '../../src/lib/orbit/chainV2.js';
import { applyTamper, tamperTargets, scenarios } from '../../src/lib/orbit/creditCase.js';

const B = 'demo-agency-b';
const TICK = '✓ Unchanged · covered by the time-stamp';
const NO_COVER = 'No time-stamp covers these records.';
const load = (scenario) => loadCreditBundle(scenario, async (url) => ({ ok: true, json: async () => JSON.parse(readFileSync(`public${url}`, 'utf8')) }));

async function render(bundle, { tamperId = null, chains = applyTamper(bundle.chains, tamperId) } = {}) {
  const verifications = {};
  for (const [orgId, events] of Object.entries(chains)) verifications[orgId] = await verifyPublicChain(events, bundle.anchors[orgId]);
  const html = renderToStaticMarkup(createElement(CheckYourself, { scenario: 'conflict', bundle, check: { tamperId, chains, verifications }, tamperId, onTamper() {} }));
  const cards = Object.fromEntries(html.split('class="anchorCard"').slice(1).map((c) => {
    const card = c.slice(0, c.indexOf('</div>'));
    return [Object.keys(ORG_NAMES).find((o) => card.includes(`<h3>${ORG_NAMES[o]}</h3>`)), card];
  }));
  const links = [...html.matchAll(/<td data-label="Linked to previous" class="(\w+)">([^<]+)</g)].map((m) => [m[1], m[2]]);
  return { html, cards, links, verifications };
}
/** The published bundle with one chain replaced, as if that were what the site had served. */
const withChain = (bundle, orgId, events) => ({ ...bundle, chains: { ...bundle.chains, [orgId]: events } });

test('published records, untouched: every card has the tick and the scoped claim', async () => {
  for (const [scenario] of scenarios) {
    const { cards } = await render(await load(scenario));
    assert.equal(Object.keys(cards).length, 3);
    for (const [org, card] of Object.entries(cards)) {
      assert.ok(card.includes(TICK), `${scenario} ${org}`);
      assert.ok(card.includes('were time-stamped by DigiCert and Sectigo'), `${scenario} ${org}`);
      assert.ok(!card.includes(NO_COVER), `${scenario} ${org}`);
    }
  }
});

test('a chain that fails with no edit selected never shows the tick; the other chains keep theirs', async () => {
  const bundle = await load('conflict');
  const events = bundle.chains[B];
  const broken = {
    'last block missing': events.slice(0, -1),
    'first block missing': events.slice(1),
    'every block missing': [],
    'content differs': events.map((e, i) => (i === 1 ? { ...e, batchRef: 'B99' } : e)),
    reordered: [events[0], events[2], events[1], events[3]],
  };
  for (const [name, chain] of Object.entries(broken)) {
    const { cards, verifications } = await render(withChain(bundle, B, chain));
    assert.equal(verifications[B].anchor.matches, false, name);
    assert.ok(!cards[B].includes('✓'), `${name}: ${cards[B]}`);
    assert.ok(cards[B].includes(NO_COVER), name);
    assert.ok(cards['demo-lender'].includes(TICK), name);
  }
});

test('records after the last time-stamp: no tick, though every hash, link and the anchor itself pass', async () => {
  const bundle = await load('conflict');
  const events = bundle.chains[B];
  const { signature, eventHash, previousEventHash, blockIndex, signingKeyId, ...payload } = events.at(-1);
  const tail = linkEventV2({ ...payload, eventId: 'ev_cf017_demo_agency_b_05' }, events.at(-1), 'x'.repeat(64), 'demo');
  const { cards, verifications } = await render(withChain(bundle, B, [...events, tail]));
  assert.equal(verifications[B].ok, true);
  assert.equal(verifications[B].anchor.matches, true);
  assert.ok(!cards[B].includes('✓'), cards[B]);
  assert.match(cards[B], /Later records not yet time-stamped/);
  assert.match(cards[B], /Records up to block 4 of chain demo-agency-b were time-stamped/);

  const bad = await render(withChain(bundle, B, [...events, { ...tail, outcome: 'applied' }]));
  assert.equal(bad.verifications[B].ok, false);
  assert.ok(!bad.cards[B].includes('✓'), bad.cards[B]);
  assert.match(bad.cards[B], /Later records don’t match/);
});

test('no anchor: no tick beside "No time-stamp covers these records"', async () => {
  const bundle = await load('conflict');
  const { cards, verifications } = await render({ ...bundle, anchors: { ...bundle.anchors, [B]: null } });
  assert.equal(verifications[B].ok, true, 'intact, but nothing time-stamps it');
  assert.ok(!cards[B].includes('✓'), cards[B]);
  assert.ok(cards[B].includes(NO_COVER));
});

test('every edit in every scenario: only the edited chain loses its tick, and its card names the block', async () => {
  for (const [scenario] of scenarios) {
    const bundle = await load(scenario);
    for (const t of tamperTargets(bundle.chains)) {
      const { cards } = await render(bundle, { tamperId: t.id });
      for (const [org, card] of Object.entries(cards)) {
        assert.equal(card.includes(TICK), org !== t.orgId, `${scenario} ${t.id}: ${org}`);
        assert.ok(!(card.includes('✓') && card.includes(NO_COVER)), `${scenario} ${t.id}: ${org}`);
      }
      assert.ok(cards[t.orgId].includes('Change detected') && cards[t.orgId].includes(`Block ${t.blockIndex}`), `${scenario} ${t.id}`);
    }
  }
});

test('"Linked to previous" is styled from the link: plain when it holds, accented when it breaks', async () => {
  const bundle = await load('conflict');
  assert.deepEqual((await render(bundle)).links, Array(4).fill(['good', '✓ yes']));
  const t = tamperTargets(bundle.chains).find((x) => x.orgId === B && x.blockIndex === 2);
  assert.deepEqual((await render(bundle, { tamperId: t.id })).links,
    [['good', '✓ yes'], ['good', '✓ yes'], ['changedHere', '✗ no'], ['good', '✓ yes']]);
});
