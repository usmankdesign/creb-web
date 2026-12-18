/* ==========================================================================
   FAQ accordion (ARIA disclosure pattern)
   Markup:
     <div data-creb="faq">                       (optional data-creb-faq="multi")
       <div class="c-faq__item" data-faq-item>
         <button class="c-faq__trigger" data-faq-trigger>Question <span class="c-faq__icon" data-faq-icon></span></button>
         <div class="c-faq__panel" data-faq-panel><div>Answer…</div></div>
       </div>
     </div>
   Works with <details>/<summary> markup too (native toggle, one-open rule only).
   CSS: styles/motion.css (height transition, icon rotation)
   ========================================================================== */

var uid = 0;

function setOpen(item, open, animate) {
  var trigger = item.querySelector('[data-faq-trigger]');
  var panel = item.querySelector('[data-faq-panel]');
  if (!trigger || !panel) return;

  item.classList.toggle('is-open', open);
  trigger.setAttribute('aria-expanded', open ? 'true' : 'false');

  if (!animate) {
    panel.style.height = open ? 'auto' : '0px';
    panel.hidden = !open;
    return;
  }

  panel.hidden = false;
  var from = panel.getBoundingClientRect().height;
  panel.style.height = 'auto';
  var to = open ? panel.scrollHeight : 0;
  panel.style.height = from + 'px';
  // Force layout so the transition runs from `from`
  panel.getBoundingClientRect();
  panel.style.height = to + 'px';

  var done = function (e) {
    if (e && e.propertyName !== 'height') return;
    panel.removeEventListener('transitionend', done);
    if (open) panel.style.height = 'auto';
    else panel.hidden = true;
  };
  panel.addEventListener('transitionend', done);
  // Fallback if transitions are disabled (reduced motion)
  setTimeout(done, 400);
}

export function initFaq() {
  document.querySelectorAll('[data-creb="faq"]').forEach(function (root) {
    var multi = root.getAttribute('data-creb-faq') === 'multi';

    // Native <details>: enforce one-open only
    var details = root.querySelectorAll('details');
    if (details.length) {
      if (multi) return;
      details.forEach(function (d) {
        d.addEventListener('toggle', function () {
          if (!d.open) return;
          details.forEach(function (o) { if (o !== d) o.open = false; });
        });
      });
      return;
    }

    var items = Array.prototype.slice.call(root.querySelectorAll('[data-faq-item]'));
    items.forEach(function (item) {
      var trigger = item.querySelector('[data-faq-trigger]');
      var panel = item.querySelector('[data-faq-panel]');
      if (!trigger || !panel) return;

      uid += 1;
      var pid = panel.id || 'creb-faq-panel-' + uid;
      var tid = trigger.id || 'creb-faq-trigger-' + uid;
      panel.id = pid;
      trigger.id = tid;
      if (trigger.tagName !== 'BUTTON') {
        trigger.setAttribute('role', 'button');
        trigger.setAttribute('tabindex', '0');
      }
      trigger.setAttribute('aria-controls', pid);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', tid);

      setOpen(item, item.classList.contains('is-open'), false);

      var toggle = function () {
        var open = !item.classList.contains('is-open');
        if (open && !multi) {
          items.forEach(function (o) { if (o !== item && o.classList.contains('is-open')) setOpen(o, false, true); });
        }
        setOpen(item, open, true);
      };

      trigger.addEventListener('click', function (e) { e.preventDefault(); toggle(); });
      trigger.addEventListener('keydown', function (e) {
        if (trigger.tagName === 'BUTTON') return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  });
}
