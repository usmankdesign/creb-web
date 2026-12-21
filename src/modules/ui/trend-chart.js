/* ==========================================================================
   UI — Trend chart (interactive line chart drawn from its own data table)
   The table is the single source of truth: the chart is drawn from the
   numbers people can read in "View the data behind this chart", so the two
   can never disagree. Without JS the table still shows every figure.

   Markup (Webflow):
     <figure data-creb="trend"
             data-creb-trend-unit="M"              ($ millions in labels)
             data-creb-trend-mark-at="4.45"        (optional: x position, in rows)
             data-creb-trend-mark="Series 1 closed">
       <div data-creb-trend-plot role="img" aria-label="…"></div>   (SVG goes here)
       <p data-creb-trend-readout aria-live="polite">…</p>         (updated on hover)
       <details><table data-creb-trend-data>
         <thead><tr><th>Date</th><th>Series 1</th><th>Series 2</th></tr></thead>
         <tbody><tr><th>30 Jun 2023</th><td>1,014,839</td><td>–</td></tr>…</tbody>
       </table></details>
     </figure>
   "–" or an empty cell = no value (the line starts later).
   Hover, tap or arrow keys on the plot move the readout between dates.
   CSS: styles/bond.css (.c-trend*)
   ========================================================================== */

var NS = 'http://www.w3.org/2000/svg';
var PAD_L = 36, PAD_R = 20, PAD_T = 16, PAD_B = 32;
var MONTHS = { jan: 'Jan', feb: 'Feb', mar: 'Mar', apr: 'Apr', may: 'May', jun: 'Jun', jul: 'Jul', aug: 'Aug', sep: 'Sep', oct: 'Oct', nov: 'Nov', dec: 'Dec' };

