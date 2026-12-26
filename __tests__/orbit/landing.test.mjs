// Orbit landing page (D-SITE-106): structure, copy rules and the short link.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const page = readFileSync('src/app/apps/stea/orbit/page.js', 'utf8');
const caseSrc = readFileSync('src/app/apps/stea/orbit/CreditCase.js', 'utf8');
const check = readFileSync('src/app/apps/stea/orbit/CheckYourself.js', 'utf8');

test('hero leads with reconciliation and the customer reply, not an integrity claim', () => {
  assert.match(page, /<h1>Corrected isn’t confirmed<span className=\{s\.dot\} aria-hidden="true">\.<\/span><\/h1>/);
  assert.match(page, /reconciles each credit file correction with every agency’s reply, item by item/);
  assert.match(page, /what it can tell the customer today/);
  assert.match(page, /Arrange a 15-minute walkthrough/);
  assert.match(page, /Try the case/);
  const hero = page.slice(page.indexOf('<header'), page.indexOf('</header>'));
  assert.doesNotMatch(hero, /rewrite|tamper|anchor|time-stamp|hash|openssl/i);
});

test('sections in order: case, check it yourself, shows/doesn’t, roles, engagement, regulation, prototypes, contact', () => {
  assert.ok(caseSrc.indexOf('id="case"') < caseSrc.indexOf('<CheckYourself'), 'check it yourself sits below the case');
  const order = ['<CreditCase>', 'shows-heading', 'who-heading', 'engagement-heading', 'reg-heading', 'Other prototypes', 'contact-heading'];
  const at = order.map((m) => page.indexOf(m));
  assert.ok(at.every((i) => i >= 0), JSON.stringify(at));
  assert.deepEqual([...at].sort((a, b) => a - b), at);
  for (const line of ['It shows what each organisation’s record says, and when it was recorded.', 'unchanged since it was anchored', 'doesn’t show that a declaration is true', 'doesn’t show that every action was reported']) assert.ok(page.includes(line), line);
});

test('copy rules: no prices, no claimed customers or acceptance, regulation framed as proposals with a checked date', () => {
  for (const src of [page, caseSrc, check]) {
    assert.doesNotMatch(src, /£\s?\d|\$\s?\d|per month|pricing|price list/i);
    assert.doesNotMatch(src, /trusted by|our customers|clients include|testimonial|accepted by the (FOS|FCA)|FCA[- ]approved|FOS[- ]approved|revolution|AI-powered/i);
  }
  for (const text of page.match(/>[^<>{}]+</g) || []) {
    assert.doesNotMatch(text, /!/, `exclamation mark in copy: ${text}`);
  }
  assert.match(page, /These are proposals: the FCA expects to set out next steps in 2027/);
  assert.match(page, /Regulatory information checked: \{REGULATORY_CHECKED\}/);
  assert.match(page, /const REGULATORY_CHECKED = '\d{1,2} [A-Z][a-z]+ 20\d\d'/);
  assert.match(page, /https:\/\/www\.fca\.org\.uk\/publications\/consultation-papers\/cp26-7/);
  assert.match(page, /please leave customer details out/i);
  assert.doesNotMatch(page, /KYC/i, 'KYC framing is parked');
});

test('metadata: canonical URL and Open Graph', () => {
  assert.match(page, /alternates: \{ canonical: URL \}/);
  assert.match(page, /const URL = 'https:\/\/www\.arcturusdc\.com\/apps\/stea\/orbit'/);
  assert.match(page, /openGraph: \{ title: TITLE, description: DESCRIPTION, url: URL/);
});

test('/orbit is a permanent redirect to the public page, exact path only', async () => {
  const require = createRequire(import.meta.url);
  const config = require('../../next.config.js');
  const redirects = await config.redirects();
  const r = redirects.find((x) => x.source === '/orbit');
  assert.deepEqual(r, { source: '/orbit', destination: '/apps/stea/orbit', permanent: true });
  assert.ok(!redirects.some((x) => x.source.startsWith('/orbit/')), 'the demo bundle paths are not redirected');
});

test('analytics: the four events, through the consent-gated site helper only', () => {
  const tracked = readFileSync('src/app/apps/stea/orbit/TrackedLink.js', 'utf8');
  assert.match(tracked, /from '@\/lib\/analytics'/);
  assert.match(caseSrc, /trackOrbit\(`scenario_/);
  assert.match(check, /trackOrbit\('tamper_used'\)/);
  assert.match(check, /trackOrbit\('proof_pack_downloaded'/);
  assert.match(page, /event="walkthrough_cta_hero"/);
  assert.doesNotMatch(tracked + caseSrc + check, /gtag\(|dataLayer/);
});

test('other prototypes carry honest labels; the AI and sandbox links say sign-in required', () => {
  const others = page.slice(page.indexOf('Other prototypes'));
  assert.match(others, /AI documentation<\/Link> \(sign-in required\)/);
  assert.match(others, /Shared sandbox<\/Link> \(sign-in required\)/);
  assert.match(others, /illustrative/);
  assert.match(others, /Annex IV/);
  assert.doesNotMatch(others, /GrapheneOS/i);
});
