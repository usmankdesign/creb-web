/* ==========================================================================
   Read more — clamps long text and adds a toggle only when it overflows
   Markup:
     <article data-creb="read-more">
       <div id="body-1" data-creb-clamp>…long text…</div>
       <button data-creb-toggle aria-expanded="false" aria-controls="body-1" hidden>Read more</button>
     </article>
   The clamp itself (5 lines) is in CSS on `.is-clamped`. Without JS the full
   text shows and the button stays hidden. Hidden cards (load-more) are
   checked again when they are revealed and on resize.
   CSS: styles/testimonials.css ([data-creb-clamp].is-clamped > *)
   ========================================================================== */

var LABEL_MORE = 'Read more';
var LABEL_LESS = 'Show less';

function check(card) {
  var body = card.querySelector('[data-creb-clamp]');
  var btn = card.querySelector('[data-creb-toggle]');
  if (!body || !btn) return;
  if (btn.getAttribute('aria-expanded') === 'true') return;   // user opened it
  if (!body.getClientRects().length) return;                    // not visible yet (hidden by load-more)
  body.classList.add('is-clamped');
  var text = body.firstElementChild || body;
  var overflows = text.scrollHeight > text.clientHeight + 2;
  btn.hidden = !overflows;
  if (!overflows) body.classList.remove('is-clamped');
}

export function initReadMore() {
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-creb="read-more"]'));
  if (!cards.length) return;

  cards.forEach(function (card) {
    var body = card.querySelector('[data-creb-clamp]');
    var btn = card.querySelector('[data-creb-toggle]');
    if (!body || !btn || card.getAttribute('data-creb-ready')) return;
    card.setAttribute('data-creb-ready', 'true');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      body.classList.toggle('is-clamped', !open);
      btn.textContent = open ? LABEL_LESS : LABEL_MORE;
    });
    check(card);
  });

  var recheck = function () { cards.forEach(check); };
  document.addEventListener('creb:revealed', recheck);
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(recheck, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(recheck);
}
