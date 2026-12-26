#!/usr/bin/env python3
"""Layout QA for redesigned pages on the staging site.

Run before reporting any page as done:
    python3 scripts/qa_layout.py press ira about-us
(needs: pip install playwright && playwright install chromium)

Checks, at 1440 and 390:
  1. No horizontal overflow (scrollWidth == viewport width).
  2. Exactly one <h1>.
  3. Section spacing rule (DESIGN-SYSTEM.md, "Spacing rule"):
     every `l-section is-sm` edge that touches a different background
     (another colour band, the hero, the footer) has section/y-md
     padding (`is-edge-t` / `is-edge-b`, 96 desktop / 56 phone, as the artifacts measure); edges between same-background
     sections have 1 x section/y-sm (Education list sections: 3/4 y-sm, see education.css). `is-overlap` sections start at 0 (they sit over the hero).
  4. Type system: no t-overline eyebrows (one eyebrow style: t-eyebrow
     u-color-accent) and every section-level h2 uses t-h2, except Education
     list headings (hub topic rows, Now trending, topic Latest content),
     which use t-h3 (sections with data-section edu_row_* / edu_trending /
     edu_topic_list, or a c-section-head inside a blog-filter list section).
Exits 1 on any failure.
"""
import sys
from playwright.sync_api import sync_playwright

BASE = 'https://crebonds.webflow.io/'
JS = r'''() => {
  const main = document.querySelector('main') || document.body;
  const kids = [...main.children].filter(e => e.getBoundingClientRect().height > 0);
  const footer = document.querySelector('footer, .c-footer');
  const bg = e => { if (/\bc-subnav\b/.test(e.className)) return 'bar'; const c = getComputedStyle(e).backgroundColor; return (c === 'rgba(0, 0, 0, 0)' || c === 'rgb(255, 255, 255)') ? 'page' : c; };
  const probe = document.createElement('div'); probe.style.height = 'var(--_co-spacing---section--y-sm)'; document.body.appendChild(probe);
  const ysm = probe.getBoundingClientRect().height; probe.style.height = 'var(--_co-spacing---section--y-md)'; document.body.appendChild(probe);
  const ymd = probe.getBoundingClientRect().height; probe.remove();
  const rows = kids.map(e => ({ ds: e.getAttribute('data-section') || '', cls: e.className, id: e.id, bg: bg(e), pt: parseFloat(getComputedStyle(e).paddingTop), pb: parseFloat(getComputedStyle(e).paddingBottom) }));
  if (footer) rows.push({ cls: 'footer', id: '', bg: 'footer', pt: 0, pb: 0 });
  const out = [];
  rows.forEach((r, i) => {
    if (!/\bl-section\b/.test(r.cls) || !/\bis-sm\b/.test(r.cls)) return;
    const prev = rows[i - 1], next = rows[i + 1];
    const prevDiff = !prev || prev.bg !== r.bg;
    const nextDiff = !next || next.bg !== r.bg;
    // is-overlap pulls the section up over the hero (referral steps): the hero supplies the top space.
    const wantT = /\bis-overlap\b/.test(r.cls) ? 0 : (prev && /c-facts/.test(prev.cls)) ? ysm : (prevDiff ? ymd : ysm);
    let wantB = nextDiff ? ymd : ysm;
    // Education list sections: same-background edges between two edu_ sections are 3/4 y-sm.
    const edu = x => x && /^edu_/.test(x.ds) && x.ds !== 'edu_head';
    let wT = wantT;
    if (!prevDiff && edu(r) && edu(prev) && !/\bis-edge-t\b/.test(r.cls)) wT = ysm * 0.75;
    if (!nextDiff && edu(r) && edu(next) && !/\bis-edge-b\b/.test(r.cls) && !/\bis-edge-t\b/.test(next.cls)) wantB = ysm * 0.75;
    if (Math.abs(r.pt - wT) > 1) out.push(`#${r.id || r.cls}: top ${r.pt} want ${wT}`);
    if (Math.abs(r.pb - wantB) > 1) out.push(`#${r.id || r.cls}: bottom ${r.pb} want ${wantB}`);
  });
  // 5. One fine-print pattern: section-level fine print must be c-legal (centred, capped measure).
  main.querySelectorAll('section .l-container > p.t-fine, section .l-container > div > p.t-fine').forEach(e => {
    if (e.closest('.c-card, .c-spec, .c-kpi, .c-join__card, .c-mock, .c-snapshot')) return;
    if (!e.classList.contains('c-legal')) out.push(`fine print without c-legal: "${e.textContent.trim().slice(0,40)}"`);
  });
  // 6. One text-link style: every c-arrow-link renders like the first one on the page.
  const al = [...main.querySelectorAll('.c-arrow-link')];
  if (al.length) { const sig = a => { const c = getComputedStyle(a); return [c.fontSize, c.fontWeight, c.fontFamily, c.letterSpacing].join('|'); }; const ref = sig(al[0]);
    al.forEach(a => { if (sig(a) !== ref) out.push(`c-arrow-link differs: "${a.textContent.trim().slice(0,30)}" ${sig(a)} vs ${ref}`); }); }
  // 4. Type system: one eyebrow style, one section heading style.
  main.querySelectorAll('.t-overline').forEach(e => { if (!e.classList.contains('c-signup__or')) out.push(`eyebrow uses t-overline: "${e.textContent.trim().slice(0,30)}" (use t-eyebrow u-color-accent)`); });
  main.querySelectorAll('.t-eyebrow').forEach(e => { if (!e.classList.contains('u-color-accent')) out.push(`eyebrow without u-color-accent: "${e.textContent.trim().slice(0,30)}"`); });
  main.querySelectorAll('section > .l-container > h2, section .c-section-head h2, section > .l-container > .c-section-head h2').forEach(h => {
    if (h.classList.contains('u-visually-hidden')) return;
    const sec = h.closest('section'); const ds = (sec && sec.getAttribute('data-section')) || '';
    if (/^edu_(row_|trending|topic_list|article_related)/.test(ds) && h.classList.contains('t-h3')) return;
    if (!h.classList.contains('t-h2')) out.push(`section heading not t-h2: "${h.textContent.trim().slice(0,30)}" (${h.className})`);
  });
  return { sw: document.documentElement.scrollWidth, h1: document.querySelectorAll('h1').length, errs: out };
}'''

fails = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for path in sys.argv[1:] or ['']:
        for w in (1440, 390):
            pg = b.new_page(viewport={'width': w, 'height': 900})
            pg.goto(BASE + path, wait_until='load'); pg.wait_for_timeout(800)
            r = pg.evaluate(JS)
            errs = list(r['errs'])
            if r['sw'] != w: errs.append(f'horizontal overflow: {r["sw"]}px')
            if r['h1'] != 1: errs.append(f'{r["h1"]} h1 elements')
            print(f"{'FAIL' if errs else 'ok  '} /{path} @{w}" + ''.join('\n      ' + e for e in errs))
            fails += bool(errs)
            pg.close()
    b.close()
sys.exit(1 if fails else 0)