function el(name, attrs, parent) {
  var n = document.createElementNS(NS, name);
  for (var k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

function num(text) {
  var t = (text || '').replace(/[^0-9.\-]/g, '');
  if (t === '' || t === '-') return null;
  var v = parseFloat(t);
  return isNaN(v) ? null : v;
}

/* "30 Jun 2023" → "Jun 23" */
function shortDate(label) {
  var m = label.match(/([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/);
  return m ? (MONTHS[m[1].toLowerCase()] || m[1]) + ' ' + m[2].slice(2) : label;
}

/* Round tick step (1, 2 or 5 × 10^n) giving about four intervals */
function niceStep(v) {
  if (v <= 0) return 1;
  var raw = v / 4;
  var p = Math.pow(10, Math.floor(Math.log10(raw)));
  var steps = [1, 2, 5, 10];
  for (var i = 0; i < steps.length; i++) if (steps[i] * p >= raw) return steps[i] * p;
  return 10 * p;
}

function money(v, unit) {
  if (v === null) return '–';
  if (v === 0) return '$0';
  if (unit === 'M') return '$' + (v / 1e6).toFixed(2) + 'M';
  return '$' + Math.round(v).toLocaleString('en-US');
}

function readTable(table) {
  var heads = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
  var series = heads.slice(1).map(function (name) { return { name: name, values: [] }; });
  var labels = [];
  Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
    var cells = tr.querySelectorAll('th, td');
    if (!cells.length) return;
    labels.push(cells[0].textContent.trim());
    series.forEach(function (s, i) { s.values.push(cells[i + 1] ? num(cells[i + 1].textContent) : null); });
  });
  return { labels: labels, series: series };
}

function build(fig) {
  var table = fig.querySelector('[data-creb-trend-data]');
  var plot = fig.querySelector('[data-creb-trend-plot]');
  var readout = fig.querySelector('[data-creb-trend-readout]');
  if (!table || !plot) return;
  var d = readTable(table);
  var n = d.labels.length;
  if (n < 2 || !d.series.length) return;
  var unit = fig.getAttribute('data-creb-trend-unit') || '';
  var scale = unit === 'M' ? 1e6 : 1;

  var W, H, iw, ih, top, svg, guide, dots;
  function x(i) { return PAD_L + (iw * i) / (n - 1); }
  function y(v) { return PAD_T + ih - (ih * (v / scale)) / top; }
  function render() {
    W = Math.max(280, Math.round(plot.clientWidth || 640));
    H = W < 520 ? 240 : 300;
    iw = W - PAD_L - PAD_R; ih = H - PAD_T - PAD_B;
    var compact = W < 420;
    var max = 0;
    d.series.forEach(function (s) { s.values.forEach(function (v) { if (v !== null && v > max) max = v; }); });
    var tickStep = niceStep(max / scale);
    var ticks = Math.max(1, Math.ceil((max / scale) / tickStep));
    top = tickStep * ticks;

    svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'c-trend__svg', 'aria-hidden': 'true', focusable: 'false' });

    var grid = el('g', { class: 'c-trend__grid' }, svg);
    for (var t = 0; t <= ticks; t++) {
      var gy = PAD_T + ih - (ih * t) / ticks;
      el('line', { x1: PAD_L, x2: W - PAD_R, y1: gy, y2: gy }, grid);
      var lab = el('text', { x: PAD_L - 8, y: gy + 4, 'text-anchor': 'end', class: 'c-trend__tick' }, grid);
      lab.textContent = String(Math.round(tickStep * t * 100) / 100);
    }
    d.labels.forEach(function (l, i) {
      if (compact && i % 2) return;
      var anchor = i === 0 ? 'start' : (i === n - 1 ? 'end' : 'middle');
      var tx = el('text', { x: i === 0 ? x(i) - 4 : (i === n - 1 ? x(i) + 4 : x(i)), y: H - 10, 'text-anchor': anchor, class: 'c-trend__tick' }, grid);
      tx.textContent = compact ? shortDate(l).replace(' ', '\u2019') : shortDate(l);
    });

    var mt = null, mx = 0;
    var markAt = parseFloat(fig.getAttribute('data-creb-trend-mark-at'));
    if (!isNaN(markAt)) {
      mx = PAD_L + (iw * markAt) / (n - 1);
      el('line', { x1: mx, x2: mx, y1: PAD_T, y2: PAD_T + ih, class: 'c-trend__mark' }, svg);
      mt = el('text', { x: mx + 6, y: PAD_T + 10, class: 'c-trend__mark-label' }, svg);
      mt.textContent = fig.getAttribute('data-creb-trend-mark') || '';

    }

    guide = el('line', { x1: 0, x2: 0, y1: PAD_T, y2: PAD_T + ih, class: 'c-trend__guide' }, svg);
    dots = [];
    d.series.forEach(function (s, si) {
      var path = '';
      s.values.forEach(function (v, i) {
        if (v === null) return;
        path += (path ? ' L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1);
      });
      el('path', { d: path, class: 'c-trend__line', 'data-creb-series': String(si + 1) }, svg);
      dots.push(el('circle', { r: 4.5, class: 'c-trend__dot', 'data-creb-series': String(si + 1) }, svg));
    });

    plot.innerHTML = '';
    plot.appendChild(svg);
    if (mt && mt.getComputedTextLength && mx + 6 + mt.getComputedTextLength() > W - 2) {
      mt.setAttribute('x', mx - 6); mt.setAttribute('text-anchor', 'end');
    }
    if (!plot.hasAttribute('tabindex')) plot.setAttribute('tabindex', '0');

    if (current >= 0) show(current);
  }
  var current = -1;
  function show(i) {
    i = Math.max(0, Math.min(n - 1, i));
    current = i;
    guide.setAttribute('x1', x(i)); guide.setAttribute('x2', x(i));
    fig.classList.add('is-active');
    d.series.forEach(function (s, si) {
      var v = s.values[i];
      if (v === null) { dots[si].style.opacity = '0'; return; }
      dots[si].style.opacity = '1';
      dots[si].setAttribute('cx', x(i)); dots[si].setAttribute('cy', y(v));
    });
    if (readout) {
      var parts = d.series.filter(function (s) { return s.values[i] !== null; })
        .map(function (s) { return s.name + ' ' + money(s.values[i], unit); });
      readout.textContent = d.labels[i] + ': ' + (parts.length ? parts.join(', ') : 'no bonds outstanding') + '.';
    }
  }
  function fromEvent(e) {
    var r = svg.getBoundingClientRect();
    if (!r.width) return;
    var px = ((e.clientX - r.left) / r.width) * W;
    show(Math.round(((px - PAD_L) / iw) * (n - 1)));
  }
  var initial = readout ? readout.textContent : '';
  function reset() {
    fig.classList.remove('is-active');
    dots.forEach(function (dt) { dt.style.opacity = '0'; });
    current = -1;
    if (readout) readout.textContent = initial;
  }

  plot.addEventListener('pointermove', fromEvent);
  plot.addEventListener('pointerdown', fromEvent);
  plot.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') reset(); });
  plot.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { show(current < 0 ? n - 1 : current + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { show(current < 0 ? n - 1 : current - 1); e.preventDefault(); }
    else if (e.key === 'Home') { show(0); e.preventDefault(); }
    else if (e.key === 'End') { show(n - 1); e.preventDefault(); }
    else if (e.key === 'Escape') reset();
  });
  plot.addEventListener('blur', reset);
  render();
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { var cur = current; render(); if (cur < 0) reset(); }, 120); });
  fig.setAttribute('data-creb-ready', 'true');
}

export function initTrendCharts() {
  document.querySelectorAll('[data-creb="trend"]').forEach(function (fig) {
    if (fig.getAttribute('data-creb-ready')) return;
    build(fig);
  });
}
