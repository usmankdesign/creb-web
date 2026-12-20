/* ==========================================================================
   Unit tests — pure functions and generated tokens
   Run: npm test   (after npm run build)
   ========================================================================== */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');

// Bundle the calculator module to CommonJS in memory so its exports can be tested
const out = esbuild.buildSync({
  entryPoints: [path.join(root, 'src/modules/calculators/hero-calculator.js')],
  bundle: true, format: 'cjs', platform: 'node', write: false
});
const m = { exports: {} };
new Function('module', 'exports', 'require', out.outputFiles[0].text)(m, m.exports, require);
const { amountFromPosition, balanceAfter, stepFor } = m.exports;

// Calculator maths (APY includes daily compounding)
assert.strictEqual(balanceAfter(10000, 0.085, 12), 10850, '12 months at 8.50% APY');
assert.ok(Math.abs(balanceAfter(10000, 0.085, 6) - 10000 * Math.sqrt(1.085)) < 1e-9, '6 months');
assert.strictEqual(amountFromPosition(0, 500, 500000, 1000), 500, 'min');
assert.strictEqual(amountFromPosition(1000, 500, 500000, 1000), 500000, 'max');
assert.strictEqual(amountFromPosition(434, 500, 500000, 1000), 10000, 'default position');
assert.deepStrictEqual([4999, 5000, 49999, 50000, 199999, 200000].map(stepFor), [100, 500, 500, 1000, 1000, 5000], 'rounding steps');
for (let p = 0; p < 1000; p++) {
  assert.ok(amountFromPosition(p + 1, 500, 500000, 1000) >= amountFromPosition(p, 500, 500000, 1000), 'monotonic at ' + p);
}

// Generated tokens: every semantic alias resolves, required tokens exist
const css = fs.readFileSync(path.join(root, 'src/styles/tokens.css'), 'utf8');
['--_ds-theme---text--primary', '--_ds-theme---action--primary', '--_ds-typography---family--text', '--_ds-typography---size--display', '--_ds-spacing---section--y', '--_ds-shape---radius--xl', '--_ds-typography---tracking--text']
  .forEach((t) => assert.ok(css.includes(t + ':'), 'token missing: ' + t));
assert.ok(css.includes('var(--_ds-primitives---green--600, #37845e)'), 'action/primary aliases green/600 (AA value)');
assert.ok(!/\{[a-z-]+\/[a-z0-9-]+\}/.test(css), 'unresolved {alias} in tokens.css');
assert.ok(/:where\(\[data-ds-theme="dark"\], \.u-theme-dark\) \{[^}]*--_ds-theme---text--primary: var\(--_ds-primitives---neutral--0, #ffffff\)/.test(css), 'Dark theme maps text/primary to white');
assert.ok(/@media screen and \(max-width: 767px\) \{\s*:where\(:root\) \{[^}]*--_ds-shape---radius--xl: 20px/.test(css), 'Mobile shape mode sets radius/xl to 20px');
assert.ok(!css.includes('--ds--'), 'no legacy --ds-- names left in tokens.css');

console.log('✓ Unit tests passed — calculator maths, token generation');
