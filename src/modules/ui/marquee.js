/* ==========================================================================
   Logo marquee ("As featured in")
   Markup:
     <div data-creb="marquee" data-creb-speed="40">   (seconds per logo set, optional; default 40)
       <div class="c-marquee__track" data-marquee-track> …logos… </div>
     </div>
   The logo set is first repeated until it is at least as wide as the bar, then
   that whole run is duplicated once (aria-hidden), so the CSS animation can loop
   at -50% without ever showing an empty stretch, however few logos there are. Pauses on hover/focus; static with reduced motion.
   CSS: styles/motion.css
   ========================================================================== */

export function initMarquee() {
  document.querySelectorAll('[data-creb="marquee"]').forEach(function (root) {
    var track = root.querySelector('[data-marquee-track]');
    if (!track || track.getAttribute('data-creb-cloned') === 'true') return;

    var speed = parseFloat(root.getAttribute('data-creb-speed')) || 40; // seconds per logo set

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    var items = Array.prototype.slice.call(track.children);
    var copy = function (list) {
      list.forEach(function (item) {
        var clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a, button').forEach(function (el) { el.setAttribute('tabindex', '-1'); });
        track.appendChild(clone);
      });
    };
    // Repeat the set until one half of the track covers the bar (widest of bar and window, for resizes).
    var setW = track.scrollWidth, need = Math.max(root.clientWidth, window.innerWidth || 0);
    var reps = setW > 0 ? Math.min(Math.ceil(need / setW), 8) : 1;
    for (var r = 1; r < reps; r++) copy(items);
    copy(Array.prototype.slice.call(track.children));
    // Keep the same pace however many repeats were added: the loop time grows with the run length.
    root.style.setProperty('--creb-marquee-speed', (speed * reps) + 's');
    track.setAttribute('data-creb-cloned', 'true');
  });
}
