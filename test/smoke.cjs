/* ==========================================================================
   Smoke test — runs dist/creb.min.js in a simulated browser (jsdom)
   1. Empty page: no module may throw when its elements are missing
   2. Full page: every module initialises and responds to basic interaction
   Run: npm test   (after npm run build)
   ========================================================================== */

const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const bundle = fs.readFileSync(path.join(__dirname, '..', 'dist', 'creb.min.js'), 'utf8');

function load(html, url, seed) {
  const errors = [];
  const dom = new JSDOM('<!doctype html><html><body>' + html + '</body></html>', {
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole(),
    url: url || 'https://www.compoundrealestatebonds.com/'
  });
  const w = dom.window;
  w.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0);
  w.cancelAnimationFrame = clearTimeout;
  w.matchMedia = w.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
  w.console.error = (...args) => errors.push(args.join(' '));
  w.fetch = () => Promise.resolve({ status: 202, ok: true, json: () => Promise.resolve({}) });
  if (seed) seed(w);
  w.eval(bundle);
  return { w, d: w.document, errors };
}

const FULL_PAGE = `
  <main>
    <section data-creb-hero>
      <div data-creb="hero-calc">
        <span data-creb-out="interest">+$850</span>
        <span data-creb-out="amount">$10,000.00</span>
        <input type="range" min="0" max="1000" step="1" value="434" data-creb-in="amount">
        <b data-creb-out="balance">$10,850</b>
      </div>
      <div id="calc-start" data-creb="hero-calc" data-creb-min="500" data-creb-max="1000000" data-creb-start="100000">
        <span data-creb-out="interest">+$8,500</span>
        <span data-creb-out="amount">$100,000.00</span>
        <input type="range" min="0" max="1000" step="1" value="0" data-creb-in="amount">
        <b data-creb-out="balance">$108,500</b>
      </div>
    </section>
    <div data-creb-reveal-group><div data-creb-reveal>a</div><div data-creb-reveal>b</div></div>
    <div data-creb="faq">
      <div data-faq-item><button data-faq-trigger>Q1<span data-faq-icon></span></button><div data-faq-panel><div>A1</div></div></div>
      <div data-faq-item><button data-faq-trigger>Q2</button><div data-faq-panel><div>A2</div></div></div>
    </div>
    <div data-creb="marquee" data-creb-speed="30"><div data-marquee-track><img alt="Forbes"><img alt="Yahoo"></div></div>
    <p data-creb="fine-fit">Illustration only. Not FDIC insured.</p>
    <p id="ff-off" data-creb="fine-fit" data-creb-balance="off">Investing involves risk.</p>
    <div id="rv-rail" data-creb="rail" tabindex="0"><a>1</a><a>2</a><a>3</a></div>
    <div id="rv-bar" data-creb-rail-for="rv-rail"><button id="rv-prev" data-creb-rail-prev>Prev</button><button id="rv-next" data-creb-rail-next>Next</button></div>
    <article data-creb="benefit"><div id="nt" data-creb="notice"></div></article>
    <div data-creb="blog-filter" data-creb-page-size="2">
      <button data-creb-topic="All" class="is-active">All</button><button data-creb-topic="IRA">IRA</button>
      <input type="search" data-creb-search>
      <div data-creb-grid>
        <a data-creb-topic="IRA">Roth IRA eligibility</a>
        <a data-creb-topic="Bonds">Zero coupon bond</a>
        <a data-creb-topic="IRA">What is an IRA</a>
        <a data-creb-topic="Bonds">Surety bonds</a>
      </div>
      <p data-creb-empty hidden>None</p>
      <button data-creb-more>More</button>
    </div>
    <div id="bf-wf" data-creb="blog-filter" data-creb-page-size="2">
      <a href="#" data-creb-topic="Start" class="is-active">Start</a><a href="#" data-creb-topic="Grow">Grow</a>
      <div data-creb-grid><div class="w-dyn-list"><div class="w-dyn-items"><div data-creb-topic="Start"><a href="/a">A</a></div><div data-creb-topic="Start"><a href="/b">B</a></div></div></div><div class="w-dyn-list"><div class="w-dyn-items"><div data-creb-topic="Grow"><a href="/c">C</a></div></div></div></div>
    </div>
    <div data-creb="load-more" data-creb-step="2" id="lm">
      <ul><li data-creb-item><a href="#a">A</a></li><li data-creb-item><a href="#b">B</a></li><li data-creb-item><a href="#c">C</a></li></ul>
      <button data-creb-more hidden>Load more</button>
    </div>
    <div data-creb="related" data-creb-max="2" id="rel">
      <div data-creb-item><a href="/">Current page</a></div><div data-creb-item><a href="/press/a">A</a></div><div data-creb-item><a href="/press/b">B</a></div><div data-creb-item><a href="/press/c">C</a></div>
    </div>
    <div data-creb-date="month" id="dt">November 20, 2026</div>
    <div data-creb-date="month" id="dt2">Not a date</div>
    <article data-creb="read-more" id="rm">
      <div id="rmb" data-creb-clamp><p>Long review text</p></div>
      <button data-creb-toggle aria-expanded="false" aria-controls="rmb" hidden>Read more</button>
    </article>
    <div data-creb="rating" data-creb-rating="4.3" id="sr"><span data-creb-rating-fill></span></div>
    <figure data-creb="trend" id="tr" data-creb-trend-unit="M" data-creb-trend-mark-at="1.5" data-creb-trend-mark="Closed">
      <div data-creb-trend-plot></div><p data-creb-trend-readout id="tro">Start</p>
      <table data-creb-trend-data><thead><tr><th>Date</th><th>Series 1</th><th>Series 2</th></tr></thead>
      <tbody><tr><th>30 Jun 2023</th><td>1,000,000</td><td>–</td></tr><tr><th>31 Dec 2023</th><td>2,500,000</td><td>0</td></tr><tr><th>30 Jun 2024</th><td>3,000,000</td><td>4,250,000</td></tr></tbody></table>
    </figure>
    <span id="mt" data-creb-meter="85"></span><span id="mt2" data-creb-meter="140"></span>
    <nav data-creb="section-nav" id="sn"><div><a href="#s1" data-creb-section-link id="sn1">One</a><a href="#s2" data-creb-section-link>Two</a><a href="#nope" data-creb-section-link>Missing</a></div></nav>
    <section id="s1">One</section><section id="s2">Two</section>
  </main>
  <button id="gp-open" data-creb-guide-open>Get the guide</button>
  <div class="c-guide" data-creb="guide-popup" role="dialog" aria-modal="true" id="gp">
    <div data-creb-guide-card>
      <button type="button" data-creb-guide-close id="gp-x">x</button>
      <div data-creb-guide-form-wrap id="gp-wrap">
        <form data-creb-guide-form novalidate id="gp-form">
          <input type="email" name="email" id="gp-email" required data-creb-placeholder="What's your email?">
          <input type="submit" value="Get the guide" id="gp-submit">
        </form>
        <p data-creb-guide-error id="gp-err">Please enter a valid email address.</p>
      </div>
      <div data-creb-guide-done id="gp-done"><h2>Done</h2></div>
    </div>
  </div>
  <div data-creb="bottom-bar" class="is-hidden"></div>
  <div id="burger" data-creb-nav-open="nav-drawer" aria-expanded="false">menu</div>
  <div class="c-drawer" id="nav-drawer" data-creb="nav-drawer" aria-hidden="true">
    <div data-creb-nav-close></div>
    <div role="dialog">
      <div data-creb="nav-root"><div id="dclose" data-creb-nav-close role="button" tabindex="0">x</div><button id="dsub" data-creb-nav-sub="sub-a">Bonds</button><a id="dlink" href="#a">A</a></div>
      <div data-creb="nav-screen" id="sub-a" aria-hidden="true"><button id="dback" data-creb-nav-back>Back</button><a href="#b">B</a></div>
    </div>
  </div>
  <ul data-creb="nav-menu">
    <li data-creb="nav-item" id="ni1"><button id="nt1" data-creb-nav-trigger="np1" aria-expanded="false"><span>Bond</span></button><div data-creb="nav-panel" id="np1"><a id="np1a" href="#p">P</a></div></li>
    <li data-creb="nav-item" id="ni2"><button id="nt2" data-creb-nav-trigger="np2" aria-expanded="false"><span>Company</span></button><div data-creb="nav-panel" id="np2"></div></li>
  </ul>
  <div data-creb="lang" id="lang"><button id="lt" data-creb-lang-trigger="lm" aria-expanded="false">English</button><div data-creb="lang-menu" id="lm"><a href="#en">English</a></div></div>
  <form><input type="tel" name="phone"></form>
  <form class="klaviyo-form" data-klaviyo-list-id="TEST"><input name="email" value="a@b.co"></form>
  <span class="copyright-year"></span>
  <div id="cookie-popup"></div>
  <a id="applink" href="https://app.compoundbanc.com/signup">Open account</a>
  <form id="su" data-creb="signup" data-loc="hiw_hero_form" action="/wf" method="get"><input type="email" name="email" id="su-email"><button type="submit" id="su-go">Get started</button></form>
`;

