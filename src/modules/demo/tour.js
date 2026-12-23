/* ==========================================================================
   DEMO — Interactive platform tour (/explore-platform, Ramp pattern)
   Mount: [data-creb="tour"] (Webflow). The module builds the tour shell inside
   it; the only Webflow children it uses are:
     [data-tour-gate]  the email screen (Webflow form, Webflow Forms keeps the
                       submissions); moved into the tour's pop-up until a
                       visitor has entered an email in this browser
     [data-tour-logo]  the header logo image (Webflow asset)
   Data, platform screens and voice-over clips: CONFIG.demo.assets (tour/tour.json).
   Videos (Watch video mode): Wistia IDs CONFIG.demo.videos.tour_<part>_<view>.
   Styles: styles/demo-tour.css. Storage keys: creb_tour_* (localStorage).
   Analytics: dataLayer demo_start / demo_step / demo_lead / demo_cta …
   ========================================================================== */

import { CONFIG } from '../../config.js';
import { mountVideo } from '../../utils/video.js';
import { subscribeToList } from '../../utils/klaviyo.js';

var SHELL = "<header class=\"c-tour-bar\"><div class=\"c-tour-bar__brand\"><a href=\"/see-a-demo\" aria-label=\"Back to See how CREB works\">__LOGO__</a></div><nav class=\"c-tour-bar__mid c-tabs\" aria-label=\"Tour parts\"><button type=\"button\" class=\"c-tabs__btn\" data-set-tour=\"onboarding\" aria-pressed=\"true\"><span class=\"c-tabs__num\">1</span>Onboarding</button><button type=\"button\" class=\"c-tabs__btn\" data-set-tour=\"invest\" aria-pressed=\"false\"><span class=\"c-tabs__num\">2</span>Invest</button><button type=\"button\" class=\"c-tabs__btn\" data-set-tour=\"withdraw\" aria-pressed=\"false\"><span class=\"c-tabs__num\">3</span>Withdraw</button></nav><div class=\"c-tour-bar__end\"><button type=\"button\" class=\"c-bar-link c-tour-bar__view\" data-toggle-mode><svg class=\"c-bar-link__icon\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"6.25\"/><path d=\"M6.75 5.6v4.8L10.4 8z\" fill=\"currentColor\"/></svg><span data-mode-label>Watch video</span></button><div class=\"c-icon-seg c-tour-bar__view\" role=\"group\" aria-label=\"Device\"><button type=\"button\" class=\"c-icon-seg__btn\" data-set-view=\"web\" aria-pressed=\"true\" aria-label=\"Web\" title=\"Web\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"1.75\" y=\"2.75\" width=\"12.5\" height=\"8.5\" rx=\"1.5\"/><path d=\"M5.5 13.75h5\"/></svg></button><button type=\"button\" class=\"c-icon-seg__btn\" data-set-view=\"mobile\" aria-pressed=\"false\" aria-label=\"Mobile platform\" title=\"Mobile platform\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4.25\" y=\"1.75\" width=\"7.5\" height=\"12.5\" rx=\"1.75\"/><path d=\"M7.25 11.75h1.5\"/></svg></button></div><a class=\"c-button is-sm\" data-signup=\"tour_bar\" data-cta=\"primary\" data-loc=\"tour_bar\" href=\"https://app.compoundbanc.com/signup\" target=\"_blank\" rel=\"noopener\">Open account</a></div></header><main class=\"c-tour-main\"><div class=\"c-tour-frame\"><img class=\"c-tour-screen\" alt=\"CREB platform screen with sample data\" draggable=\"false\"><div class=\"c-tour-video c-video-player\" hidden></div><button type=\"button\" class=\"c-voice-btn\" data-toggle-voice aria-pressed=\"true\" aria-label=\"Mute voice-over\" title=\"Voice-over on\"><svg class=\"c-voice-btn__on\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.75 6.25h2.5L8.5 3.5v9L5.25 9.75h-2.5z\"/><path d=\"M10.75 5.75a3.2 3.2 0 0 1 0 4.5M12.5 4a5.6 5.6 0 0 1 0 8\"/></svg><svg class=\"c-voice-btn__off\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.75 6.25h2.5L8.5 3.5v9L5.25 9.75h-2.5z\"/><path d=\"M10.75 6l3 3M13.75 6l-3 3\"/></svg></button><div class=\"c-tour-spot\" hidden><button type=\"button\" class=\"c-tour-hit\"></button></div></div><div class=\"c-chapters\" hidden></div><p class=\"c-tour-note\"></p></main><div class=\"c-tip\" role=\"dialog\" aria-live=\"polite\" hidden></div><div class=\"c-tour-modal\" hidden><div class=\"c-tour-card\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"card-title\"></div></div><section class=\"c-panel-tour\" id=\"tour-panel\" aria-label=\"Platform tour checklist\" aria-hidden=\"true\"><div class=\"c-panel-tour__head\"><div class=\"c-panel-tour__top\"><p class=\"t-ui u-weight-medium\">CREB platform tour</p><button type=\"button\" class=\"c-panel-tour__close\" aria-label=\"Close checklist\"><svg width=\"12\" height=\"12\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M2 2l8 8M10 2l-8 8\"/></svg></button></div><div class=\"c-panel-tour__pct\"><span data-pct>0% complete</span><span>3 parts</span></div><div class=\"c-panel-tour__bar\"><div class=\"c-panel-tour__fill\"></div></div></div><div class=\"c-panel-tour__flows\"></div><div class=\"c-panel-tour__foot\"><a class=\"c-button\" data-signup=\"checklist\" data-cta=\"primary\" data-loc=\"checklist\" href=\"https://app.compoundbanc.com/signup\" target=\"_blank\" rel=\"noopener\">Open your free account</a></div></section><button type=\"button\" class=\"c-launch\" aria-controls=\"tour-panel\" aria-expanded=\"false\"><span class=\"c-launch__label\">Platform tour</span><svg class=\"c-launch__ring\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><circle class=\"c-launch__track\" cx=\"16\" cy=\"16\" r=\"13\"/><circle class=\"c-launch__val\" cx=\"16\" cy=\"16\" r=\"13\"/><text class=\"c-launch__pct\" x=\"16\" y=\"19.5\" text-anchor=\"middle\">0%</text></svg></button>";

