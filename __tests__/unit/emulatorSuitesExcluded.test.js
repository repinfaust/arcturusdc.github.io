/**
 * The Firestore-emulator suites run only under `npm run test:rules` (D-SITE-114).
 * `dashboard:test` must not pick them up, or it fails without an emulator.
 */
const path = require('path');
const fs = require('fs');

const root = path.resolve(__dirname, '..', '..');
const main = require(path.join(root, 'jest.config.cjs'));
const rules = require(path.join(root, 'jest.rules.config.js'));

const emulatorSuites = rules.testMatch.map((glob) => path.join(root, glob.replace('**/', '')));

test('every emulator suite exists and is excluded from dashboard:test', () => {
  const ignore = (main.testPathIgnorePatterns || []).map((p) => new RegExp(p.replace('<rootDir>', root.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))));
  expect(emulatorSuites.length).toBeGreaterThan(0);
  for (const file of emulatorSuites) {
    expect(fs.existsSync(file)).toBe(true);
    expect(ignore.some((re) => re.test(file))).toBe(true);
  }
});
