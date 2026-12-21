/* ==========================================================================
   UI — Section nav (scroll-spy)
   A sticky in-page nav that marks the section currently in view.

   Markup (Webflow, classes c-subnav*):
     <nav data-creb="section-nav">
       <a href="#overview" data-creb-section-link>Overview</a> …
     </nav>
   Each link's href points at a section id on the same page.
   Effect: the link of the last section whose top has passed the reading line
   (30% down the viewport) gets .is-active and aria-current="true"; at the
   bottom of the page the last section on screen wins, so short closing
   sections still light up. A clicked link is marked at once. On narrow
   screens the active link is scrolled into view inside the horizontally
   scrolling link row. Works for every section nav on the page (subnav, help
   TOC).
   Exits quietly when the nav or its target sections are missing.
   CSS: Webflow classes c-subnav__link / .is-active; styles/bond.css.
   ========================================================================== */

export function initSectionNav() {
  document.querySelectorAll('[data-creb="section-nav"]').forEach(setup);
}

function setup(nav) {
  if (nav.getAttribute('data-creb-spy')) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('[data-creb-section-link]'));
  var pairs = links.map(function (a) {
    var id = (a.getAttribute('href') || '').replace(/^#/, '');
    return { link: a, target: id ? document.getElementById(id) : null };
  }).filter(function (p) { return p.target; });
  if (!pairs.length) return;
  nav.setAttribute('data-creb-spy', 'true');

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

  var locked = 0;
  function update() {
    if (Date.now() < locked) return;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var rects = pairs.map(function (p) { return p.target.getBoundingClientRect(); });
    if (rects.every(function (r) { return !r.height; })) return; // no layout (hidden, or a test DOM)
    var line = vh * 0.3;
    var pick = pairs[0];
    for (var i = 0; i < pairs.length; i++) if (rects[i].top <= line) pick = pairs[i];
    var doc = document.documentElement;
    if (window.pageYOffset + vh >= doc.scrollHeight - 2) {
      for (var j = pairs.length - 1; j >= 0; j--) if (rects[j].top < vh * 0.85) { if (j > pairs.indexOf(pick)) pick = pairs[j]; break; }
    }
    activate(pick);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    (window.requestAnimationFrame || setTimeout)(function () { ticking = false; update(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  pairs.forEach(function (p) {
    p.link.addEventListener('click', function () { activate(p); locked = Date.now() + 900; });
  });
  activate(pairs[0]);
  update();
}
