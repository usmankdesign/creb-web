/* ==========================================================================
   Nav menu (desktop mega panels + language menu)
   Markup (CO / Layout / Header):
     <ul data-creb="nav-menu">
       <li data-creb="nav-item">
         <button data-creb-nav-trigger="panel-id" aria-expanded="false" aria-controls="panel-id">…</button>
         <div data-creb="nav-panel" id="panel-id">…</div>
       </li>
     </ul>
     <div data-creb="lang">
       <button data-creb-lang-trigger="menu-id" aria-expanded="false">…</button>
       <div data-creb="lang-menu" id="menu-id">…</div>
     </div>
   Panels open on hover (CSS, pointer devices) and on click / Enter / Space
   (.is-open on the item). Esc, a click outside or focus leaving the item
   closes it. Like the live site, a panel that would overflow the viewport
   is shifted left to stay CONFIG.nav.panelEdge px inside it, and --cx is
   set so the caret still points at its trigger. CSS: styles/components.css (Header section).
   ========================================================================== */

import { CONFIG } from '../../config.js';

function caretX(item) {
  var menu = item.closest('[data-creb="nav-menu"]');
  var trigger = item.querySelector('[data-creb-nav-trigger]');
  var panel = item.querySelector('[data-creb="nav-panel"]');
  if (!menu || !trigger || !panel) return;
  var label = trigger.firstElementChild || trigger;
  var r = label.getBoundingClientRect();
  var m = menu.getBoundingClientRect();
  if (!r.width) return;
  var vw = document.documentElement.clientWidth || window.innerWidth;
  var shift = Math.min(0, vw - CONFIG.nav.panelEdge - (m.left + panel.offsetWidth));
  shift = Math.max(shift, CONFIG.nav.panelEdge - m.left);
  panel.style.left = shift ? Math.round(shift) + 'px' : '';
  panel.style.setProperty('--cx', Math.round(r.left + r.width / 2 - m.left - shift) + 'px');
}

function toggler(root, trigger, openClass) {
  function set(open) {
    root.classList.toggle(openClass, open);
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  return set;
}

export function initNavMenu() {
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-creb="nav-item"]'));
  var setters = [];

  items.forEach(function (item) {
    var trigger = item.querySelector('[data-creb-nav-trigger]');
    if (!trigger) return;
    var set = toggler(item, trigger, 'is-open');
    setters.push(set);

    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      var open = !item.classList.contains('is-open');
      setters.forEach(function (s) { s(false); });
      if (open) caretX(item);
      set(open);
    });
    item.addEventListener('mouseenter', function () { caretX(item); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && item.classList.contains('is-open')) { set(false); trigger.focus(); }
    });
    item.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !item.contains(e.relatedTarget)) set(false);
    });
    document.addEventListener('click', function (e) {
      if (!item.contains(e.target)) set(false);
    });
    caretX(item);
  });

  if (items.length) {
    window.addEventListener('resize', function () { items.forEach(caretX); });
  }

  document.querySelectorAll('[data-creb="lang"]').forEach(function (lang) {
    var trigger = lang.querySelector('[data-creb-lang-trigger]');
    if (!trigger) return;
    var set = toggler(lang, trigger, 'is-open');
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      set(!lang.classList.contains('is-open'));
    });
    lang.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lang.classList.contains('is-open')) { set(false); trigger.focus(); }
    });
    lang.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !lang.contains(e.relatedTarget)) set(false);
    });
    document.addEventListener('click', function (e) {
      if (!lang.contains(e.target)) set(false);
    });
  });
}
