/* ==========================================================================
   Logo marquee ("As featured in")
   Markup:
     <div data-creb="marquee" data-creb-speed="40">   (seconds per loop, optional)
       <div class="c-marquee__track" data-marquee-track> …logos… </div>
     </div>
   The track content is duplicated once (aria-hidden) so the CSS animation can
   loop at -50% without a gap. Pauses on hover/focus; static with reduced motion.
   CSS: styles/motion.css
   ========================================================================== */

export function initMarquee() {
  document.querySelectorAll('[data-creb="marquee"]').forEach(function (root) {
    var track = root.querySelector('[data-marquee-track]');
    if (!track || track.getAttribute('data-creb-cloned') === 'true') return;

    var speed = parseFloat(root.getAttribute('data-creb-speed'));
    if (speed > 0) root.style.setProperty('--creb-marquee-speed', speed + 's');

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    var items = Array.prototype.slice.call(track.children);
    items.forEach(function (item) {
      var clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button').forEach(function (el) { el.setAttribute('tabindex', '-1'); });
      track.appendChild(clone);
    });
    track.setAttribute('data-creb-cloned', 'true');
  });
}
