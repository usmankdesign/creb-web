/* ==========================================================================
   Blog filter: topic chips + search + "Show more"
   Markup:
     <div data-creb="blog-filter" data-creb-page-size="12">
       <div class="creb-chips"><button data-creb-topic="All" class="is-active">All</button>…</div>
                                   (chips may be <a>; the is-active chip sets the starting filter)
       <input type="search" data-creb-search>
       <div data-creb-grid> <a class="creb-blog-card" data-creb-topic="Bonds & yield">…</a> … </div>
       <p data-creb-empty hidden>No articles match.</p>
       <button data-creb-more>Show more articles</button>
       <span data-creb-count></span>   (optional: total number of cards)
     </div>
   Card text for search = its own text content (title, excerpt, chip). Works on
   a Webflow CMS Collection List: put data-creb-topic on the item via a field.
   ========================================================================== */

export function initBlogFilter() {
  document.querySelectorAll('[data-creb="blog-filter"]').forEach(function (root) {
    var grid = root.querySelector('[data-creb-grid]');
    if (!grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-creb-topic]'));
    // Chips are any [data-creb-topic] outside the grid: Webflow renders its
    // Button element as <a>, so the tag cannot be relied on.
    var chips = Array.prototype.slice.call(root.querySelectorAll('[data-creb-topic]')).filter(function (el) { return !grid.contains(el); });
    var search = root.querySelector('[data-creb-search]');
    var empty = root.querySelector('[data-creb-empty]');
    var more = root.querySelector('[data-creb-more]');
    var pageSize = parseInt(root.getAttribute('data-creb-page-size'), 10) || 12;
    var count = root.querySelector('[data-creb-count]');
    if (count) count.textContent = String(cards.length);

    var activeChip = chips.filter(function (c) { return c.classList.contains('is-active'); })[0];
    var topic = activeChip ? activeChip.getAttribute('data-creb-topic') : 'All';
    var limit = pageSize;
    var haystack = cards.map(function (c) { return (c.textContent || '').replace(/\s+/g, ' ').toLowerCase(); });

    var render = function () {
      var q = search ? search.value.trim().toLowerCase() : '';
      var matched = 0;
      cards.forEach(function (card, i) {
        var ok = (topic === 'All' || card.getAttribute('data-creb-topic') === topic) && (!q || haystack[i].indexOf(q) > -1);
        if (ok) matched += 1;
        card.hidden = !(ok && matched <= limit);
      });
      if (empty) empty.hidden = matched !== 0;
      if (more) more.hidden = matched <= limit;
    };

    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.classList.contains('is-active') ? 'true' : 'false');
      chip.addEventListener('click', function (e) {
        e.preventDefault();
        topic = chip.getAttribute('data-creb-topic');
        limit = pageSize;
        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        render();
      });
    });

    if (search) search.addEventListener('input', function () { limit = pageSize; render(); });
    if (more) more.addEventListener('click', function (e) { e.preventDefault(); limit += pageSize; render(); });

    render();
  });
}
