/* ==========================================================================
   Rich text clean — removes blank paragraphs from CMS rich text.
   Posts migrated from the old CMS carry spacer paragraphs (<p>&zwj;</p>,
   <p>&nbsp;</p>) before headings, which doubled the gap between sections.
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
  });
}
