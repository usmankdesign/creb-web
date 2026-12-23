/* ==========================================================================
   Card rails (homepage "How it works", "Customer stories", steps; HIW, IRA)
   Markup:
     <div id="review-rail" data-creb="rail" tabindex="0"> …cards… </div>
     <div data-creb-rail-for="review-rail">
       <button data-creb-rail-prev aria-label="Previous">…</button>
       <button data-creb-rail-next aria-label="Next">…</button>
     </div>
   A rail without an id (or without a bar) still gets the scroll guard.
   - Prev / next move to the previous / next card's snap point. Targets are
     worked out from the cards' real positions and clamped to the scroll range,
     so a click can never push the rail past the first or last card (iOS Safari
     overshoots with scrollBy + snap and can leave the cards stranded off to one
     side).
   - Scroll guard: when scrolling settles outside the range, or between snap
     points, the rail is put back on the nearest card.
   - Buttons get disabled (and aria-disabled) at either end; clicks never
     follow the link Webflow gives buttons (href="#"). The whole
     control is hidden from assistive tech when the rail does not scroll.
   - Arrow keys move the rail when it has focus.
   CSS: rail snapping / overscroll in styles/home.css and hiw.css,
        disabled button state in styles/home.css.
   ========================================================================== */

function maxScroll(rail) {
  return Math.max(0, rail.scrollWidth - rail.clientWidth);
}

/* Snap points: each card's left edge minus the rail's scroll padding, clamped.
   Duplicates (cards that all fit at the end) collapse into one stop. */
function stops(rail) {
  var pad = parseFloat(getComputedStyle(rail).scrollPaddingLeft) || 0;
  var max = maxScroll(rail);
  var base = rail.getBoundingClientRect().left - rail.scrollLeft;
  var out = [];
  Array.prototype.forEach.call(rail.children, function (card) {
    if (!card.getBoundingClientRect().width) return;
    var x = card.getBoundingClientRect().left - base - pad;
    x = Math.round(Math.min(max, Math.max(0, x)));
    if (!out.length || Math.abs(out[out.length - 1] - x) > 2) out.push(x);
  });
  if (!out.length) out.push(0);
  return out;
}

function nearest(list, x) {
  var best = 0;
  for (var i = 1; i < list.length; i++) {
    if (Math.abs(list[i] - x) < Math.abs(list[best] - x)) best = i;
  }
  return best;
}

export function initRails() {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-creb="rail"]').forEach(function (rail) {
    var bars = rail.id ? document.querySelectorAll('[data-creb-rail-for="' + rail.id + '"]') : [];
    var prevs = [], nexts = [];
    Array.prototype.forEach.call(bars, function (bar) {
      bar.querySelectorAll('[data-creb-rail-prev]').forEach(function (b) { prevs.push(b); });
      bar.querySelectorAll('[data-creb-rail-next]').forEach(function (b) { nexts.push(b); });
      bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-controls', rail.id); });
    });

    var moving = false;
    var moveTimer;
    var scrollTo = function (x, smooth) {
      if (Math.abs(x - rail.scrollLeft) < 1) return;
      if (smooth && !reduce) {
        moving = true;
        clearTimeout(moveTimer);
        moveTimer = setTimeout(function () { moving = false; settle(); }, 700);
      }
      try { rail.scrollTo({ left: x, behavior: smooth && !reduce ? 'smooth' : 'auto' }); }
      catch (e) { rail.scrollLeft = x; }
    };

    var go = function (dir) {
      var list = stops(rail);
      var i = nearest(list, rail.scrollLeft);
      // When resting between two stops, the first click goes to the one in the
      // direction of travel rather than skipping it.
      if (dir > 0 && list[i] > rail.scrollLeft + 2) i -= 1;
      if (dir < 0 && list[i] < rail.scrollLeft - 2) i += 1;
      var j = Math.min(list.length - 1, Math.max(0, i + dir));
      scrollTo(list[j], true);
    };

    var set = function (btns, off) {
      btns.forEach(function (b) {
        b.disabled = off;
        b.setAttribute('aria-disabled', off ? 'true' : 'false');
      });
    };
    var sync = function () {
      var max = maxScroll(rail);
      set(prevs, rail.scrollLeft <= 2);
      set(nexts, rail.scrollLeft >= max - 2);
      Array.prototype.forEach.call(bars, function (bar) { bar.setAttribute('aria-hidden', max <= 1 ? 'true' : 'false'); });
    };

    // Put the rail back inside its range / on a card once scrolling has settled.
    var settle = function () {
      sync();
      if (moving) return;
      var max = maxScroll(rail);
      var x = rail.scrollLeft;
      if (x < 0 || x > max) { scrollTo(Math.min(max, Math.max(0, x)), false); return; }
      var list = stops(rail);
      var target = list[nearest(list, x)];
      if (Math.abs(target - x) > 2) scrollTo(target, !reduce);
    };

    prevs.forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); if (b.getAttribute('aria-disabled') !== 'true') go(-1); }); });
    nexts.forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); if (b.getAttribute('aria-disabled') !== 'true') go(1); }); });
    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });

    var touching = false;
    rail.addEventListener('touchstart', function () { touching = true; moving = false; }, { passive: true });
    rail.addEventListener('touchend', function () { touching = false; }, { passive: true });

    var t;
    rail.addEventListener('scroll', function () {
      sync();
      clearTimeout(t);
      t = setTimeout(function () { if (!touching) settle(); }, 140);
    }, { passive: true });
    if ('onscrollend' in window) rail.addEventListener('scrollend', function () { moving = false; if (!touching) settle(); });

    window.addEventListener('resize', function () { scrollTo(Math.min(maxScroll(rail), rail.scrollLeft), false); sync(); });
    sync();
  });
}

/* Notification cards inside the benefit stack slide in once their card is
   40% in view. Markup: [data-creb="notice"] inside [data-creb="benefit"]. */
export function initNotices() {
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-creb="notice"]'));
  if (!els.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (n) { n.classList.add('is-in'); });
    return;
  }
  els.forEach(function (n) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { n.classList.add('is-in'); io.disconnect(); }
      });
    }, { threshold: 0.4 });
    io.observe(n.closest('[data-creb="benefit"]') || n);
  });
}
