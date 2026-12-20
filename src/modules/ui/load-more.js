/* ==========================================================================
   Load more — shows a list a few items at a time
   Markup:
     <div data-creb="load-more" data-creb-step="3">
       <ul> <li data-creb-item>…</li> … </ul>
       <button data-creb-more hidden>Load more</button>
     </div>
   Items past the first `step` get the `hidden` attribute; each click reveals
   the next `step` and moves focus to the first newly shown item (its first
   link or heading) so keyboard and screen-reader users land on new content.
   The button stays hidden when everything already fits.
   CSS: styles/testimonials.css ([data-creb-item][hidden])
   ========================================================================== */

function focusTarget(item) {
  var t = item.querySelector('a[href], button, h2, h3');
  if (!t) return;
  if (!/^(A|BUTTON)$/.test(t.tagName)) t.setAttribute('tabindex', '-1');
  try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); }
}

export function initLoadMore() {
  document.querySelectorAll('[data-creb="load-more"]').forEach(function (root) {
    if (root.getAttribute('data-creb-ready')) return;
    var items = Array.prototype.slice.call(root.querySelectorAll('[data-creb-item]'));
    var btn = root.querySelector('[data-creb-more]');
    var step = parseInt(root.getAttribute('data-creb-step'), 10) || 3;
    if (!btn || !items.length) return;
    root.setAttribute('data-creb-ready', 'true');
    var shown = Math.min(step, items.length);

    function render() {
      items.forEach(function (it, i) { it.hidden = i >= shown; });
      btn.hidden = shown >= items.length;
    }
    render();

    btn.addEventListener('click', function () {
      var first = items[shown];
      shown = Math.min(items.length, shown + step);
      render();
      if (first) focusTarget(first);
      // Newly shown content may need its own clamp check (read-more)
      root.dispatchEvent(new CustomEvent('creb:revealed', { bubbles: true }));
    });
  });
}
