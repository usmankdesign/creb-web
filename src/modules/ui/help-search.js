/* ==========================================================================
   Help Center search — instant suggestions from the articles on the page
   Markup (Webflow):
     <div data-creb="help-search" role="search">
       <label for="help-q">Search the Help Center</label>
       <input id="help-q" type="search" data-creb-search-input>
       <ul data-creb-search-results hidden></ul>
     </div>
     <div data-creb="help-index">                (hidden collection list)
       <a data-creb-item href="/help/slug">
         <span data-creb-title>Question</span>
         <span data-creb-text>Excerpt</span>
         <span data-creb-topic>Topic</span>
       </a> …
     </div>
   Typing two or more characters lists up to `data-creb-max` (default 6)
   articles whose title, topic or excerpt contain every word typed; title
   matches rank first. Arrow keys move through the list, Enter opens the
   highlighted (or first) result, Escape closes. With no match it offers
   the Contact page. A heading line ("Results for “q”") tops the list.
   While open, the enclosing <section> and <html> get data-creb-search-open
   so a clipping hero (overflow: hidden) lets the list overlap the next
   section and the sticky section nav drops beneath it.
   ARIA combobox pattern. Exits quietly when absent.
   CSS: styles/help.css (.c-help-search__result)
   ========================================================================== */

function norm(s) {
  return (s || '').toLowerCase().replace(/[\u2018\u2019']/g, '').replace(/[^a-z0-9$%.\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function readIndex() {
  var out = [];
  var seen = {};
  document.querySelectorAll('[data-creb="help-index"] [data-creb-item]').forEach(function (el) {
    var href = el.getAttribute('href');
    if (!href || seen[href]) return;
    seen[href] = true;
    var get = function (sel) { var n = el.querySelector(sel); return n ? n.textContent.trim() : ''; };
    var title = get('[data-creb-title]') || el.textContent.trim();
    var topic = get('[data-creb-topic]');
    out.push({ href: href, title: title, topic: topic, t: norm(title), x: norm(get('[data-creb-text]')), p: norm(topic) });
  });
  return out;
}

export function search(index, query, max) {
  var words = norm(query).split(' ').filter(function (w) { return w.length > 0; });
  if (!words.length) return [];
  var scored = [];
  index.forEach(function (it) {
    var score = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (it.t.indexOf(w) !== -1) score += 3;
      else if (it.p.indexOf(w) !== -1) score += 2;
      else if (it.x.indexOf(w) !== -1) score += 1;
      else return;
    }
    if (it.t.indexOf(words.join(' ')) === 0) score += 2;
    scored.push({ it: it, s: score });
  });
  scored.sort(function (a, b) { return b.s - a.s || a.it.title.length - b.it.title.length; });
  return scored.slice(0, max || 6).map(function (r) { return r.it; });
}

export function initHelpSearch() {
  document.querySelectorAll('[data-creb="help-search"]').forEach(function (root) {
    var input = root.querySelector('[data-creb-search-input]');
    var list = root.querySelector('[data-creb-search-results]');
    if (!input || !list) return;
    list.hidden = true;
    var index = readIndex();
    if (!index.length) return;
    var max = parseInt(root.getAttribute('data-creb-max'), 10) || 6;
    var lid = list.id || 'creb-help-results';
    list.id = lid;
    list.setAttribute('role', 'listbox');
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-controls', lid);
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('autocomplete', 'off');

    var active = -1;
    var links = [];
    var host = root.closest('section');
    function opened(on) { [host, document.documentElement].forEach(function (el) { if (!el) return; if (on) el.setAttribute('data-creb-search-open', ''); else el.removeAttribute('data-creb-search-open'); }); }

    function close() {
      list.hidden = true;
      list.innerHTML = '';
      links = [];
      active = -1;
      opened(false);
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    }

    function setActive(i) {
      links.forEach(function (a, k) { a.classList.toggle('is-active', k === i); a.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      active = i;
      if (i >= 0 && links[i]) input.setAttribute('aria-activedescendant', links[i].id);
      else input.removeAttribute('aria-activedescendant');
    }

    function render() {
      var q = input.value;
      if (norm(q).length < 2) { close(); return; }
      var hits = search(index, q, max);
      list.innerHTML = '';
      links = [];
      var head = document.createElement('li');
      head.className = 'c-help-search__head';
      head.setAttribute('role', 'presentation');
      head.textContent = (hits.length ? 'Results for ' : 'No results for ') + '\u201C' + q.trim() + '\u201D';
      list.appendChild(head);
      if (!hits.length) {
        var li = document.createElement('li');
        li.className = 'c-help-search__empty';
        li.setAttribute('role', 'presentation');
        li.innerHTML = 'Try another word, or <a href="/contact-us" class="c-link">contact our team</a>.';
        list.appendChild(li);
      }
      hits.forEach(function (it, k) {
        var item = document.createElement('li');
        item.setAttribute('role', 'presentation');
        var a = document.createElement('a');
        a.className = 'c-help-search__result';
        a.href = it.href;
        a.id = lid + '-' + k;
        a.setAttribute('role', 'option');
        a.setAttribute('aria-selected', 'false');
        a.setAttribute('data-loc', 'help_search');
        var t = document.createElement('span');
        t.className = 'c-help-search__result-title';
        t.textContent = it.title;
        a.appendChild(t);
        if (it.topic) {
          var m = document.createElement('span');
          m.className = 'c-help-search__result-topic';
          m.textContent = it.topic;
          a.appendChild(m);
        }
        item.appendChild(a);
        list.appendChild(item);
        links.push(a);
      });
      list.hidden = false;
      opened(true);
      input.setAttribute('aria-expanded', 'true');
      setActive(-1);
    }

    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (input.value) render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && links.length) { e.preventDefault(); setActive((active + 1) % links.length); }
      else if (e.key === 'ArrowUp' && links.length) { e.preventDefault(); setActive(active <= 0 ? links.length - 1 : active - 1); }
      else if (e.key === 'Enter') {
        var target = links[active >= 0 ? active : 0];
        if (target) { e.preventDefault(); window.location.assign(target.href); }
      } else if (e.key === 'Escape') { close(); }
    });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) close(); });
  });
}
