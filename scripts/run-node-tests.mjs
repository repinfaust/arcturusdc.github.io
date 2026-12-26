#!/usr/bin/env node
/**
 * Runs one of the node --test suites (D-SITE-122, D-SITE-125):
 *   node scripts/run-node-tests.mjs <folder under __tests__> [--setup=<module in that folder>] [node --test options]
 *
 * Lists the folder's *.test.mjs files with fs and passes them to `node --test` by name. The old npm
 * scripts passed a quoted glob, which npm's shell doesn't expand and Node 20 doesn't either, so no
 * test ran there. Refuses a Node older than .nvmrc and an empty list. --setup is loaded first, with
 * --import. Keep the syntax plain: this must start on old Node versions.
 */

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const suite = process.argv[2] || '';
const rest = process.argv.slice(3);

function stop(message) {
  console.error('test:' + suite + ' ' + message);
  process.exit(1);
}

const wanted = readFileSync(ROOT + '.nvmrc', 'utf8').trim().replace(/^v/, '');
if (!/^\d+(\.\d+){0,2}$/.test(wanted)) stop('cannot read a Node version from .nvmrc: "' + wanted + '"');
const want = wanted.split('.').map(Number);
const have = process.versions.node.split('.').map(Number);
const differs = want.findIndex((n, i) => n !== have[i]);
if (differs !== -1 && have[differs] < want[differs]) {
  stop('needs Node ' + wanted + ' or later (.nvmrc); this is Node ' + process.versions.node + '. Run: nvm use');
}

if (!/^[a-z0-9-]+$/.test(suite) || !existsSync(ROOT + '__tests__/' + suite)) stop('is not a folder under __tests__/');
const DIR = '__tests__/' + suite + '/';
const files = readdirSync(ROOT + DIR).filter((f) => f.endsWith('.test.mjs')).sort().map((f) => DIR + f);
if (!files.length) stop('found nothing to run: no *.test.mjs files found in ' + DIR);

const setup = rest.filter((a) => a.startsWith('--setup=')).map((a) => './' + DIR + a.slice('--setup='.length));
for (const file of setup) if (!existsSync(ROOT + file)) stop('setup module not found: ' + file);
const options = rest.filter((a) => !a.startsWith('--setup='));

const r = spawnSync(process.execPath, [...setup.flatMap((f) => ['--import', f]), '--test', ...options, ...files], { cwd: ROOT, stdio: 'inherit' });
if (r.error) stop('could not start node --test: ' + r.error.message);
process.exit(r.status === null ? 1 : r.status);
