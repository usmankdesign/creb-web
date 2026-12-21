/* ==========================================================================
   Hero earnings calculator (homepage, IRA, landing pages)
   Markup:
     <div data-creb="hero-calc" data-creb-min="500" data-creb-max="500000" data-creb-start="10000" data-creb-months="12">
       <span data-creb-out="interest">+$850</span>
       <span data-creb-out="amount">$10,000.00</span>
       <input type="range" min="0" max="1000" step="1" value="434" data-creb-in="amount">
       <span data-creb-out="balance">$10,850</span>
     </div>
   - data-creb-start (optional) sets the starting amount; the slider is moved
     to the matching position on load, so the input's own value can stay as is.
   - The slider is logarithmic (500 → 500,000 by default) so small and large
     amounts are both easy to reach; values round to 100 / 500 / 1,000 / 5,000.
   - Rate is the stated APY from config.rates.creb (never hard-coded here).
   - Balance after N months = P × (1 + APY)^(N/12): APY already includes daily
     compounding, so 12 months of $10,000 is exactly +$850.
   - The slider fill uses --creb-fill (0–100%) and --creb-pv (0–1, used by
     the homepage track so the fill ends under the thumb's centre).
   - Fires one dataLayer event (calculator_interact) on first use.
   Matches the approved artifact (homepage revamp, Dec 2026).
   ========================================================================== */

import { CONFIG } from '../../config.js';

function money(n, decimals) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function stepFor(v) {
  return v < 5000 ? 100 : v < 50000 ? 500 : v < 200000 ? 1000 : 5000;
}

export function amountFromPosition(p, min, max, steps) {
  var raw = min * Math.pow(max / min, p / steps);
  var st = stepFor(raw);
  return Math.max(min, Math.min(max, Math.round(raw / st) * st));
}

export function positionForAmount(amount, min, max, steps) {
  if (!(amount > 0) || max <= min) return 0;
  var a = Math.max(min, Math.min(max, amount));
  return Math.round(steps * Math.log(a / min) / Math.log(max / min));
}

export function balanceAfter(amount, apy, months) {
  return amount * Math.pow(1 + apy, months / 12);
}

export function initHeroCalculator() {
  document.querySelectorAll('[data-creb="hero-calc"]').forEach(function (root) {
    var input = root.querySelector('[data-creb-in="amount"]');
    if (!input) return;

    var out = function (k) { return root.querySelectorAll('[data-creb-out="' + k + '"]'); };
    var min = parseFloat(root.getAttribute('data-creb-min')) || 500;
    var max = parseFloat(root.getAttribute('data-creb-max')) || 500000;
    var months = parseFloat(root.getAttribute('data-creb-months')) || 12;
    var steps = parseFloat(input.max) || 1000;
    var apy = CONFIG.rates.creb;
    var fired = false;
    var start = parseFloat(root.getAttribute('data-creb-start'));
    if (start > 0) input.value = String(positionForAmount(start, min, max, steps));

    var set = function (nodes, text) { nodes.forEach(function (n) { n.textContent = text; }); };

    var update = function () {
      var p = parseFloat(input.value) || 0;
      var amount = amountFromPosition(p, min, max, steps);
      var balance = balanceAfter(amount, apy, months);
      set(out('amount'), money(amount, 2));
      set(out('interest'), '+' + money(Math.round(balance - amount), 0));
      set(out('balance'), money(Math.round(balance), 0));
      input.setAttribute('aria-valuetext', money(amount, 0));
      input.style.setProperty('--creb-fill', (p / steps * 100).toFixed(2) + '%');
      input.style.setProperty('--creb-pv', (p / steps).toFixed(4));
    };

    input.addEventListener('input', function () {
      update();
      if (!fired) {
        fired = true;
        (window.dataLayer = window.dataLayer || []).push({ event: 'calculator_interact', calculator: 'hero' });
      }
    });
    update();
  });
}
