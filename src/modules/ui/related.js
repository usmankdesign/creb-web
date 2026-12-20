/* ==========================================================================
   Related list — drops the item for the page you are on, then caps the list
   Markup (Webflow collection list on a CMS template page):
     <div data-creb="related" data-creb-max="3">   (collection list wrapper)
       … <div data-creb-item><a href="/press/slug">…</a></div> …
     </div>
   Webflow can't filter "not the current item" through the API, so the list
   fetches one extra item; this module removes the one whose link matches the
   current path and hides anything past `max`. Exits quietly when absent.
   CSS: styles/testimonials.css ([data-creb-item][hidden])
   ========================================================================== */

function clean(p) {
  return (p || '').replace(/\/+$/, '') || '/';
}

export function initRelated() {
  var here = clean(window.location.pathname);
  document.querySelectorAll('[data-creb="related"]').forEach(function (root) {
    var max = parseInt(root.getAttribute('data-creb-max'), 10) || 3;
    var shown = 0;
    root.querySelectorAll('[data-creb-item]').forEach(function (item) {
      var a = item.querySelector('a[href]');
      var path = '';
      if (a) {
        try { path = clean(new URL(a.getAttribute('href'), window.location.href).pathname); } catch (e) { path = ''; }
      }
      if (path === here || shown >= max) { item.hidden = true; return; }
      shown += 1;
    });
  });
}
