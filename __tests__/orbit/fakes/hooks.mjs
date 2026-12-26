// Also compiles the public Orbit page's JSX, so tests can render it; a CSS module's class is its own name.
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const FAKES = new URL('./', import.meta.url);
const SRC = new URL('../../../src/', import.meta.url);
const SWAP = {
  'next/server': 'next-server.mjs',
  'firebase-admin/firestore': 'firestore.mjs',
  '@/lib/firebaseAdmin': 'firebaseAdmin.mjs',
  '@/lib/orbit/db-admin': 'db-admin.mjs',
  '@/lib/orbit/auth': 'auth.mjs',
};

export async function resolve(specifier, context, next) {
  if (specifier === './db-admin' && context.parentURL === new URL('lib/orbit/policyEngine.js', SRC).href) {
    return { url: new URL('db-admin.mjs', FAKES).href, shortCircuit: true };
  }
  if (SWAP[specifier]) return { url: new URL(SWAP[specifier], FAKES).href, shortCircuit: true };
  if (specifier.startsWith('@/')) specifier = new URL(specifier.slice(2), SRC).href;
  try {
    return await next(specifier, context);
  } catch (e) {
    if (/\.[mc]?js$/.test(specifier)) throw e;
    return next(specifier + '.js', context);
  }
}

const ORBIT_PAGE = new URL('app/apps/stea/orbit/', SRC).href;
export async function load(url, context, next) {
  if (url.endsWith('.module.css')) {
    return { format: 'module', shortCircuit: true, source: "export default new Proxy({}, { get: (_, k) => (typeof k === 'string' ? k : undefined) });" };
  }
  if (url.startsWith(ORBIT_PAGE) && url.endsWith('.js')) {
    const { outputText } = ts.transpileModule(await readFile(new URL(url), 'utf8'), {
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    });
    return { format: 'module', shortCircuit: true, source: outputText };
  }
  return next(url, context);
}
