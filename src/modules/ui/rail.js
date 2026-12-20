/* ==========================================================================
   Card rails (homepage "How it works", "Customer stories", steps)
   Markup:
     <div id="review-rail" data-creb="rail" tabindex="0"> …cards… </div>
     <div data-creb-rail-for="review-rail">
       <button data-creb-rail-prev aria-label="Previous">…</button>
       <button data-creb-rail-next aria-label="Next">…</button>
     </div>
   - Prev / next scroll by one card (card width + gap), smoothly unless the
     visitor prefers reduced motion.
   - Buttons get disabled (and aria-disabled) at either end, and the whole
     control is hidden from assistive tech when the rail does not scroll.
   - Arrow keys move the rail when it has focus.
   CSS: Webflow classes c-rail-bar*, disabled state in styles/home.css.
   ========================================================================== */

function step(rail) {
  var first = rail.firstElementChild;
  if (!first) return rail.clientWidth;
  var gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
  return first.getBoundingClientRect().width + gap;
}

export function initRails() {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-creb="rail"]').forEach(function (rail) {
    if (!rail.id) return;
    var bars = document.querySelectorAll('[data-creb-rail-for="' + rail.id + '"]');
    var prevs = [], nexts = [];
    bars.forEach(function (bar) {
      bar.querySelectorAll('[data-creb-rail-prev]').forEach(function (b) { prevs.push(b); });
      bar.querySelectorAll('[data-creb-rail-next]').forEach(function (b) { nexts.push(b); });
      bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-controls', rail.id); });
    });

    var go = function (dir) {
      rail.scrollBy({ left: dir * step(rail), behavior: reduce ? 'auto' : 'smooth' });
    };
    var set = function (btns, off) {
      btns.forEach(function (b) {
        b.disabled = off;
        b.setAttribute('aria-disabled', off ? 'true' : 'false');
      });
    };
    var sync = function () {
      var max = rail.scrollWidth - rail.clientWidth;
      set(prevs, rail.scrollLeft <= 1);
      set(nexts, rail.scrollLeft >= max - 1);
      bars.forEach(function (bar) { bar.setAttribute('aria-hidden', max <= 1 ? 'true' : 'false'); });
    };

    prevs.forEach(function (b) { b.addEventListener('click', function () { go(-1); }); });
    nexts.forEach(function (b) { b.addEventListener('click', function () { go(1); }); });
    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    var t;
    rail.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(sync, 60); }, { passive: true });
    window.addEventListener('resize', sync);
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