export function initTour() {
  var root = document.querySelector('[data-creb="tour"]');
  if (!root || !window.fetch) return;
  fetch(CONFIG.demo.assets + 'tour/tour.json').then(function (r) { return r.json(); })
    .then(function (data) { start(root, data); })
    .catch(function () { root.classList.add('is-failed'); });
}

function start(root, T) {
  var BASE = CONFIG.demo.assets;
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var gate = root.querySelector('[data-tour-gate]');
  var logo = root.querySelector('[data-tour-logo]');
  if (gate) { gate.remove(); var gErr = gate.querySelector('[data-tour-gate-error]'); if (gErr) gErr.hidden = true; }
  if (logo) logo.remove();
  root.innerHTML = SHELL;
  root.classList.add('c-tour');
  document.documentElement.classList.add('is-tour-page');
  var brand = $('.c-tour-bar__brand a');
  if (logo) { logo.classList.add('c-tour-bar__logo'); brand.textContent = ''; brand.appendChild(logo); } else brand.textContent = 'CREB';
  var els = {
    bar: $('.c-tour-bar'), main: $('.c-tour-main'), frame: $('.c-tour-frame'), screen: $('.c-tour-screen'),
    spot: $('.c-tour-spot'), hit: $('.c-tour-hit'), tip: $('.c-tip'), modal: $('.c-tour-modal'), card: $('.c-tour-card'),
    launch: $('.c-launch'), panel: $('.c-panel-tour'), note: $('.c-tour-note'), video: $('.c-tour-video'), chapters: $('.c-chapters')
  };
  var player = null, playerKey = '';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = function () { return window.innerWidth < T.mobileBreakpoint; };

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('creb_tour_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('creb_tour_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var state = {
    tour: 'onboarding', i: 0, mode: 'interactive',
    view: narrow() ? 'mobile' : store.get('view', 'web'),
    seen: store.get('seen', {}),
    lead: false, // the email screen shows on every visit, like Ramp's
    voice: store.get('voice', true)
  };
  var q = new URLSearchParams(location.search);
  if (T.tours[q.get('tour')]) state.tour = q.get('tour');

  function track(event, extra) {
    var d = { event: event, demo_tour: state.tour, demo_view: state.view, demo_step: state.i };
    for (var k in extra || {}) d[k] = extra[k];
    (window.dataLayer = window.dataLayer || []).push(d);
  }
  function signupUrl(loc) {
    var u = new URL(T.signup.url);
    u.searchParams.set('utm_source', T.signup.utm_source);
    u.searchParams.set('utm_medium', T.signup.utm_medium);
    u.searchParams.set('utm_campaign', T.views[state.view].campaign);
    u.searchParams.set('utm_content', loc);
    return u.toString();
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function words(s) {
    var mob = state.view === 'mobile';
    s = esc(s).replace(/\{Click\}/g, mob ? 'Tap' : 'Click').replace(/\{click\}/g, mob ? 'tap' : 'click');
    // Bold the control name that follows "click"/"tap" up to the full stop.
    return s.replace(/\b(click|tap|Click|Tap) ([A-Z][^.]*)\./, '$1 <b>$2</b>.');
  }
  function steps(t) { return T.tours[t || state.tour].steps; }
  function real(t) { return steps(t).filter(function (s) { return !s.type; }); }
  function step() { return steps()[state.i]; }
  function realIndex() { return real().indexOf(step()); }
  function src(s) { return BASE + T.screens + state.view + '/' + s.screen[state.view]; }
  function isSeen(t, id) { return !!(state.seen[t] && state.seen[t][id]); }
  function markSeen() {
    var s = step(); if (s.type) return;
    (state.seen[state.tour] = state.seen[state.tour] || {})[s.id] = 1;
    store.set('seen', state.seen);
  }
  function progress() {
    var total = 0, done = 0;
    Object.keys(T.tours).forEach(function (t) { real(t).forEach(function (s) { total++; if (isSeen(t, s.id)) done++; }); });
    return Math.round(done / total * 100);
  }

  /* ---------- Layout ---------- */
  function size() {
    var mob = state.view === 'mobile';
    var ratio = mob ? T.views.mobile.size[0] / T.views.mobile.size[1] : (state.mode === 'video' ? 16 / 9 : T.views.web.size[0] / T.views.web.size[1]);
    if (mob && state.mode === 'video') ratio = 9 / 16;
    var cs = getComputedStyle(els.main);
    var w = els.main.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var extra = (els.note.offsetHeight ? els.note.offsetHeight + 14 : 0) + (state.mode === 'video' ? els.chapters.offsetHeight + 14 : 0);
    var h = els.main.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - extra - (mob ? 22 : 0);
    // Phones, interactive phone view: the phone fills the width and the stage
    // scrolls under a fixed bar and a fixed step card (scrollToSpot keeps the
    // highlight in view). Elsewhere the frame is fitted to the stage.
    var scroll = phoneScroll();
    root.classList.toggle('is-scroll', scroll);
    if (scroll) {
      document.documentElement.style.setProperty('--tour-tip-h', (els.tip.hidden ? 0 : els.tip.offsetHeight) + 'px');
      var sw = Math.round(w - 22);
      els.frame.style.width = sw + 'px';
      els.frame.style.height = Math.round(sw / ratio) + 'px';
      document.documentElement.style.setProperty('--tour-bar-h', els.bar.offsetHeight + 'px');
      root.classList.toggle('is-docked', state.mode === 'interactive');
      return;
    }
    var dock = narrow() || state.docked;
    root.classList.toggle('is-docked', !!(dock && state.mode === 'interactive'));
    if (narrow() && state.mode === 'interactive' && !(step() && step().type)) h -= (els.tip.offsetHeight || 200) + 8;
    // Phones, phone view: keep the frame (and its 11px bezel) clear of the
    // round progress launcher pinned in the right-hand gutter.
    if (mob && window.innerWidth < 768) {
      var lb = els.launch && els.launch.offsetWidth;
      if (lb) w = Math.min(w, window.innerWidth - 2 * (lb + (parseFloat(getComputedStyle(els.launch).right) || 0) + 6));
    }
    var fw = Math.min(w - (mob ? 22 : 0), h * ratio, 1480), fh = fw / ratio;
    els.frame.style.width = Math.round(fw) + 'px';
    els.frame.style.height = Math.round(fh) + 'px';
    document.documentElement.style.setProperty('--tour-bar-h', els.bar.offsetHeight + 'px');
  }

  function phoneScroll() { return window.innerWidth < 768 && state.view === 'mobile' && state.mode === 'interactive'; }
  // Scroll the stage so the highlight sits in the middle of the area left
  // between the bar and the step card (or near the top if it is taller).
  function scrollToSpot(s) {
    if (!phoneScroll() || !s || s.type) return;
    var h = s.hotspot[state.view], main = els.main;
    var reserve = parseFloat(getComputedStyle(main, '::after').height) || 0;
    var view = main.clientHeight - reserve;
    var top = els.frame.offsetTop + h.y / 100 * els.frame.offsetHeight;
    var hh = h.h / 100 * els.frame.offsetHeight;
    var y = hh + 32 > view ? top - 16 : top + hh / 2 - view / 2;
    y = Math.max(0, Math.min(y, main.scrollHeight - main.clientHeight));
    try { main.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { main.scrollTop = y; }
  }
  function placeTip() {
    var s = step();
    if (!s || s.type || state.mode !== 'interactive') return;
    if (narrow()) { els.tip.dataset.side = 'bottom'; els.tip.style.left = ''; els.tip.style.top = ''; return; }
    if (state.docked) {
      // Docked: bottom of the screen, or top if the highlight sits low.
      var sr = els.spot.getBoundingClientRect(), tt = els.tip.offsetHeight;
      var low = sr.bottom > window.innerHeight - tt - 48;
      els.tip.dataset.side = low ? 'top' : 'bottom';
      els.tip.style.left = ''; els.tip.style.top = low ? (els.bar.offsetHeight + 16) + 'px' : '';
      return;
    }
    var r = els.spot.getBoundingClientRect(), t = els.tip, gap = 18, pad = 16;
    var tw = t.offsetWidth, th = t.offsetHeight, W = window.innerWidth, H = window.innerHeight;
    var side, x, y;
    // No room beside the highlight: dock the card under the screen instead of covering it.
    if (r.right + gap + tw + pad > W && r.left - gap - tw - pad < 0) { state.docked = true; size(); placeTip(); return; }
    if (r.right + gap + tw + pad <= W) { side = 'right'; x = r.right + gap; y = r.top + r.height / 2 - th / 2; }
    else if (r.left - gap - tw - pad >= 0) { side = 'left'; x = r.left - gap - tw; y = r.top + r.height / 2 - th / 2; }
    else if (r.bottom + gap + th + pad <= H) { side = 'bottom'; y = r.bottom + gap; x = r.left + r.width / 2 - tw / 2; }
    else { side = 'top'; y = r.top - gap - th; x = r.left + r.width / 2 - tw / 2; }
    var minY = els.bar.offsetHeight + pad;
    x = Math.max(pad, Math.min(x, W - tw - pad));
    y = Math.max(minY, Math.min(y, H - th - pad));
    t.dataset.side = side; t.style.left = Math.round(x) + 'px'; t.style.top = Math.round(y) + 'px';
    var c = t.querySelector('.c-tip__caret');
    if (side === 'left' || side === 'right') { c.style.top = Math.max(14, Math.min(th - 28, r.top + r.height / 2 - y - 7)) + 'px'; c.style.left = side === 'right' ? '-7px' : ''; }
    else { c.style.left = Math.max(14, Math.min(tw - 28, r.left + r.width / 2 - x - 7)) + 'px'; c.style.top = side === 'bottom' ? '-7px' : ''; }
  }

  /* ---------- Rendering ---------- */
  function setScreen(url) {
    if (els.screen.getAttribute('src') === url) return Promise.resolve();
    return new Promise(function (res) {
      var img = new Image();
      img.onload = img.onerror = function () {
        els.screen.src = url;
        if (!reduce) { els.screen.classList.remove('is-swap'); void els.screen.offsetWidth; els.screen.classList.add('is-swap'); }
        res();
      };
      img.src = url;
    });
  }
  function preload() {
    var n = steps()[state.i + 1];
    if (n) { var i = new Image(); i.src = src(n); }
  }

  // About 7 seconds a step, as in the narrated videos.
  function est(t, long) {
    var sec = real(t).length * 7, m = Math.round(sec / 60);
    if (sec < 50) return long ? 'Under a minute' : 'Est. <1 min';
    return long ? 'About ' + m + (m === 1 ? ' minute' : ' minutes') : 'Est. ' + m + ' min';
  }
  function chapterMeta(t) {
    var list = [], seen = {};
    real(t).forEach(function (s) { if (!seen[s.chapter]) { seen[s.chapter] = 1; list.push(s.chapter); } });
    return list;
  }

  function showModal(html) {
    els.card.innerHTML = html;
    els.modal.hidden = false;
    requestAnimationFrame(function () { els.modal.classList.add('is-shown'); });
    var b = els.card.querySelector('[data-autofocus]'); if (b) setTimeout(function () { b.focus({ preventScroll: true }); }, 60);
  }
  function hideModal() { els.modal.classList.remove('is-shown'); els.modal.hidden = true; if (gate && gate.parentNode === els.card) gate.remove(); }

  function render() {
    if (!state.lead) { state.i = 0; state.mode = 'interactive'; }
    root.classList.toggle('is-gated', !state.lead);
    var s = step();
    root.dataset.view = state.view;
    root.dataset.mode = state.mode;
    syncBar();
    if (state.mode === 'video') { hush(); return renderVideo(); }
    els.video.hidden = true; if (player) player.pause(); els.screen.hidden = false; els.chapters.hidden = true;
    size();
    setScreen(src(s)).then(function () {
      if (s.type) {
        els.spot.hidden = true; els.tip.classList.remove('is-shown'); els.tip.hidden = true;
        if (!state.lead) showGate(); else showModal(s.type === 'modal' ? introHtml(s) : endHtml(s));
      } else {
        hideModal();
        var h = s.hotspot[state.view];
        els.spot.hidden = false;
        els.spot.style.left = h.x + '%'; els.spot.style.top = h.y + '%';
        els.spot.style.width = h.w + '%'; els.spot.style.height = h.h + '%';
        els.hit.setAttribute('aria-label', s.title + ': continue');
        renderTip(s);
      }
      markSeen(); renderPanel(); preload(); speak(s);
      track('demo_step', { demo_step_id: s.id });
    });
  }

  /* ---------- Voice-over: one narrated clip per step, read when the step opens. ---------- */
  var voice = new Audio(); voice.preload = 'auto';
  function speak(s) {
    var url = s && ((state.view === 'mobile' && s.voiceM) || s.voice); if (url) url = BASE + url;
    if (!state.voice || !state.lead || state.mode !== 'interactive' || !url || document.hidden) { voice.pause(); return; }
    if (voice.dataset.src === url && !voice.paused) return;
    voice.pause(); voice.dataset.src = url; voice.src = url; voice.currentTime = 0;
    voice.play().catch(function () {});
  }
  function hush() { voice.pause(); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); });

  function renderTip(s) {
    state.docked = false;
    var n = realIndex() + 1, total = real().length;
    var acts = /\{[Cc]lick\}/.test(s.text);
    els.tip.hidden = false;
    els.tip.innerHTML =
      '<span class="c-tip__caret" aria-hidden="true"></span>' +
      '<div class="c-tip__meta"><span class="t-label c-tip__chapter">' + esc(T.chapters[s.chapter]) + '</span><span class="t-label c-tip__count">' + n + ' of ' + total + '</span></div>' +
      '<h2 class="t-h6 c-tip__title" id="tip-title">' + esc(s.title) + '</h2>' +
      '<p class="t-body-sm c-tip__text">' + words(s.text) + '</p>' +
      '<div class="c-tip__bar" aria-hidden="true"><div class="c-tip__fill" style="width:' + (n / total * 100) + '%"></div></div>' +
      '<div class="c-tip__nav">' +
        (n > 1 ? '<button type="button" class="c-button is-outline is-sm" data-act="back">Back</button>' : '<span class="c-tip__hint">' + (acts ? (state.view === 'mobile' ? 'Tap' : 'Click') + ' the highlight or Next' : 'Use ← → keys') + '</span>') +
        '<button type="button" class="c-button is-sm" data-act="next" data-autofocus>' + (n === total ? 'Finish' : 'Next') + '</button>' +
      '</div>';
    els.tip.setAttribute('aria-labelledby', 'tip-title');
    els.tip.classList.remove('is-shown');
    requestAnimationFrame(function () {
      size(); placeTip(); els.tip.classList.add('is-shown'); scrollToSpot(s);
      setTimeout(placeTip, reduce ? 0 : 420);
    });
  }

  // Email gate before the tour on every visit, like Ramp's.
  // The gate is the Webflow block [data-tour-gate]: its form posts to Webflow
  // Forms as usual; this handler validates first and also sends the email to
  // Klaviyo (live hosts only, when CONFIG.demo.leadListId is set).
  function showGate() {
    els.card.innerHTML = '';
    if (gate) { els.card.appendChild(gate); gate.hidden = false; }
    els.modal.hidden = false;
    requestAnimationFrame(function () { els.modal.classList.add('is-shown'); });
  }
  if (gate) gate.addEventListener('submit', function (e) {
    var f = e.target, i = f.querySelector('input[type="email"]'), err = gate.querySelector('[data-tour-gate-error]');
    var v = i ? i.value.trim() : '';
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (i) i.setAttribute('aria-invalid', String(!ok));
    if (err) err.hidden = ok;
    if (!ok) { e.preventDefault(); e.stopImmediatePropagation(); if (i) i.focus(); return; }
    var C = CONFIG.demo;
    if (C.leadListId && C.liveHosts.indexOf(location.hostname) !== -1) {
      subscribeToList(C.leadListId, { email: v, properties: { lead_source: C.leadSource } }).catch(function () {});
    }
    if (i) i.blur(); // drop the keyboard (and any browser zoom) before the tour starts
    state.lead = true;
    track('demo_lead', { demo_lead_source: 'tour_gate' });
    state.i = 0; speak(step()); // start the first clip inside the click so browsers allow sound
    setTimeout(render, 0);      // after Webflow's own submit handler has run
  }, true);

  function introHtml(s) {
    var tours = Object.keys(T.tours), idx = tours.indexOf(state.tour);
    var items = chapterMeta(state.tour).map(function (c, k) {
      var count = real().filter(function (x) { return x.chapter === c; }).length;
      return '<li><span>' + (k + 1) + '</span>' + esc(T.chapters[c]) + '<em>' + count + ' steps</em></li>';
    }).join('');
    var other = tours[(idx + 1) % tours.length];
    return '<p class="t-overline u-color-accent">Part ' + (idx + 1) + ' of ' + tours.length + ' · ' + est(state.tour, true) + '</p>' +
      '<h2 class="t-h4 c-tour-card__title" id="card-title">' + esc(s.title) + '</h2>' +
      '<p class="t-body c-tour-card__text">' + esc(s.text) + '</p>' +
      '<ol class="c-tour-card__list">' + items + '</ol>' +
      '<div class="c-tour-card__actions"><button type="button" class="c-button is-secondary" data-act="next">' + esc(s.button) + '</button>' +
      '<button type="button" class="c-tour-card__link" data-act="tour" data-tour="' + other + '">Skip to ' + esc(T.tours[other].label) + '</button></div>';
  }

  function endHtml(s) {
    var ok = '<span class="c-tour-card__done" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17 19 7"/></svg></span>';
    var acts;
    if (s.next) {
      acts = '<button type="button" class="c-button is-secondary" data-act="tour" data-tour="' + s.next + '">' + esc(s.button) + '</button>' +
        '<a class="c-button is-outline" href="' + signupUrl('end_' + state.tour) + '" target="_blank" rel="noopener" data-cta="primary" data-loc="tour_end">' + esc(s.cta) + '</a>';
    } else {
      acts = '<a class="c-button is-secondary" href="' + signupUrl('end_' + state.tour) + '" target="_blank" rel="noopener" data-cta="primary" data-loc="tour_end">' + esc(s.button) + '</a>' +
        (s.other ? '<button type="button" class="c-button is-outline" data-act="tour" data-tour="' + s.other + '">' + esc(s.otherLabel) + '</button>' : '');
    }
    return ok + '<h2 class="t-h4 c-tour-card__title" id="card-title">' + esc(s.title) + '</h2>' +
      '<p class="t-body c-tour-card__text">' + esc(s.text) + '</p>' +
      '<div class="c-tour-card__actions">' + acts + '<button type="button" class="c-tour-card__link" data-act="replay">' + esc(s.secondary) + '</button></div>';
  }

  /* ---------- Video mode (Wistia) ---------- */
  function renderVideo() {
    hideModal(); els.spot.hidden = true; els.tip.hidden = true; els.screen.hidden = true;
    els.video.hidden = false; els.chapters.hidden = false;
    var view = state.view, vt = T.tours[state.tour].video || state.tour, key = vt + '_' + view;
    var meta = T.videoMeta[vt][view];
    var start = 0, from = T.tours[state.tour].videoFrom;
    if (from) meta.chapters.forEach(function (c) { if (c.id === from) start = c.t; });
    if (playerKey !== key) {
      if (player) player.destroy();
      playerKey = key;
      player = mountVideo(els.video, { id: CONFIG.demo.videos['tour_' + key], poster: BASE + T.video + key + '_poster.jpg' });
      player.onTime(markChapter);
      els.video.dataset.tour = '';
    }
    if (els.video.dataset.tour !== state.tour) { els.video.dataset.tour = state.tour; player.seek(start); markChapter(start); }
    els.chapters.innerHTML = '<button type="button" class="c-chapters__btn" data-t="0"><time>0:00</time>Intro</button>' + meta.chapters.map(function (c) {
      var m = Math.floor(c.t / 60), sec = ('0' + Math.floor(c.t % 60)).slice(-2);
      return '<button type="button" class="c-chapters__btn" data-t="' + c.t + '"><time>' + m + ':' + sec + '</time>' + esc(c.label) + '</button>';
    }).join('');
    size(); markChapter(player.time());
    track('demo_video', { demo_video: key });
  }
  function markChapter(t) {
    var btns = els.chapters.querySelectorAll('.c-chapters__btn'), cur = 0;
    t = t || 0;
    btns.forEach(function (b, k) { if (t >= +b.dataset.t) cur = k; });
    btns.forEach(function (b, k) { b.classList.toggle('is-active', k === cur); });
  }

  /* ---------- Panel ---------- */
  function renderPanel() {
    var pct = progress(), C = 2 * Math.PI * 13;
    $('.c-launch__val').style.strokeDasharray = C;
    $('.c-launch__val').style.strokeDashoffset = C * (1 - pct / 100);
    var pctEl = $('.c-launch__pct');
    pctEl.textContent = pct + '%';
    pctEl.classList.toggle('is-full', pct >= 100); // three digits: smaller so it stays inside the ring
    $('.c-panel-tour__fill').style.width = pct + '%';
    $('[data-pct]').textContent = pct + '% complete';
    var html = Object.keys(T.tours).map(function (t, k) {
      var rs = real(t), done = rs.filter(function (s) { return isSeen(t, s.id); }).length;
      var cur = t === state.tour ? step() : null;
      var items = chapterMeta(t).map(function (c) {
        var cs = rs.filter(function (s) { return s.chapter === c; });
        var cDone = cs.every(function (s) { return isSeen(t, s.id); });
        var isCur = cur && cur.chapter === c;
        return '<li><button type="button" class="c-flow__item' + (cDone ? ' is-done' : '') + (isCur ? ' is-current' : '') + '" data-act="chapter" data-tour="' + t + '" data-chapter="' + c + '">' +
          '<span class="c-flow__check" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.2 5 8.5 9.5 3.5"/></svg></span>' +
          esc(T.chapters[c]) + (cDone ? '<span class="u-visually-hidden"> (done)</span>' : '') + '</button></li>';
      }).join('');
      return '<div class="c-flow' + (done === rs.length ? ' is-done' : '') + (t === state.tour ? ' is-current' : '') + '">' +
        '<button type="button" class="c-flow__head" data-act="tour" data-tour="' + t + '"><span class="c-flow__num" role="img" aria-label="' + (done === rs.length ? 'Done' : 'Not done') + '">' + (done === rs.length ? '<svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2 5 8.5 9.5 3.5"/></svg>' : '') + '</span>' +
        '<span class="c-flow__copy"><span class="c-flow__title">' + esc(T.tours[t].label) + '</span><span class="c-flow__meta">' + rs.length + ' steps<span aria-hidden="true">·</span><svg class="c-flow__clock" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 4.75V8l2.25 1.5"/></svg>' + est(t) + '</span></span>' +
        '<svg class="c-flow__go" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg></button>' +
        '<ul class="c-flow__list">' + items + '</ul></div>';
    }).join('');
    $('.c-panel-tour__flows').innerHTML = html;
  }
  function togglePanel(open) {
    var o = open === undefined ? !els.panel.classList.contains('is-open') : open;
    els.panel.classList.toggle('is-open', o);
    els.launch.setAttribute('aria-expanded', String(o));
    els.panel.setAttribute('aria-hidden', String(!o));
    if (o) track('demo_checklist_open');
  }

  function syncBar() {
    root.querySelectorAll('[data-set-tour]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setTour === state.tour)); });
    root.querySelectorAll('[data-set-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setView === state.view)); });
    var ml = root.querySelector('[data-mode-label]');
    if (ml) ml.textContent = state.mode === 'video' ? 'Interactive tour' : 'Watch video';
    root.querySelectorAll('[data-toggle-voice]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(state.voice)); b.hidden = state.mode !== 'interactive' || !state.lead;
      b.setAttribute('aria-label', state.voice ? 'Mute voice-over' : 'Turn on voice-over');
      b.title = state.voice ? 'Voice-over on' : 'Voice-over off';
    });
    root.querySelectorAll('[data-set-tour]').forEach(function (b) {
      var rs = real(b.dataset.setTour); b.classList.toggle('is-done', rs.every(function (x) { return isSeen(b.dataset.setTour, x.id); }));
    });
    root.querySelectorAll('[data-signup]').forEach(function (a) { a.href = signupUrl(a.dataset.signup); });
  }

  /* ---------- Actions ---------- */
  function go(i) {
    var n = steps().length;
    state.i = Math.max(0, Math.min(n - 1, i));
    if (state.i === n - 1) track('demo_complete');
    render();
  }
  function setTour(t, chapter) {
    state.tour = t; state.i = 0;
    if (chapter) state.i = steps().findIndex(function (s) { return s.chapter === chapter; });
    if (state.mode === 'video' && chapter) { state.mode = 'interactive'; }
    render();
  }
  function act(name, el) {
    if (name === 'next') { if (!step().type || step().type === 'modal') go(state.i + 1); }
    else if (name === 'back') go(state.i - 1);
    else if (name === 'tour') { togglePanel(false); setTour(el.dataset.tour); }
    else if (name === 'chapter') { togglePanel(false); setTour(el.dataset.tour, el.dataset.chapter); }
    else if (name === 'replay') go(0);
  }

  root.addEventListener('click', function (e) {
    var a = e.target.closest('[data-act]');
    if (a) { e.preventDefault(); act(a.dataset.act, a); return; }
    var c = e.target.closest('[data-cta]');
    if (c) track('demo_cta', { demo_cta: c.dataset.loc || '' });
    var b = e.target.closest('[data-set-tour]');
    if (b) { setTour(b.dataset.setTour); return; }
    b = e.target.closest('[data-set-view]');
    if (b) { state.view = b.dataset.setView; store.set('view', state.view); render(); return; }
    b = e.target.closest('[data-toggle-voice]');
    if (b) { state.voice = !state.voice; store.set('voice', state.voice); syncBar(); if (state.voice) { voice.dataset.src = ''; speak(step()); } else hush(); track('demo_voice', { demo_voice: state.voice ? 'on' : 'off' }); return; }
    b = e.target.closest('[data-toggle-mode]');
    if (b) { state.mode = state.mode === 'video' ? 'interactive' : 'video'; if (state.mode === 'interactive' && player) player.pause(); render(); return; }
    b = e.target.closest('[data-set-mode]');
    if (b) { state.mode = b.dataset.setMode; if (state.mode === 'interactive' && player) { player.pause(); } render(); return; }
    b = e.target.closest('.c-chapters__btn');
    if (b) { if (player) { player.seek(+b.dataset.t); player.play(); } return; }
    if (e.target.closest('.c-launch')) { togglePanel(); return; }
    if (e.target.closest('.c-panel-tour__close')) { togglePanel(false); return; }
    if (els.panel.classList.contains('is-open') && !e.target.closest('.c-panel-tour')) togglePanel(false);
  });
  els.hit.addEventListener('click', function () { go(state.i + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'Escape') { togglePanel(false); return; }
    if (state.mode !== 'interactive') return;
    if (e.key === 'ArrowRight') { e.preventDefault(); act('next'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (state.i > 0) go(state.i - 1); }
  });
  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (narrow() && state.view !== 'mobile') { state.view = 'mobile'; render(); return; }
      state.docked = false; size(); placeTip(); scrollToSpot(step());
    }, 80);
  });

  els.note.textContent = T.disclaimer;
  render();
  track('demo_start');
}
