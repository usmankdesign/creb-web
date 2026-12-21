/* ==========================================================================
   Table of contents — builds in-page links from the headings on the page
   Markup (Webflow):
     <nav data-creb="section-nav" data-creb-toc>      (links are added here)
     …
     <section id="liquidity" data-creb-toc-target>
       <h2 data-creb-toc-label>Liquidity</h2> …
   CMS lists can't write "#slug" links through the API, so each group's id is
   bound to its slug and this module writes one link per target, in order.
   It runs before section-nav, which then marks the group in view. With
   fewer than two targets the nav is removed (nothing to navigate).
   CSS: styles/help.css (.c-help-toc__link)
   ========================================================================== */

export function initHelpToc() {
  document.querySelectorAll('[data-creb-toc]').forEach(function (nav) {
    if (nav.getAttribute('data-creb-ready')) return;
    var targets = Array.prototype.slice.call(document.querySelectorAll('[data-creb-toc-target]')).filter(function (t) { return t.id; });
    var box = nav.closest('[data-creb-toc-box]') || nav;
    if (targets.length < 2) { box.hidden = true; return; }
    var frag = document.createDocumentFragment();
    targets.forEach(function (t) {
      var label = t.querySelector('[data-creb-toc-label]');
      var a = document.createElement('a');
      a.className = 'c-help-toc__link';
      a.href = '#' + t.id;
      a.setAttribute('data-creb-section-link', '');
      a.setAttribute('data-loc', nav.getAttribute('data-creb-toc-loc') || 'help_toc');
      a.textContent = (label ? label.textContent : t.id).trim();
      frag.appendChild(a);
    });
    nav.appendChild(frag);
    nav.setAttribute('data-creb-ready', 'true');
  });
}