(async () => {
  // 1. Empty page
  const empty = load('');
  assert.deepStrictEqual(empty.errors, [], 'Errors on empty page: ' + empty.errors.join(' | '));
  assert.ok(empty.d.documentElement.classList.contains('creb-js'), 'creb-js flag set');

  // 2. Full page
  const { w, d, errors } = load(FULL_PAGE, 'https://www.compoundrealestatebonds.com/?utm_source=google&gclid=abc123');
  const $ = (s) => d.querySelector(s);
  const $$ = (s) => Array.from(d.querySelectorAll(s));

  // Calculator: default position = $10,000 → +$850 / $10,850 (matches artifact)
  assert.strictEqual($('[data-creb-out="amount"]').textContent, '$10,000.00', 'Calc amount at 434');
  assert.strictEqual($('[data-creb-out="interest"]').textContent, '+$850', 'Calc interest');
  assert.strictEqual($('[data-creb-out="balance"]').textContent, '$10,850', 'Calc balance');
  // data-creb-start: $100,000 default on a $500–$1M range
  const cs = d.getElementById('calc-start');
  assert.strictEqual(cs.querySelector('[data-creb-out="amount"]').textContent, '$100,000.00', 'Calc start amount');
  assert.strictEqual(cs.querySelector('[data-creb-out="interest"]').textContent, '+$8,500', 'Calc start interest');
  const csIn = cs.querySelector('input'); csIn.value = '1000'; csIn.dispatchEvent(new w.Event('input'));
  assert.strictEqual(cs.querySelector('[data-creb-out="amount"]').textContent, '$1,000,000.00', 'Calc max $1M');
  csIn.value = '0'; csIn.dispatchEvent(new w.Event('input'));
  assert.strictEqual(cs.querySelector('[data-creb-out="amount"]').textContent, '$500.00', 'Calc min $500');
  const range = $('[data-creb-in="amount"]');
  range.value = '1000';
  range.dispatchEvent(new w.Event('input', { bubbles: true }));
  assert.strictEqual($('[data-creb-out="amount"]').textContent, '$500,000.00', 'Calc max');
  assert.strictEqual($('[data-creb-out="interest"]').textContent, '+$42,500', 'Calc max interest');
  range.value = '0';
  range.dispatchEvent(new w.Event('input', { bubbles: true }));
  assert.strictEqual($('[data-creb-out="amount"]').textContent, '$500.00', 'Calc min');
  assert.ok(w.dataLayer.some((e) => e.event === 'calculator_interact'), 'Calc dataLayer event');

  // Reveal: jsdom has no IntersectionObserver → everything shown
  assert.ok($$('[data-creb-reveal]').every((e) => e.classList.contains('is-in')), 'Reveal fallback shows all');

  // FAQ: ARIA wired, one open at a time
  const triggers = $$('[data-faq-trigger]');
  assert.strictEqual(triggers[0].getAttribute('aria-expanded'), 'false', 'FAQ starts closed');
  assert.ok(triggers[0].getAttribute('aria-controls'), 'FAQ aria-controls');
  triggers[0].click();
  assert.strictEqual(triggers[0].getAttribute('aria-expanded'), 'true', 'FAQ opens');
  triggers[1].click();
  assert.strictEqual(triggers[0].getAttribute('aria-expanded'), 'false', 'FAQ closes the other');
  assert.strictEqual(triggers[1].getAttribute('aria-expanded'), 'true', 'FAQ second open');

  // Marquee: track duplicated once, clones hidden from AT
  assert.strictEqual($$('[data-marquee-track] > img').length, 4, 'Marquee cloned');
  assert.notStrictEqual($('[data-creb="fine-fit"]').style.textWrap, undefined);
  assert.ok($('#ff-off').style.textWrap !== 'balance', 'Fine-fit balance off');
  assert.ok($('#rv-prev').disabled && $('#rv-prev').getAttribute('aria-disabled') === 'true', 'Rail prev disabled at start');
  assert.strictEqual($('#rv-next').getAttribute('aria-controls'), 'rv-rail', 'Rail buttons control the rail');
  assert.ok($('#nt').classList.contains('is-in'), 'Notice shown without IntersectionObserver');
  assert.ok($('[data-creb-in="amount"]').style.getPropertyValue('--creb-pv'), 'Calculator sets --creb-pv');
  assert.strictEqual($$('[data-marquee-track] > [aria-hidden="true"]').length, 2, 'Marquee clones aria-hidden');

  // Blog filter on Webflow markup: <a> chips, active chip sets the start, items inside list wrappers
  const wfVis = () => $$('#bf-wf [data-creb-grid] [data-creb-topic]').filter((e) => !e.hidden).map((e) => e.getAttribute('data-creb-topic'));
  assert.deepStrictEqual(wfVis(), ['Start', 'Start'], 'Active chip sets starting filter');
  const ev = new w.MouseEvent('click', { bubbles: true, cancelable: true });
  $('#bf-wf a[data-creb-topic="Grow"]').dispatchEvent(ev);
  assert.ok(ev.defaultPrevented, 'Anchor chip does not follow #');
  assert.deepStrictEqual(wfVis(), ['Grow'], 'Anchor chip filters');

  // Blog filter: page size 2, topic filter, search, show more
  const visible = () => $$('[data-creb-grid] > a').filter((a) => !a.hidden).length;
  assert.strictEqual(visible(), 2, 'Blog first page');
  assert.ok(!$('[data-creb-more]').hidden, 'Show more visible');
  $('[data-creb-more]').click();
  assert.strictEqual(visible(), 4, 'Show more adds a page');
  $('button[data-creb-topic="IRA"]').click();
  assert.strictEqual(visible(), 2, 'Topic filter');
  assert.strictEqual($('button[data-creb-topic="IRA"]').getAttribute('aria-pressed'), 'true', 'Chip pressed');
  $('button[data-creb-topic="All"]').click();
  const s = $('[data-creb-search]');
  s.value = 'surety';
  s.dispatchEvent(new w.Event('input', { bubbles: true }));
  assert.strictEqual(visible(), 1, 'Search');
  s.value = 'zzz';
  s.dispatchEvent(new w.Event('input', { bubbles: true }));
  assert.ok(!$('[data-creb-empty]').hidden, 'Empty state');

  // Nav drawer: opens, aria wired, scroll locked, closes on Esc / close / link
  const burger = $('#burger'), drawer = $('#nav-drawer');
  assert.strictEqual(burger.getAttribute('role'), 'button', 'Burger gets role=button');
  burger.click();
  assert.ok(drawer.classList.contains('is-open'), 'Drawer opens');
  assert.strictEqual(drawer.getAttribute('aria-hidden'), 'false', 'Drawer aria-hidden false');
  assert.strictEqual(burger.getAttribute('aria-expanded'), 'true', 'Burger aria-expanded');
  assert.strictEqual(d.documentElement.style.overflow, 'hidden', 'Scroll locked');
  d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.ok(!drawer.classList.contains('is-open'), 'Esc closes');
  burger.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  assert.ok(drawer.classList.contains('is-open'), 'Enter opens');
  $('#dclose').click();
  assert.ok(!drawer.classList.contains('is-open'), 'Close button closes');
  assert.strictEqual(d.documentElement.style.overflow, '', 'Scroll unlocked');
  burger.click(); $('#dlink').click();
  assert.ok(!drawer.classList.contains('is-open'), 'Link closes');
  // Drawer sub-screens and lock class
  burger.click();
  assert.ok(d.documentElement.classList.contains('is-nav-locked'), 'Lock class set');
  $('#dsub').click();
  assert.ok($('#sub-a').classList.contains('is-on'), 'Sub-screen opens');
  assert.ok($('#nav-drawer [role="dialog"]').classList.contains('is-sub'), 'Panel marked is-sub');
  assert.strictEqual($('[data-creb="nav-root"]').getAttribute('aria-hidden'), 'true', 'Root hidden from AT');
  $('#dback').click();
  assert.ok(!$('#sub-a').classList.contains('is-on'), 'Back closes sub-screen');
  $('#dsub').click(); $('#dclose').click();
  assert.ok(!$('#sub-a').classList.contains('is-on'), 'Closing the drawer resets sub-screens');
  assert.ok(!d.documentElement.classList.contains('is-nav-locked'), 'Lock class removed');

  // Desktop nav menu: click opens, one at a time, Esc and outside click close
  $('#nt1').click();
  assert.ok($('#ni1').classList.contains('is-open'), 'Panel opens on click');
  assert.strictEqual($('#nt1').getAttribute('aria-expanded'), 'true', 'Trigger aria-expanded');
  $('#nt2').click();
  assert.ok(!$('#ni1').classList.contains('is-open') && $('#ni2').classList.contains('is-open'), 'Only one panel open');
  $('#ni2').dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.ok(!$('#ni2').classList.contains('is-open'), 'Esc closes panel');
  $('#nt1').click(); d.body.click();
  assert.ok(!$('#ni1').classList.contains('is-open'), 'Outside click closes panel');
  // Language menu
  $('#lt').click();
  assert.ok($('#lang').classList.contains('is-open'), 'Language menu opens');
  d.body.click();
  assert.ok(!$('#lang').classList.contains('is-open'), 'Language menu closes outside');

  // Load more
  const lmItems = $$('#lm [data-creb-item]');
  assert.deepStrictEqual(lmItems.map((x) => x.hidden), [false, false, true], 'Load more shows first step');
  assert.ok(!$('#lm [data-creb-more]').hidden, 'Load more button shown');
  $('#lm [data-creb-more]').click();
  assert.ok(lmItems.every((x) => !x.hidden), 'Load more reveals the rest');
  assert.ok($('#lm [data-creb-more]').hidden, 'Load more button hides when done');
  assert.strictEqual(d.activeElement.getAttribute('href'), '#c', 'Focus moves to first new item');
  // Related list: current page dropped, capped at max
  assert.deepStrictEqual($$('#rel [data-creb-item]').map((x) => x.hidden), [true, false, false, true], 'Related drops the current item and caps the list');
  // Date format
  assert.strictEqual($('#dt').textContent, 'Nov 2026', 'Dates shown as month and year');
  assert.strictEqual($('#dt').getAttribute('title'), 'November 20, 2026', 'Full date kept in title');
  assert.strictEqual($('#dt2').textContent, 'Not a date', 'Unparseable dates left alone');
  // Read more (jsdom has no layout, so nothing overflows: button stays hidden, text unclamped)
  assert.ok($('#rm [data-creb-toggle]').hidden, 'Read more hidden when text fits');
  assert.ok(!$('#rmb').classList.contains('is-clamped'), 'No clamp when text fits');
  // Star rating
  assert.strictEqual($('#sr [data-creb-rating-fill]').style.width, '86%', 'Star fill matches rating');

  // Meters + section nav
  // Trend chart: drawn from its table, keyboard moves the readout
  assert.strictEqual($('#tr').getAttribute('data-creb-ready'), 'true', 'Trend chart ready');
  assert.strictEqual($$('#tr .c-trend__line').length, 2, 'Trend chart draws one line per series');
  assert.ok($('#tr .c-trend__mark'), 'Trend chart marker drawn');
  var plot = $('#tr [data-creb-trend-plot]');
  plot.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'End', bubbles: true }));
  assert.strictEqual($('#tro').textContent, '30 Jun 2024: Series 1 $3.00M, Series 2 $4.25M.', 'Trend readout at the last date');
  plot.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
  assert.strictEqual($('#tro').textContent, '31 Dec 2023: Series 1 $2.50M, Series 2 $0.', 'Trend readout steps back');
  plot.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
  assert.strictEqual($('#tro').textContent, '30 Jun 2023: Series 1 $1.00M.', 'Trend readout skips empty series');
  plot.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.strictEqual($('#tro').textContent, 'Start', 'Trend readout resets');
  assert.strictEqual($('#mt').style.getPropertyValue('--creb-meter'), '85', 'Meter passes value to CSS');
  assert.strictEqual($('#mt2').style.getPropertyValue('--creb-meter'), '100', 'Meter clamps to 100');
  assert.ok($('#sn1').classList.contains('is-active'), 'Section nav marks the first section');

  // Carried-over modules
  assert.strictEqual($('.copyright-year').textContent, String(new Date().getFullYear()), 'Copyright year');
  assert.ok($('.creb-tel-wrap .creb-tel-flag'), 'Phone input enhanced');
  assert.ok(d.getElementById('cookie-close'), 'Cookie close button injected');

  // Attribution: click IDs + UTMs appended to app links (business critical)
  d.getElementById('applink').dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
  const href = d.getElementById('applink').getAttribute('href');
  assert.ok(href.includes('gclid=abc123') && href.includes('utm_source=google'), 'Attribution appended: ' + href);

  // Sign-up handoff: invalid email blocks, valid email hands off via a decorated app link (no email in URL by default)
  {
    const clicks = [];
    d.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a'); if (a && !a.id) { clicks.push(a.getAttribute('href')); e.preventDefault(); } });
    let wfSubmit = 0;
    d.addEventListener('submit', () => { wfSubmit++; });
    const su = d.getElementById('su');
    d.getElementById('su-email').value = 'nope';
    su.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    assert.strictEqual(d.getElementById('su-email').getAttribute('aria-invalid'), 'true', 'Signup: invalid email flagged');
    assert.strictEqual(clicks.length, 0, 'Signup: no handoff on invalid email');
    d.getElementById('su-email').value = 'investor@example.com';
    su.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    assert.strictEqual(clicks.length, 1, 'Signup: one handoff');
    assert.ok(clicks[0].startsWith('https://app.compoundbanc.com/signup') && clicks[0].includes('gclid=abc123') && clicks[0].includes('utm_source=google'), 'Signup: handoff link decorated by attribution: ' + clicks[0]);
    assert.ok(!clicks[0].includes('investor'), 'Signup: email kept out of the URL');
    assert.strictEqual(wfSubmit, 0, 'Signup: Webflow form handler never sees the submit');
    assert.ok(w.dataLayer.some((e) => e.event === 'signup_start'), 'Signup: dataLayer event');
  }

  // Guide popup: opens from a trigger, traps Esc, validates, submits, shows done
  const gp = d.getElementById('gp');
  assert.ok(d.getElementById('gp-err').hidden && d.getElementById('gp-done').hidden, 'Guide popup: error and done start hidden without the hidden attribute (Webflow strips it)');
  assert.strictEqual(d.getElementById('gp-email').placeholder, "What's your email?", 'Guide popup: placeholder from data attribute');
  d.getElementById('gp-open').dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
  assert.ok(gp.classList.contains('is-open'), 'Guide popup: opens from [data-creb-guide-open]');
  assert.ok(d.documentElement.classList.contains('is-guide-open'), 'Guide popup: locks page scroll');
  assert.strictEqual(w.sessionStorage.getItem('creb_guide_seen'), '1', 'Guide popup: marked seen for the session');
  d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.ok(!d.documentElement.classList.contains('is-guide-open'), 'Guide popup: Esc closes');
  d.getElementById('gp-open').dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
  d.getElementById('gp-form').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  assert.ok(!d.getElementById('gp-err').hidden, 'Guide popup: empty email shows the error');
  d.getElementById('gp-email').value = 'investor@example.com';
  d.getElementById('gp-form').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  await new Promise((r) => setTimeout(r, 50));
  assert.ok(d.getElementById('gp-wrap').hidden && !d.getElementById('gp-done').hidden, 'Guide popup: success state after Klaviyo 202');
  assert.strictEqual(w.localStorage.getItem('creb_guide_done'), '1', 'Guide popup: remembers the request');
  assert.strictEqual(d.getElementById('gp-submit').value, 'Get the guide', 'Guide popup: submit label restored');
  d.getElementById('gp-x').dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
  assert.ok(!d.documentElement.classList.contains('is-guide-open'), 'Guide popup: close button closes');

  // Guide popup auto-opens on every page load (CONFIG.guidePopup.everyLoad),
  // even when it was already seen this session and the guide was requested.
  {
    const g = load('<div class="c-guide" data-creb="guide-popup" id="gp2"><div data-creb-guide-card><button type="button" data-creb-guide-close>x</button></div></div>', null, (win) => {
      win.sessionStorage.setItem('creb_guide_seen', '1');
      win.localStorage.setItem('creb_guide_done', '1');
    });
    g.w.dispatchEvent(new g.w.Event('scroll'));
    assert.ok(g.d.getElementById('gp2').classList.contains('is-open'), 'Guide popup: auto-opens on a new page load despite session/done flags');
    g.d.dispatchEvent(new g.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    g.w.dispatchEvent(new g.w.Event('scroll'));
    assert.ok(!g.d.documentElement.classList.contains('is-guide-open'), 'Guide popup: only auto-opens once per page view');
    const g2 = load('<div class="c-guide" data-creb="guide-popup" id="gp3"><div data-creb-guide-card><button type="button" data-creb-guide-close>x</button></div></div>', 'https://www.compoundrealestatebonds.com/bonds-overview');
    g2.w.dispatchEvent(new g2.w.Event('scroll'));
    assert.ok(!g2.d.getElementById('gp3').classList.contains('is-open'), 'Guide popup: no auto-open off the homepage');
  }

  await new Promise((r) => setTimeout(r, 450));
  assert.deepStrictEqual(errors, [], 'Errors on full page: ' + errors.join(' | '));

  // Phase A page bundle: DS modules only — must not run attribution or inject a cookie banner
  const pageBundle = fs.readFileSync(path.join(__dirname, '..', 'dist', 'creb-page.min.js'), 'utf8');
  const pdom = new JSDOM('<!doctype html><html><body>' + FULL_PAGE + '</body></html>', { runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: new VirtualConsole(), url: 'https://compoundrealestatebonds.com/?gclid=abc123' });
  const pw = pdom.window; const perr = [];
  pw.matchMedia = w.matchMedia; pw.console.error = (...a) => perr.push(a.join(' '));
  pw.eval(pageBundle);
  assert.strictEqual(pw.document.querySelector('[data-creb-out="interest"]').textContent, '+$850', 'Page bundle: calculator');
  assert.ok(!pw.document.getElementById('cookie-close'), 'Page bundle: no cookie banner');
  pw.document.getElementById('applink').dispatchEvent(new pw.MouseEvent('click', { bubbles: true, cancelable: true }));
  assert.ok(!pw.document.getElementById('applink').getAttribute('href').includes('gclid'), 'Page bundle: no attribution (creb-site-code owns it)');
  {
    const pc = [];
    pw.document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a'); if (a && !a.id) { pc.push(a.getAttribute('href')); e.preventDefault(); } });
    pw.document.getElementById('su-email').value = 'investor@example.com';
    pw.document.getElementById('su').dispatchEvent(new pw.Event('submit', { bubbles: true, cancelable: true }));
    assert.deepStrictEqual(pc, ['https://app.compoundbanc.com/signup'], 'Page bundle: signup hands off to the app link (creb-site-code decorates it)');
  }
  await new Promise((r) => setTimeout(r, 450));
  assert.deepStrictEqual(perr, [], 'Page bundle errors: ' + perr.join(' | '));

  // Help Center page: search suggestions, table of contents, link override, share
  {
    const HELP = `
      <div data-creb="help-search" role="search"><input id="hq" data-creb-search-input><ul id="hr" data-creb-search-results hidden></ul></div>
      <div data-creb="help-index"><a data-creb-item href="/help/withdrawal-timeline"><div data-creb-title>How long do withdrawals take?</div><div data-creb-text>Most arrive in 5 to 6 business days.</div><div data-creb-topic>Withdrawals</div></a><a data-creb-item href="/help/lock-up"><div data-creb-title>Is there a lock-up period?</div><div data-creb-text>No.</div><div data-creb-topic>Withdrawals</div></a></div>
      <aside data-creb-toc-box><nav id="toc" data-creb="section-nav" data-creb-toc></nav></aside>
      <section id="liquidity" data-creb-toc-target><h2 data-creb-toc-label>Liquidity</h2></section>
      <section id="how-to-withdraw" data-creb-toc-target><h2 data-creb-toc-label>How to withdraw</h2></section>
      <a id="ov" href="/help/sec-qualified" data-creb-href="/is-creb-legit">Card</a>
      <a id="ovb" href="/help" data-creb-href-base="/help-topic/" data-creb-href="withdrawals">Topic</a>
      <a id="ovx" href="/help/x" data-creb-href="">Card</a>
      <aside data-creb="share"><a id="fb" data-share="facebook" href="#">f</a><a id="cp" data-share="copy" href="#">c</a><span id="st" data-share-status></span></aside>`;
    const h = load(HELP, 'https://crebonds.webflow.io/help/withdrawal-timeline?utm_source=x#top');
    const hd = h.d;
    const toc = hd.querySelectorAll('#toc a');
    assert.strictEqual(toc.length, 2, 'Help: TOC built from targets');
    assert.strictEqual(toc[1].getAttribute('href'), '#how-to-withdraw', 'Help: TOC link target');
    assert.strictEqual(toc[0].textContent, 'Liquidity', 'Help: TOC label');
    assert.strictEqual(hd.getElementById('ov').getAttribute('href'), '/is-creb-legit', 'Help: card link override');
    assert.strictEqual(hd.getElementById('ovb').getAttribute('href'), '/help-topic/withdrawals', 'Help: base + slug override');
    assert.strictEqual(hd.getElementById('ovx').getAttribute('href'), '/help/x', 'Help: empty override ignored');
    assert.strictEqual(hd.getElementById('fb').getAttribute('href'), 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent('https://crebonds.webflow.io/help/withdrawal-timeline'), 'Help: share URL has no query or hash');
    const q = hd.getElementById('hq');
    q.value = 'withdraw';
    q.dispatchEvent(new h.w.Event('input', { bubbles: true }));
    const res = hd.querySelectorAll('#hr .c-help-search__result');
    assert.strictEqual(res.length, 2, 'Help: two suggestions');
    assert.strictEqual(hd.getElementById('hr').hidden, false, 'Help: results shown');
    assert.strictEqual(q.getAttribute('aria-expanded'), 'true', 'Help: combobox expanded');
    q.value = 'zzz';
    q.dispatchEvent(new h.w.Event('input', { bubbles: true }));
    assert.ok(hd.querySelector('#hr .c-help-search__empty'), 'Help: empty state offers contact');
    q.dispatchEvent(new h.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.strictEqual(hd.getElementById('hr').hidden, true, 'Help: Escape closes');
    await new Promise((r) => setTimeout(r, 50));
    assert.deepStrictEqual(h.errors, [], 'Help page errors: ' + h.errors.join(' | '));
  }


  // Education rich text: blank spacer paragraphs removed (ui/rich-text-clean)
  {
    const r = load('<div id="rb" class="c-help-article__body w-richtext"><p>Intro</p><p>\u200d</p><p>&nbsp;</p><p><img src="x.png" alt=""></p><h2>Next</h2><figure><a href="#"><img id="ri" src="y.png" alt=""></a></figure><div style="overflow-x:auto"><table style="width:100%"><tr><th style="background:#000">A</th></tr></table></div></div>', 'https://crebonds.webflow.io/blog/x');
    assert.strictEqual(r.d.querySelectorAll('#rb > p').length, 2, 'Rich text: blank paragraphs removed, text and image kept');
    assert.strictEqual(r.d.getElementById('ri').parentElement.tagName, 'FIGURE', 'Rich text: dead image link unwrapped');
    assert.ok(r.d.querySelector('#rb .c-table > table') && !r.d.querySelector('#rb [style]'), 'Rich text: table in .c-table, inline styles removed');
    assert.deepStrictEqual(r.errors, [], 'Rich text errors: ' + r.errors.join(' | '));
  }

  // Education menus: outside click, another menu, Escape (ui/menu-dismiss)
  {
    const m = load('<details id="m1" class="c-menu" open><summary id="s1">Topics</summary><div id="p1" class="c-menu__panel"><a href="#">a</a></div></details><details id="m2" class="c-menu"><summary id="s2">Search</summary><div class="c-menu__panel">x</div></details><p id="out">page</p>', 'https://crebonds.webflow.io/blog');
    const md = m.d;
    md.getElementById('p1').dispatchEvent(new m.w.MouseEvent('click', { bubbles: true }));
    assert.strictEqual(md.getElementById('m1').open, true, 'Menu: click inside keeps it open');
    md.getElementById('m2').open = true;
    md.getElementById('s2').dispatchEvent(new m.w.MouseEvent('click', { bubbles: true }));
    assert.strictEqual(md.getElementById('m1').open, false, 'Menu: opening another closes the first');
    md.getElementById('out').dispatchEvent(new m.w.MouseEvent('click', { bubbles: true }));
    assert.strictEqual(md.getElementById('m2').open, false, 'Menu: outside click closes');
    md.getElementById('m1').open = true;
    md.dispatchEvent(new m.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.strictEqual(md.getElementById('m1').open, false, 'Menu: Escape closes');
    assert.deepStrictEqual(m.errors, [], 'Menu errors: ' + m.errors.join(' | '));
  }

  // 3. Demo pages: video pop-up and interactive tour (modules/demo)
  {
    const lib = load('<button id="vb" data-creb-video="invest"><img src="x.webp" alt=""></button>', 'https://crebonds.webflow.io/see-a-demo/library');
    lib.d.getElementById('vb').click();
    const vm = lib.d.querySelector('.c-vmodal');
    assert.ok(vm && !vm.hidden, 'Demo: video pop-up opens');
    assert.strictEqual(lib.d.getElementById('vm-title').textContent, 'Invest', 'Demo: video title');
    assert.strictEqual(vm.querySelectorAll('.c-vmodal__chapter').length, 3, 'Demo: chapters listed');
    assert.strictEqual(vm.querySelector('.c-vm__next').textContent, 'Next: Withdraw', 'Demo: up next');
    assert.ok(vm.querySelector('.wistia_embed.wistia_async_yjnv9fw8xn'), 'Demo: Invest plays from Wistia');
    lib.d.dispatchEvent(new lib.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.ok(vm.hidden, 'Demo: Escape closes the pop-up');
    assert.ok(lib.w.dataLayer.some((e) => e.event === 'video_open'), 'Demo: video_open event');

    const tourData = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', 'demo', 'tour', 'tour.json'), 'utf8'));
    const tp = load('<div data-creb="tour"><img data-tour-logo src="logo.svg" alt="CREB"><div data-tour-gate class="w-form"><form><input type="email" name="email"><p data-tour-gate-error hidden>Enter a valid email address.</p><button type="submit">Go</button></form></div></div>',
      'https://crebonds.webflow.io/explore-platform', (w) => { w.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve(tourData) }); });
    await new Promise((r) => setTimeout(r, 30));
    const td = tp.d;
    assert.ok(td.querySelector('.c-tour-bar') && td.querySelector('.c-tour-frame'), 'Tour: shell built');
    assert.ok(td.querySelector('.c-tour-bar__brand img[data-tour-logo]'), 'Tour: Webflow logo moved into the bar');
    assert.ok(!/__LOGO__/.test(td.querySelector('.c-tour-bar__brand').textContent), 'Tour: no logo placeholder text');
    assert.strictEqual(td.querySelectorAll('[data-set-tour]').length, 3, 'Tour: three parts');
    await new Promise((r) => setTimeout(r, 30));
    td.querySelector('.c-tour-screen').dispatchEvent(new tp.w.Event('load'));
    await new Promise((r) => setTimeout(r, 30));
    assert.deepStrictEqual(tp.errors, [], 'Tour errors: ' + tp.errors.join(' | '));
  }

  console.log('✓ Smoke test passed — empty page clean, all modules initialise and respond');
  process.exit(0);
})().catch((err) => {
  console.error('✗ Smoke test failed:', err.message);
  process.exit(1);
});
