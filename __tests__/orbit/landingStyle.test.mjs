// Orbit landing restyle (D-SITE-110): the main site's visual language, as named tokens, at AA contrast.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('src/app/apps/stea/orbit/orbit.module.css', 'utf8');
const MARKUP = ['src/app/apps/stea/orbit/page.js', 'src/app/apps/stea/orbit/CreditCase.js', 'src/app/apps/stea/orbit/CheckYourself.js']
  .map((f) => [f, readFileSync(f, 'utf8')]);

const token = (name) => (css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`)) || [])[1]?.toUpperCase();

function luminance(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test('named tokens carry the site palette, including the AA text shade of the accent', () => {
  assert.equal(token('paper'), '#ECE6D8');
  assert.equal(token('ink'), '#1C1C1A');
  assert.equal(token('accent'), '#F0452F');
  assert.equal(token('accent-text'), '#B8321F');
  assert.ok(token('muted') && token('muted-on-ink'));
});

test('colour appears only in token definitions; everything else uses var(--…)', () => {
  for (const line of css.split('\n')) {
    if (/^\s*--[a-z-]+:/.test(line)) continue;
    assert.doesNotMatch(line, /#[0-9a-fA-F]{3,8}\b/, `inline hex: ${line.trim()}`);
    assert.doesNotMatch(line, /rgba?\((?!28,\s*28,\s*26)/, `colour outside the ink alpha grid: ${line.trim()}`);
  }
});

test('AA contrast for every text pairing the page uses', () => {
  const pairs = [
    ['ink', 'paper', 4.5], ['muted', 'paper', 4.5], ['accent-text', 'paper', 4.5],
    ['paper', 'ink', 4.5], ['muted-on-ink', 'ink', 4.5], ['accent', 'ink', 4.5],
    ['paper', 'accent-text', 4.5], // primary button hover
    ['accent', 'paper', 3], // dot and rules: non-text, 3:1
  ];
  for (const [fg, bg, min] of pairs) {
    const r = contrast(token(fg), token(bg));
    assert.ok(r >= min, `${fg} on ${bg}: ${r.toFixed(2)} < ${min}`);
  }
  assert.ok(contrast(token('accent'), token('paper')) < 4.5, 'the bright accent is never used for small text on paper');
});

test('no serif, no italics, square corners, no shadows', () => {
  assert.doesNotMatch(css, /(?<!sans-)serif|Georgia/i);
  assert.doesNotMatch(css, /italic/);
  assert.match(css, /font-style:\s*normal/);
  for (const m of css.matchAll(/border-radius:\s*([^;}]+)/g)) assert.equal(m[1].trim(), '0', `border-radius ${m[1]}`);
  for (const m of css.matchAll(/box-shadow:\s*([^;}]+)/g)) assert.equal(m[1].trim(), 'none', `box-shadow ${m[1]}`);
  for (const [f, src] of MARKUP) {
    assert.doesNotMatch(src, /<em>|<i>/, f);
    assert.doesNotMatch(src, /#[0-9a-fA-F]{6}\b/, `${f}: colour belongs in the tokens`);
  }
});

test('headings: system sans, weight 900, tight tracking; hero uppercase with the round orange dot', () => {
  assert.match(css, /--sans:\s*ui-sans-serif, system-ui/);
  assert.match(css, /--mono:\s*ui-monospace/);
  assert.match(css, /\.orbit :is\(h1, h2\)[^}]*font-weight:\s*900/);
  assert.match(css, /\.intro h1[^}]*text-transform:\s*uppercase/);
  assert.match(css, /\.dot\s*\{[^}]*color:\s*var\(--accent\)/);
  const page = MARKUP[0][1];
  assert.match(page, /<h1>Corrected isn’t confirmed<span className=\{s\.dot\} aria-hidden="true">\.<\/span><\/h1>/);
});

test('labels: orange mono uppercase with slash prefix and 0.16em tracking, AA shade on paper', () => {
  assert.match(css, /\.label\s*\{[^}]*font-family:\s*var\(--mono\)[^}]*text-transform:\s*uppercase[^}]*letter-spacing:\s*0\.16em[^}]*color:\s*var\(--accent-text\)/s);
  assert.match(MARKUP[0][1], /\/Credit file corrections · For lenders/);
  assert.match(css, /\.review \.label[^}]*color:\s*var\(--accent\)/, 'labels on the dark panel use the bright accent (4.55:1)');
});

test('one dark ink panel: the case assessment; the contact band is paper', () => {
  assert.match(css, /\.review\s*\{[^}]*background:\s*var\(--ink\)/);
  assert.doesNotMatch(css.match(/\.invite\s*\{[^}]*\}/)[0], /background:\s*var\(--ink\)/);
});

test('buttons: square dark primary with mono uppercase text, outlined secondary', () => {
  assert.match(css, /\.primary,\s*\.action\s*\{[^}]*background:\s*var\(--ink\)[^}]*font-family:\s*var\(--mono\)[^}]*text-transform:\s*uppercase/s);
  assert.match(css, /\.secondary\s*\{[^}]*border:\s*1px solid var\(--ink\)[^}]*background:\s*transparent/s);
});

test('status chips: square mono tags; filled for confirmed, dashed for receipt only; text and symbol, not colour alone', () => {
  assert.match(css, /\.chip\s*\{[^}]*font-family:\s*var\(--mono\)[^}]*text-transform:\s*uppercase/s);
  assert.match(css, /\.chip-confirmed-by-agency\s*\{[^}]*background:\s*var\(--paper\)/, 'filled (on the dark panel the fill is paper)');
  assert.match(css, /\.chip-receipt-only\s*\{[^}]*border-style:\s*dashed/);
  assert.match(css, /\.chip-missing\s*\{[^}]*border-style:\s*dotted/);
  const credit = MARKUP[1][1];
  assert.match(credit, /className=\{`\$\{s\.chip\} \$\{s\[`chip-\$\{a\.status\}`\]\}`\}/);
  for (const sym of ['✓', '○', '✗', '!']) assert.ok(credit.includes(sym), `symbol ${sym} kept`);
});

test('focus stays visible on paper and on the dark panel; reduced motion respected', () => {
  assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*3px solid var\(--ink\)/);
  assert.match(css, /\.review :is\(button, a, select\):focus-visible\s*\{[^}]*outline-color:\s*var\(--paper\)/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
