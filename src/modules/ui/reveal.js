/* ==========================================================================
   Reveal on scroll
   Markup:  any element with [data-creb-reveal]. Optional data-creb-reveal="group"
            on a parent staggers its [data-creb-reveal] children (60ms steps).
   CSS:     styles/motion.css
   Each element reveals once. Without IntersectionObserver, or with reduced
   motion, everything is shown immediately.
   ========================================================================== */

export function initReveal() {
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-creb-reveal]'));
  if (!els.length) return;

  // Stagger index inside groups
  document.querySelectorAll('[data-creb-reveal-group]').forEach(function (group) {
    group.querySelectorAll('[data-creb-reveal]').forEach(function (el, i) {
      el.style.setProperty('--creb-reveal-i', String(Math.min(i, 8)));
    });
  });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  els.forEach(function (el) {
    // Already on screen at load: show without waiting for a scroll
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
    else io.observe(el);
  });
}
