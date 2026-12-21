/* ==========================================================================
   Fine-print fit
   Markup:  <p class="creb-type-fine" data-creb="fine-fit">…</p>
   Shrink-wraps the block to its longest line and balances the line breaks,
   so a two-line disclaimer reads as two even lines centred under its card.
   data-creb-balance="off" keeps the natural line breaks and only shrink-wraps
   (homepage legal lines, matching the approved artifact).
   On phones (≤767) it steps aside: fine print runs full width, centred.
   It never changes the font size (fine print stays ≥ 10.5px, spec §2.3).
   ========================================================================== */

var phone = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;

function fit(el) {
  el.style.maxWidth = '';
  // Phones: fine print runs full width, centred (components.css); no shrink-wrap.
  if (phone && phone.matches) return;
  if (el.getAttribute('data-creb-balance') !== 'off') el.style.textWrap = 'balance';
  // Measure the rendered lines, then cap the width at the widest one
  if (!document.createRange) return;
  var range = document.createRange();
  if (typeof range.getClientRects !== 'function') return; // very old engines: balance only
  range.selectNodeContents(el);
  var rects = range.getClientRects();
  var widest = 0;
  for (var i = 0; i < rects.length; i++) widest = Math.max(widest, rects[i].width);
  if (widest > 0) el.style.maxWidth = Math.ceil(widest + 1) + 'px';
}

export function initFineFit() {
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-creb="fine-fit"]'));
  if (!els.length) return;

  var run = function () { els.forEach(fit); };
  run();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);

  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(run, 150);
  });
}
