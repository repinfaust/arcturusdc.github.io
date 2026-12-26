// Orbit landing page (D-SITE-106): structure, copy rules and the short link.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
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
  for (const line of ['It shows what each organisation’s record says, and that it existed by the time-stamp.', 'unchanged since it was anchored', 'doesn’t show that a declaration is true', 'doesn’t show that every action was reported']) assert.ok(page.includes(line), line);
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

test('other prototypes carry honest labels; the AI link says sign-in required', () => {
  const others = page.slice(page.indexOf('Other prototypes'));
  assert.match(others, /AI documentation<\/Link> \(sign-in required\)/);
  assert.match(others, /illustrative/);
  assert.match(others, /Annex IV/);
  assert.doesNotMatch(others, /GrapheneOS/i);
});

test('one Orbit page: the old overview redirects to it, and nothing links to or lists the overview (D-SITE-123)', async () => {
  const require = createRequire(import.meta.url);
  const redirects = await require('../../next.config.js').redirects();
  assert.deepEqual(redirects.find((x) => x.source === '/apps/stea/orbit/overview'),
    { source: '/apps/stea/orbit/overview', destination: '/apps/stea/orbit', permanent: true });
  assert.ok(!existsSync('src/app/apps/stea/orbit/overview/page.js'), 'no unreachable page left behind the redirect');
  const { default: sitemap } = await import('../../src/app/sitemap.js');
  const urls = sitemap().map((x) => x.url);
  assert.ok(urls.includes('https://www.arcturusdc.com/apps/stea/orbit'));
  assert.ok(!urls.some((u) => u.includes('orbit/overview')), 'a redirecting URL is not listed');
  for (const f of ['src/data/portfolio.js', 'src/app/capabilities/page.js']) {
    const src = readFileSync(f, 'utf8');
    assert.doesNotMatch(src, /orbit\/overview/, f);
    assert.match(src, /(href: '|href=")\/orbit['"]/, `${f}: links by the short link`);
    assert.match(src, /credit file correction with every agency/, `${f}: the credit-correction positioning (D-SITE-125)`);
  }
});

test('the shared sandbox is not linked from the public page or used in the buyer walkthrough (D-SITE-124)', () => {
  for (const src of [page, caseSrc, check]) assert.doesNotMatch(src, /orbit\/poc/);
  const guide = readFileSync('planning/ORBIT_CREDIT_DEMO.md', 'utf8');
  const walkthrough = guide.slice(guide.indexOf('## Present CF-017'), guide.indexOf('## Shared sandbox'));
  assert.ok(walkthrough.length > 500);
  assert.doesNotMatch(walkthrough, /orbit\/poc|sandbox/i);
});
