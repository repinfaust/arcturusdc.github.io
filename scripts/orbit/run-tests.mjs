#!/usr/bin/env node
/**
 * npm run test:orbit (D-SITE-122). Lists __tests__/orbit/*.test.mjs with fs and passes the files to
 * `node --test` by name. The old script passed a quoted glob, which npm's shell doesn't expand and
 * Node 20 doesn't either, so no test ran there. Refuses a Node older than .nvmrc and an empty list.
 * Extra arguments go to node --test. Keep the syntax plain: this must start on old Node versions.
 */

import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const DIR = '__tests__/orbit/';

function stop(message) {
  console.error('test:orbit ' + message);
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

const files = readdirSync(ROOT + DIR).filter((f) => f.endsWith('.test.mjs')).sort().map((f) => DIR + f);
if (!files.length) stop('found nothing to run: no *.test.mjs files found in ' + DIR);

const r = spawnSync(process.execPath, ['--import', './' + DIR + 'fakes/loader.mjs', '--test', ...process.argv.slice(2), ...files], { cwd: ROOT, stdio: 'inherit' });
if (r.error) stop('could not start node --test: ' + r.error.message);
process.exit(r.status === null ? 1 : r.status);
