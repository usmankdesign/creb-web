/* ==========================================================================
   Nav drawer (mobile and tablet menu)
   Markup:  <div data-creb="nav-drawer" id="nav-drawer" aria-hidden="true">
              <div data-creb-nav-close></div>            overlay
              <div role="dialog"> … <div data-creb-nav-close role="button"> … links … </div>
            </div>
            Opener anywhere: <div data-creb-nav-open="nav-drawer" role="button" aria-expanded="false">
   Sub-screens (live-site pattern): a root screen [data-creb="nav-root"] and
   screens [data-creb="nav-screen" id="x"]; [data-creb-nav-sub="x"] slides a
   screen in (.is-on, panel .is-sub), [data-creb-nav-back] returns.
   While open, <html> gets .is-nav-locked (scroll lock, header above page).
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

    var panel = drawer.querySelector('[role="dialog"]') || drawer;
    var root = drawer.querySelector('[data-creb="nav-root"]');
    var screens = Array.prototype.slice.call(drawer.querySelectorAll('[data-creb="nav-screen"]'));
    var lastSub = null;

    function focusables() {
      return Array.prototype.slice.call(drawer.querySelectorAll(FOCUSABLE))
        .filter(function (el) {
          var hidden = el.closest('[aria-hidden="true"]');
          return (!hidden || hidden === drawer) && (el.offsetParent !== null || el === document.activeElement);
        });
    }

    function showScreen(id, from) {
      var target = null;
      screens.forEach(function (sc) {
        var on = sc.id === id;
        if (on) target = sc;
        sc.classList.toggle('is-on', on);
        sc.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      panel.classList.toggle('is-sub', !!target);
      if (root) root.setAttribute('aria-hidden', target ? 'true' : 'false');
      if (target) {
        lastSub = from || null;
        var f = target.querySelector(FOCUSABLE);
        if (f) setTimeout(function () { f.focus(); }, 50);
      } else if (from) {
        from.focus();
      }
    }

    function set(open, opener) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      openers.forEach(function (o) { o.setAttribute('aria-expanded', open ? 'true' : 'false'); });
      document.documentElement.style.overflow = open ? 'hidden' : '';
      document.documentElement.classList.toggle('is-nav-locked', open);
      if (!open && screens.length) showScreen(null);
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
    drawer.querySelectorAll('[data-creb-nav-sub]').forEach(function (b) {
      activate(b, function () { showScreen(b.getAttribute('data-creb-nav-sub'), b); });
    });
    drawer.querySelectorAll('[data-creb-nav-back]').forEach(function (b) {
      activate(b, function () { showScreen(null, lastSub); });
    });
    // Real navigation links close the drawer; in-drawer controls (sub-screen, back, close,
    // href="#") must not, or a sub-menu would open and the drawer shut in the same tap.
    drawer.querySelectorAll('a[href]').forEach(function (a) {
      if (a.hasAttribute('data-creb-nav-sub') || a.hasAttribute('data-creb-nav-back') || a.hasAttribute('data-creb-nav-close')) return;
      if (a.getAttribute('href') === '#') return;
      a.addEventListener('click', function () { set(false); });
    });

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
