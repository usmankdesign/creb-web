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
['--_co-theme---text--primary', '--_co-theme---action--primary', '--_co-typography---family--text', '--_co-typography---size--display', '--_co-spacing---section--y', '--_co-shape---radius--xl', '--_co-typography---tracking--text']
  .forEach((t) => assert.ok(css.includes(t + ':'), 'token missing: ' + t));
// Homepage tokens (v3.7.0)
['--_co-spacing---section--y-lg', '--_co-spacing---benefit--h', '--_co-spacing---benefits--tab', '--_co-typography---size--figure', '--_co-typography---leading--h2-fluid', '--_co-theme---surface--glass-strong', '--_co-effects---shadow--card', '--_co-shape---radius--calc']
  .forEach((t) => assert.ok(css.includes(t + ':'), 'homepage token missing: ' + t));
assert.ok(css.includes('var(--_co-primitives---green--600, #37845e)'), 'action/primary aliases green/600 (AA value)');
assert.ok(!/\{[a-z-]+\/[a-z0-9-]+\}/.test(css), 'unresolved {alias} in tokens.css');
assert.ok(/:where\(\[data-ds-theme="dark"\], \.u-theme-dark\) \{[^}]*--_co-theme---text--primary: var\(--_co-primitives---neutral--0, #ffffff\)/.test(css), 'Dark theme maps text/primary to white');
assert.ok(/@media screen and \(max-width: 767px\) \{\s*:where\(:root\) \{[^}]*--_co-shape---radius--xl: 20px/.test(css), 'Mobile shape mode sets radius/xl to 20px');
for (const gone of ['display-mobile','h2-mobile','body-mobile','eyebrow-md','eyebrow-sm','intro-sm','subhead-sm','h-compact']) assert.ok(!css.includes('--' + gone + ':'), 'stepped size token removed: ' + gone);
for (const gone of ['size--nav:','header--bar:','logo--w:','nav--link-x:','nav--cta-x:','drawer--w:','drawer--link-y:']) assert.ok(!css.includes('---' + gone), 'superseded nav token removed: ' + gone);
assert.ok(/@media screen and \(min-width: 1280px\) \{\s*\.c-header \{[^}]*--_co-nav---link-x:/.test(css), 'CO Nav Wide step emitted on .c-header');
assert.ok(css.includes('--_co-nav---pad-x: max(var(--_co-spacing---chrome--gutter), calc((100% - var(--_co-spacing---chrome--max)) / 2 + var(--_co-spacing---chrome--gutter)));'), 'CO Nav pad-x: 32px gutters inside the 1600px chrome frame');
assert.ok(css.includes('--_co-typography---size--h2: min(56px, calc(28.035px + 1.4114vw'), 'h2 is the fluid fit anchored at 390/1440');
assert.ok(!css.includes('--ds--'), 'no legacy --ds-- names left in tokens.css');

console.log('✓ Unit tests passed — calculator maths, token generation');

// Sign-up URL builder
{
  const o = esbuild.buildSync({ entryPoints: [path.join(root, 'src/modules/forms/signup-form.js')], bundle: true, format: 'cjs', platform: 'node', write: false });
  const mm = { exports: {} };
  new Function('module', 'exports', 'require', o.outputFiles[0].text)(mm, mm.exports, require);
  const b = mm.exports.buildSignupUrl;
  assert.strictEqual(b('a@b.co', 'https://app.compoundbanc.com/signup', ''), 'https://app.compoundbanc.com/signup', 'signup url without email param');
  assert.strictEqual(b('a+b@c.co', 'https://app.compoundbanc.com/signup', 'email'), 'https://app.compoundbanc.com/signup?email=a%2Bb%40c.co', 'signup url with encoded email');
}
