/* ==========================================================================
   Mobile bottom bar (Open account + Book a call)
   Markup:  <div data-creb="bottom-bar" class="c-bottom-bar is-hidden">…</div>
   Hidden while the hero is on screen and again once the footer comes into
   view (as in the artifact), shown in between. Hero = [data-creb-hero], else
   the first section in <main>; footer = [data-creb="footer"], else <footer>.
   Fallback without IntersectionObserver: show after 80% of a viewport of scroll.
   CSS: styles/motion.css (.is-hidden), styles/components.css (shadow, safe area)
   ========================================================================== */

export function initBottomBar() {
  var bar = document.querySelector('[data-creb="bottom-bar"]');
  if (!bar) return;

  var hero = document.querySelector('[data-creb-hero]') || document.querySelector('main section');
  var footer = document.querySelector('[data-creb="footer"]') || document.querySelector('footer');
  var state = { hero: !!hero, footer: false };
  var update = function () { bar.classList.toggle('is-hidden', state.hero || state.footer); };

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === hero) state.hero = en.isIntersecting;
        if (en.target === footer) state.footer = en.isIntersecting;
      });
      update();
    }, { threshold: 0 });
    if (hero) io.observe(hero);
    if (footer) io.observe(footer);
    update();
    return;
  }

  var onScroll = function () { bar.classList.toggle('is-hidden', window.scrollY < window.innerHeight * 0.8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
