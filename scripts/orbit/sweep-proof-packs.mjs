#!/usr/bin/env node
/**
 * Run the published proof packs, and every single-field edit of every record in them, under one or
 * more Node versions (D-SITE-122). Sets the evidence for verify.sh's Node floor. No network; the
 * published files are only read, and every edit is made on a temporary unzipped copy.
 *
 * USAGE (from this repo's root)
 *   node scripts/orbit/sweep-proof-packs.mjs [--chain-only] /path/to/node [/path/to/another/node ...]
 * --chain-only runs verify-chain.mjs directly, so a version below verify.sh's floor can be tried.
 * Exit 0 only if every untouched pack passes and every edit is caught, on every version.
 */

import { execFile, execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { cpus, tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scenarios } from '../../src/lib/orbit/creditCase.js';
import { readZipEntries } from './zipStore.mjs';

const PUBLISHED = fileURLToPath(new URL('../../public/orbit/demo/credit/', import.meta.url));

/** One edit per field of every record: a different string, number or boolean of the same type. */
export function singleFieldEdits(events) {
  return events.flatMap((e, i) => Object.keys(e).map((field) => {
    const v = e[field];
    const to = typeof v === 'number' ? v + 1 : typeof v === 'boolean' ? !v : `${v.slice(0, -1)}${v.endsWith('0') ? '1' : '0'}`;
    return { block: i + 1, field, events: events.map((x, j) => (j === i ? { ...x, [field]: to } : x)) };
  }));
}

const run = (cmd, args, cwd, env) => new Promise((resolve) => {
  execFile(cmd, args, { cwd, env, encoding: 'utf8' }, (err, stdout, stderr) => resolve({ status: err ? err.code : 0, out: `${stdout}${stderr}` }));
});

async function pool(jobs, size) {
  const queue = [...jobs];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await queue.shift()(); }));
}

/** Returns { version, passed, edits, caught, problems } for one Node binary. */
export async function sweep(nodeBin, { chainOnly = false, root = PUBLISHED } = {}) {
  const work = mkdtempSync(join(tmpdir(), 'orbit-sweep-'));
  try {
    const version = execFileSync(nodeBin, ['-e', 'process.stdout.write(process.version)'], { encoding: 'utf8' });
    mkdirSync(join(work, 'bin'));
    symlinkSync(nodeBin, join(work, 'bin', 'node')); // first on PATH, so verify.sh uses this version
    const env = { ...process.env, PATH: `${join(work, 'bin')}${delimiter}${process.env.PATH}` };
    const check = (dir) => (chainOnly ? run(nodeBin, ['verify-chain.mjs'], dir, env) : run('sh', ['verify.sh'], dir, env));
    const r = { version, passed: 0, edits: 0, caught: 0, problems: [] };
    const jobs = [];
    let copies = 0;
    for (const [scenario] of scenarios) {
      for (const e of readZipEntries(readFileSync(join(root, scenario, `proof-pack-${scenario}.zip`)))) {
        mkdirSync(dirname(join(work, e.name)), { recursive: true });
        writeFileSync(join(work, e.name), e.data);
      }
      const pack = join(work, `proof-pack-${scenario}`);
      jobs.push(async () => {
        const c = await check(pack);
        if (c.status === 0 && c.out.includes('chain: OK')) r.passed += 1;
        else r.problems.push(`${scenario} untouched: exit ${c.status}\n${c.out}`);
      });
      for (const { orgId } of JSON.parse(readFileSync(join(pack, 'manifest.json'), 'utf8')).heads) {
        const file = `chain-${orgId}.json`;
        for (const edit of singleFieldEdits(JSON.parse(readFileSync(join(pack, file), 'utf8')))) {
          r.edits += 1;
          jobs.push(async () => {
            const dir = join(work, `edit-${copies += 1}`);
            cpSync(pack, dir, { recursive: true });
            writeFileSync(join(dir, file), `${JSON.stringify(edit.events, null, 2)}\n`);
            const c = await check(dir);
            // Exit 1 alone could be a crash: the chain check must have run and said so.
            if (c.status === 1 && c.out.includes('chain: FAILED')) r.caught += 1;
            else r.problems.push(`${scenario} ${orgId} block ${edit.block} ${edit.field}: exit ${c.status}\n${c.out}`);
            rmSync(dir, { recursive: true });
          });
        }
      }
    }
    await pool(jobs, Math.max(2, cpus().length - 2));
    return r;
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const args = process.argv.slice(2);
  const chainOnly = args.includes('--chain-only');
  const nodes = args.filter((a) => !a.startsWith('--'));
  if (!nodes.length) { console.error('pass at least one node binary'); process.exit(2); }
  let ok = true;
  for (const n of nodes) {
    const r = await sweep(n, { chainOnly });
    const good = r.passed === scenarios.length && r.edits > 0 && r.caught === r.edits;
    ok &&= good;
    console.log(`${good ? 'OK  ' : 'FAIL'} Node ${r.version} (${chainOnly ? 'verify-chain.mjs' : 'verify.sh'}): ${r.passed}/${scenarios.length} untouched packs pass, ${r.caught}/${r.edits} single-field edits caught`);
    for (const p of r.problems.slice(0, 5)) console.log(p);
  }
  process.exit(ok ? 0 : 1);
}
