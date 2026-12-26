// A build must not download fonts: a Google Fonts hiccup failed a production deploy (D-SITE-128).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const FONTS = 'src/fonts';
const sources = readdirSync('src', { recursive: true }).map((f) => join('src', String(f)))
  .filter((f) => /\.(jsx?|tsx?|mjs)$/.test(f) && !f.includes('/_runtime/'));

test('no page or component uses next/font/google', () => {
  assert.ok(sources.length > 100);
  assert.deepEqual(sources.filter((f) => /['"]next\/font\/google['"]/.test(readFileSync(f, 'utf8'))), []);
});

test('every next/font/local file exists and is woff2, and every font file is used', () => {
  const used = new Set();
  for (const f of sources) {
    const text = readFileSync(f, 'utf8');
    if (!/['"]next\/font\/local['"]/.test(text)) continue;
    const paths = [...text.matchAll(/['"]([^'"]+\.woff2)['"]/g)].map((m) => join(dirname(f), m[1]));
    assert.ok(paths.length > 0, f);
    for (const p of paths) {
      assert.ok(existsSync(p), `${f}: ${p}`);
      assert.equal(readFileSync(p).subarray(0, 4).toString('latin1'), 'wOF2', p);
      used.add(p);
    }
  }
  assert.ok(existsSync(FONTS), FONTS);
  assert.deepEqual([...used].sort(), readdirSync(FONTS).filter((f) => f.endsWith('.woff2')).map((f) => join(FONTS, f)).sort());
});

test('each font family ships with its licence', () => {
  const families = new Set(readdirSync(FONTS).filter((f) => f.endsWith('.woff2')).map((f) => f.split('-')[0].toLowerCase()));
  for (const family of families) assert.match(readFileSync(`${FONTS}/OFL-${family}.txt`, 'utf8'), /SIL OPEN FONT LICENSE/i);
});
