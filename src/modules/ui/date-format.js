/* ==========================================================================
   Date format — shows CMS dates as "Nov 2026"
   Markup: <div data-creb-date="month">November 20, 2026</div>
   Webflow's API can't set a date field's display format, so CMS-bound dates
   render in the default long form; this rewrites them in place and keeps the
   full date in a `datetime`-style title for screen readers and hover.
   Values it can't parse are left untouched. Exits quietly when absent.
   ========================================================================== */

var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatMonth(text) {
  var d = new Date(text);
  if (isNaN(d.getTime())) return null;
  return MONTHS[d.getMonth()] + ' ' + d.getFullYear();
}

export function initDateFormat() {
  document.querySelectorAll('[data-creb-date="month"]').forEach(function (el) {
    if (el.getAttribute('data-creb-ready')) return;
    var raw = (el.textContent || '').trim();
    var out = formatMonth(raw);
    if (!out) return;
    el.setAttribute('data-creb-ready', 'true');
    el.setAttribute('title', raw);
    el.textContent = out;
  });
}
