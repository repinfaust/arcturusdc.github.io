// npm run test:orbit (D-SITE-122): it runs every file or fails loudly, never nothing.
// Each case runs the real script in a small copy of the repo's layout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PASS = "import { test } from 'node:test'; test('ok', () => {});\n";
const FAIL = "import { test } from 'node:test'; test('bad', () => { throw new Error('x'); });\n";

function run({ nvmrc = '24\n', files = {}, node = process.execPath }) {
  const root = mkdtempSync(join(tmpdir(), 'orbit-run-tests-'));
  mkdirSync(join(root, 'scripts/orbit'), { recursive: true });
  mkdirSync(join(root, '__tests__/orbit/fakes'), { recursive: true });
  cpSync('scripts/orbit/run-tests.mjs', join(root, 'scripts/orbit/run-tests.mjs'));
  writeFileSync(join(root, '.nvmrc'), nvmrc);
  writeFileSync(join(root, '__tests__/orbit/fakes/loader.mjs'), '');
  for (const [name, src] of Object.entries(files)) writeFileSync(join(root, '__tests__/orbit', name), src);
  const { NODE_TEST_CONTEXT, ...env } = process.env; // set by node --test; it would silence the nested run
  // From another folder, so nothing depends on the caller's shell or working directory.
  const r = spawnSync(node, [join(root, 'scripts/orbit/run-tests.mjs'), '--test-reporter=tap'], { cwd: tmpdir(), encoding: 'utf8', env });
  return { status: r.status, out: r.stdout + r.stderr };
}

test('package.json runs the script, with no glob for a shell or Node to expand', () => {
  assert.equal(JSON.parse(readFileSync('package.json', 'utf8')).scripts['test:orbit'], 'node scripts/orbit/run-tests.mjs');
});

test('runs every *.test.mjs file, and only those', () => {
  const r = run({ files: { 'a.test.mjs': PASS, 'b.test.mjs': PASS, 'helper.mjs': FAIL } });
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /# tests 2\n/);
});

test('a failing test fails the run', () => {
  const r = run({ files: { 'a.test.mjs': PASS, 'b.test.mjs': FAIL } });
  assert.equal(r.status, 1, r.out);
});

test('no test files is a failure, not a pass', () => {
  const r = run({ files: {} });
  assert.equal(r.status, 1, r.out);
  assert.match(r.out, /no \*\.test\.mjs files found/);
});

test('Node older than .nvmrc: a clear message, and no test runs', () => {
  const r = run({ nvmrc: 'v99\n', files: { 'a.test.mjs': PASS } });
  assert.equal(r.status, 1, r.out);
  assert.match(r.out, new RegExp(`test:orbit needs Node 99 or later \\(\\.nvmrc\\); this is Node ${process.versions.node}\\. Run: nvm use`));
  assert.doesNotMatch(r.out, /# tests/);
});

test('an unreadable .nvmrc fails rather than skipping the check', () => {
  const r = run({ nvmrc: 'lts/*\n', files: { 'a.test.mjs': PASS } });
  assert.equal(r.status, 1, r.out);
  assert.match(r.out, /\.nvmrc/);
});

const NVM = join(process.env.HOME ?? '', '.nvm/versions/node');
const installed = (() => { try { return readdirSync(NVM); } catch { return []; } })();
for (const major of [18, 20, 22]) {
  const v = installed.find((d) => d.startsWith(`v${major}.`));
  test(`real Node ${major} with this repo's .nvmrc: fails loudly`, { skip: v ? false : `no Node ${major} installed` }, () => {
    const r = run({ nvmrc: readFileSync('.nvmrc', 'utf8'), files: { 'a.test.mjs': PASS }, node: join(NVM, v, 'bin/node') });
    assert.equal(r.status, 1, r.out);
    assert.match(r.out, new RegExp(`test:orbit needs Node 24 or later \\(\\.nvmrc\\); this is Node ${v.slice(1)}`));
    assert.doesNotMatch(r.out, /# tests/);
  });
}
