/* ==========================================================================
   Nav drawer (mobile and tablet menu)
   Markup:  <div data-creb="nav-drawer" id="nav-drawer" aria-hidden="true">
              <div data-creb-nav-close></div>            overlay
              <div role="dialog"> … <div data-creb-nav-close role="button"> … links … </div>
            </div>
            Opener anywhere: <div data-creb-nav-open="nav-drawer" role="button" aria-expanded="false">
   Opens with .is-open, locks page scroll, moves focus into the panel, keeps
   Tab inside it, closes on Esc / overlay / close button / any link, and
   returns focus to the opener. CSS: styles/components.css (.c-drawer.is-open).
   ========================================================================== */

var FOCUSABLE = 'a[href], button:not([disabled]), [role="button"], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function activate(el, fn) {
  el.addEventListener('click', fn);
  el.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); }
  });
}

export function initNavDrawer() {
  document.querySelectorAll('[data-creb="nav-drawer"]').forEach(function (drawer) {
    var id = drawer.id;
    var openers = Array.prototype.slice.call(document.querySelectorAll('[data-creb-nav-open]'))
      .filter(function (o) { return !id || o.getAttribute('data-creb-nav-open') === id; });
    if (!openers.length) return;
    var lastOpener = null;

    function focusables() {
      return Array.prototype.slice.call(drawer.querySelectorAll(FOCUSABLE))
        .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    }

    function set(open, opener) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      openers.forEach(function (o) { o.setAttribute('aria-expanded', open ? 'true' : 'false'); });
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) {
        lastOpener = opener || openers[0];
        var f = focusables();
        if (f.length) setTimeout(function () { f[0].focus(); }, 50);
      } else if (lastOpener) {
        lastOpener.focus();
      }
    }

    openers.forEach(function (o) {
      if (!o.hasAttribute('tabindex') && o.tagName !== 'A' && o.tagName !== 'BUTTON') o.setAttribute('tabindex', '0');
      if (!o.hasAttribute('role') && o.tagName !== 'BUTTON') o.setAttribute('role', 'button');
      activate(o, function () { set(true, o); });
    });
    drawer.querySelectorAll('[data-creb-nav-close]').forEach(function (c) { activate(c, function () { set(false); }); });
    drawer.querySelectorAll('a[href]').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });

    drawer.addEventListener('keydown', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') { set(false); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) set(false);
    });
  });
}
