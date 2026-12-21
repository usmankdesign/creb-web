/* ==========================================================================
   Link override — lets a CMS field send a card somewhere other than its item
   Markup: <a href="/help/sec-qualified" data-creb-href="/is-creb-legit">
   Webflow binds the card link to the item page; an optional plain-text CMS
   field (e.g. Help Articles › Card Link) is bound to data-creb-href. When it
   holds a root-relative path or an https URL, the link points there instead.
   Empty or unsafe values are ignored. Exits quietly when absent.

   With data-creb-href-base the bound value is a slug appended to that base,
   e.g. a referenced topic on an article page:
     <a href="/help" data-creb-href-base="/help-topic/" data-creb-href="withdrawals">
   Without JavaScript the link keeps its static fallback (here /help).
   ========================================================================== */

var SLUG = /^[a-z0-9][a-z0-9-]*$/i;

export function resolveHref(value, base) {
  value = (value || '').trim();
  if (base) {
    base = safeHref(base);
    return base && SLUG.test(value) ? base.replace(/\/?$/, '/') + value : '';
  }
  return safeHref(value);
}

export function safeHref(v) {
  v = (v || '').trim();
  if (/^\/(?!\/)/.test(v)) return v;
  if (/^https:\/\/[^\s]+$/i.test(v)) return v;
  return '';
}

export function initHrefOverride() {
  document.querySelectorAll('[data-creb-href]').forEach(function (a) {
    var v = resolveHref(a.getAttribute('data-creb-href'), a.getAttribute('data-creb-href-base'));
    if (v) a.setAttribute('href', v);
  });
}
