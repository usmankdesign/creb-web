/* ==========================================================================
   Mobile bottom bar (Open account + Call)
   Markup:  <div data-creb="bottom-bar" class="creb-bottom-bar is-hidden">…</div>
   Stays hidden while the page's hero is on screen, shows once it has scrolled
   away, hides again when it returns. Hero = [data-creb-hero], else the first
   section in <main>. Fallback without IntersectionObserver: show after 80% of
   a viewport of scroll.
   CSS: styles/motion.css (.is-hidden)
   ========================================================================== */

export function initBottomBar() {
  var bar = document.querySelector('[data-creb="bottom-bar"]');
  if (!bar) return;

  var hero = document.querySelector('[data-creb-hero]') || document.querySelector('main section');
  var show = function (visible) { bar.classList.toggle('is-hidden', !visible); };

  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      show(!entries[0].isIntersecting);
    }, { threshold: 0 }).observe(hero);
    return;
  }

  var onScroll = function () { show(window.scrollY > window.innerHeight * 0.8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
