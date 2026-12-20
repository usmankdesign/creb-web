/* ==========================================================================
   Star rating — fills a 5-star row to the rating's share
   Markup:
     <div data-creb="rating" data-creb-rating="4.7">
       <span class="…stars-base">★★★★★</span>
       <span class="…stars-fill" data-creb-rating-fill>★★★★★</span>
     </div>
   Sets the fill element's width to rating / 5 (clamped 0–100%). The rating
   value lives in the markup next to the visible score, so the number shown
   and the stars always agree. Without JS the fill shows the full 5 stars.
   ========================================================================== */

export function initStarRating() {
  document.querySelectorAll('[data-creb-rating]').forEach(function (el) {
    var fill = el.querySelector('[data-creb-rating-fill]');
    var r = parseFloat(el.getAttribute('data-creb-rating'));
    if (!fill || isNaN(r)) return;
    var pct = Math.max(0, Math.min(100, (r / 5) * 100));
    fill.style.width = pct.toFixed(2) + '%';
  });
}
