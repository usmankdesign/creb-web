/* ==========================================================================
   Rich text clean — normalises content migrated from the old CMS:
     - removes blank spacer paragraphs (<p>&zwj;</p>, <p>&nbsp;</p>) that
       doubled the gap between sections
     - unwraps dead links (<a href="#">) around images and text
     - tables lose the old site's inline colours and take the CO
       .c-table panel (scrolls sideways on small screens)
   Markup (Webflow): .c-help-article__body.w-richtext (Education articles)
   Related CSS: styles/education.css (Article). Exits quietly when absent.
   ========================================================================== */

var BLANK = /^[\s\u200b\u200c\u200d\u00a0\ufeff]*$/;

export function initRichTextClean() {
  document.querySelectorAll('.c-help-article__body.w-richtext').forEach(function (body) {
    Array.prototype.slice.call(body.querySelectorAll(':scope > p')).forEach(function (p) {
      if (p.querySelector('img, iframe, video, svg, input')) return;
      if (BLANK.test(p.textContent)) p.parentNode.removeChild(p);
    });
    Array.prototype.slice.call(body.querySelectorAll('a[href="#"], a:not([href])')).forEach(function (a) {
      while (a.firstChild) a.parentNode.insertBefore(a.firstChild, a);
      a.parentNode.removeChild(a);
    });
    body.querySelectorAll('table').forEach(function (t) {
      var wrap = t.parentElement;
      if (wrap === body || wrap.children.length !== 1) {
        wrap = document.createElement('div');
        t.parentNode.insertBefore(wrap, t);
        wrap.appendChild(t);
      }
      wrap.removeAttribute('style');
      wrap.classList.add('c-table');
      t.removeAttribute('style');
      t.querySelectorAll('[style]').forEach(function (el) { el.removeAttribute('style'); });
    });
  });
}
