/* ==========================================================================
   UI — Section nav (scroll-spy)
   A sticky in-page nav that marks the section currently in view.

   Markup (Webflow, classes c-subnav*):
     <nav data-creb="section-nav">
       <a href="#overview" data-creb-section-link>Overview</a> …
     </nav>
   Each link's href points at a section id on the same page.
   Effect: the link of the section crossing the upper third of the viewport
   gets .is-active and aria-current="true"; on narrow screens the active link
   is scrolled into view inside the horizontally scrolling link row.
   Exits quietly when the nav or its target sections are missing.
   CSS: Webflow classes c-subnav__link / .is-active; styles/bond.css.
   ========================================================================== */

export function initSectionNav() {
  var nav = document.querySelector('[data-creb="section-nav"]');
  if (!nav || !('IntersectionObserver' in window)) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('[data-creb-section-link]'));
  var pairs = links.map(function (a) {
    var id = (a.getAttribute('href') || '').replace(/^#/, '');
    return { link: a, target: id ? document.getElementById(id) : null };
  }).filter(function (p) { return p.target; });
  if (!pairs.length) return;

  var current = null;
  function activate(pair) {
    if (pair === current) return;
    current = pair;
    pairs.forEach(function (p) {
      var on = p === pair;
      p.link.classList.toggle('is-active', on);
      if (on) p.link.setAttribute('aria-current', 'true'); else p.link.removeAttribute('aria-current');
    });
    var row = pair.link.parentElement;
    if (row && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: pair.link.offsetLeft - 20, behavior: 'smooth' });
    }
  }

  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    for (var i = 0; i < pairs.length; i++) {
      if (visible[pairs[i].target.id]) { activate(pairs[i]); return; }
    }
  }, { rootMargin: '-30% 0px -65% 0px' });
  pairs.forEach(function (p) { io.observe(p.target); });
  activate(pairs[0]);
}
