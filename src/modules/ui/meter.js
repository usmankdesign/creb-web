/* ==========================================================================
   UI — Meter
   Passes a chart value from the markup to CSS, so bar widths, allocation
   segments and marker positions are set by the number written next to the
   visible figure (the two can never disagree).

   Markup:  any element with [data-creb-meter="<0–100>"]
   Effect:  sets the custom property --creb-meter on that element (clamped
            0–100). CSS decides how to use it (width, flex-grow, left):
            styles/bond.css.
   Without JS the value stays unset and CSS falls back to a sensible default.
   ========================================================================== */

export function initMeters() {
  document.querySelectorAll('[data-creb-meter]').forEach(function (el) {
    var v = parseFloat(el.getAttribute('data-creb-meter'));
    if (isNaN(v)) return;
    el.style.setProperty('--creb-meter', String(Math.max(0, Math.min(100, v))));
  });
}
