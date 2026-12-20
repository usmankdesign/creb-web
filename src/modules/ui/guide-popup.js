/* ==========================================================================
   UI — Bond guide popup
   A modal that offers the investor guide PDF in exchange for an email.

   Opens:  on CONFIG.guidePopup.autoOpenPaths only (homepage), when the visitor has read CONFIG.guidePopup.scrollRatio of the
           page (desktop/tablet only), on every page load when
           CONFIG.guidePopup.everyLoad is true (else once per browser
           session), or any time from an element with [data-creb-guide-open].
           With skipAfterRequest it stops auto-opening for someone who
           already requested the guide. Never opens over the mobile menu.
   Submit: subscribes the email to the Bond Guide Klaviyo list (with stored
           UTMs / click IDs; only on CONFIG.guidePopup.liveHosts, so the
           dev site never sends leads), starts the PDF download, pushes
           "bond_guide_download" to the dataLayer, shows the done state.
   A11y:   role="dialog" + aria-modal, focus moves in and is trapped,
           Esc / overlay / close button dismiss, focus returns to the
           element that had it, page scroll is locked while open.

   Markup (Webflow, classes c-guide*):
     [data-creb="guide-popup"]              overlay (display:none in Webflow)
       [data-creb-guide-card]               card (clicks inside never close)
       [data-creb-guide-close]              close button(s)
       [data-creb-guide-form-wrap]          form state
         form[data-creb-guide-form] > input[type=email] + button[type=submit]
         [data-creb-guide-error]            error line (hidden)
       [data-creb-guide-done]               success state (hidden)
   Optional: data-pdf-url on the overlay overrides CONFIG.guidePopup.pdfUrl.
   CSS: styles/guide-popup.css
   ========================================================================== */

import { CONFIG } from '../../config.js';
import { subscribeToList } from '../../utils/klaviyo.js';
import { safeGet, safeSet } from '../../utils/storage.js';

var C = CONFIG.guidePopup;
var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

function sessionGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
function sessionSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

function push(event, extra) {
  if (!window.dataLayer) return;
  var o = { event: event, form_name: C.leadSource, form_location: 'guide_popup' };
  if (extra) for (var k in extra) o[k] = extra[k];
  window.dataLayer.push(o);
}

function downloadPdf(url) {
  var a = document.createElement('a');
  a.href = url;
  a.download = C.pdfName;
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function attribution() {
  var p = {};
  CONFIG.attribution.trackedKeys.forEach(function (k) { p[k] = safeGet(k) || ''; });
  p.landing_page = location.href;
  p.referrer = document.referrer || '';
  p.lead_source = C.leadSource;
  p.form_location = 'guide_popup';
  p.form_submitted_at = new Date().toISOString();
  return p;
}

function setLabel(btn, text) {
  if (!btn) return;
  if (btn.tagName === 'INPUT') btn.value = text;
  else btn.textContent = text;
}

function visible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); }

export function initGuidePopup() {
  var root = document.querySelector('[data-creb="guide-popup"]');
  if (!root || root.getAttribute('data-creb-ready')) return;
  root.setAttribute('data-creb-ready', '1');

  var card = root.querySelector('[data-creb-guide-card]') || root;
  var form = root.querySelector('[data-creb-guide-form]');
  var wrap = root.querySelector('[data-creb-guide-form-wrap]');
  var done = root.querySelector('[data-creb-guide-done]');
  var err = root.querySelector('[data-creb-guide-error]');
  var pdfUrl = root.getAttribute('data-pdf-url') || C.pdfUrl;

  // Set the start state here, not in the markup: Webflow drops the `hidden`
  // attribute when it publishes, so the error line and the done state would
  // otherwise show from the start.
  if (wrap) wrap.hidden = false;
  if (done) done.hidden = true;
  if (err) err.hidden = true;
  var isOpen = false;
  var shown = false; // opened at least once on this page view
  var lastFocus = null;
  var closeTimer = null;

  function open(source) {
    if (isOpen) return;
    if (document.querySelector('.c-drawer.is-open')) return;
    isOpen = true;
    shown = true;
    clearTimeout(closeTimer);
    sessionSet(C.seenKey, '1');
    lastFocus = document.activeElement;
    root.classList.add('is-open');
    document.documentElement.classList.add('is-guide-open');
    // next frame so the entry transition runs from the closed state
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-shown'); }); });
    var first = root.querySelector('input[type="email"]') || card.querySelector(FOCUSABLE);
    if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }, 60);
    push('guide_popup_view', { trigger: source });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove('is-shown');
    document.documentElement.classList.remove('is-guide-open');
    var ms = parseFloat(getComputedStyle(root).transitionDuration) * 1000 || 0;
    closeTimer = setTimeout(function () { root.classList.remove('is-open'); }, ms);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); } }
  }

  root.addEventListener('click', function (e) {
    if (e.target.closest('[data-creb-guide-close]') || !card.contains(e.target)) {
      e.preventDefault();
      close();
    }
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-creb-guide-open]');
    if (!t) return;
    e.preventDefault();
    open('button');
  });

  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(card.querySelectorAll(FOCUSABLE), visible);
    if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === a || !card.contains(document.activeElement))) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });

  // Scroll trigger: desktop/tablet; once per page load (everyLoad) or once
  // per session; optionally never after a request.
  var seen = function () { return !C.everyLoad && sessionGet(C.seenKey); };
  var path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  var autoHere = !C.autoOpenPaths || C.autoOpenPaths.indexOf(path) !== -1;
  if (autoHere && !seen() && !(C.skipAfterRequest && safeGet(C.doneKey))) {
    var onScroll = function () {
      if (window.innerWidth < C.autoOpenMinWidth) return;
      var de = document.documentElement;
      var read = (window.pageYOffset + window.innerHeight) / Math.max(de.scrollHeight, 1);
      if (read >= C.scrollRatio) {
        window.removeEventListener('scroll', onScroll);
        if (!shown && !seen()) open('scroll');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (!form) return;
  // Webflow's form input has no placeholder field in the API; the copy lives
  // in data-creb-placeholder so it stays editable in the Designer.
  var field = form.querySelector('input[type="email"]');
  if (field && !field.placeholder && field.getAttribute('data-creb-placeholder')) {
    field.placeholder = field.getAttribute('data-creb-placeholder');
  }

  form.addEventListener('submit', function (e) {
    // stopPropagation keeps Webflow's delegated form handler from also
    // posting the email to Webflow's form inbox.
    e.preventDefault();
    e.stopPropagation();
    var input = form.querySelector('input[type="email"]');
    var btn = form.querySelector('[type="submit"]');
    var email = input ? input.value.trim() : '';
    if (err) err.hidden = true;
    if (!input || !input.checkValidity() || !email) {
      if (err) { err.textContent = 'Please enter a valid email address.'; err.hidden = false; }
      if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
      return;
    }
    if (input) input.removeAttribute('aria-invalid');
    var label = btn ? (btn.value || btn.textContent) : '';
    if (btn) { btn.disabled = true; setLabel(btn, 'Sending…'); }

    var live = C.liveHosts.indexOf(location.hostname) !== -1;
    var send = live
      ? subscribeToList(CONFIG.klaviyo.bondGuideListId, { email: email, properties: attribution() })
      : Promise.resolve({ status: 202, ok: true, dryRun: true });

    send
      .then(function (res) {
        if (!(res.status === 202 || res.ok)) throw new Error('Klaviyo ' + res.status);
        safeSet(C.doneKey, '1');
        if (pdfUrl) downloadPdf(pdfUrl);
        push('bond_guide_download', res.dryRun ? { dry_run: true } : null);
        if (wrap) wrap.hidden = true;
        if (done) {
          done.hidden = false;
          var h = done.querySelector('h2, h3');
          if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (x) { h.focus(); } }
        }
      })
      .catch(function () {
        if (err) { err.textContent = 'Something went wrong. Please try again.'; err.hidden = false; }
      })
      .then(function () {
        if (btn) { btn.disabled = false; setLabel(btn, label); }
      });
  });
}
