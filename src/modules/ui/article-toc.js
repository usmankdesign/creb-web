/* ==========================================================================
   Article contents — turns a CMS rich text body's h2 headings into the
   targets help-toc lists ("In this article").
   Markup (Webflow): the Rich Text element bound to the post body carries
     data-creb="article-toc"
   and the aside holds the usual help-toc nav:
     <div data-creb-toc-box><nav data-creb="section-nav" data-creb-toc …></nav></div>
   Each h2 gets an id from its text (deduplicated) and data-creb-toc-target.
   Headings that already have an id keep it, so shared #links stay valid.
   Runs before help-toc. Exits quietly when the page has no such body.
   CSS: styles/education.css (scroll margin)
   ========================================================================== */

function slugify(text) {
  return (text || '').toLowerCase().replace(/[\u2019']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/, '');
}

export function initArticleToc() {
  document.querySelectorAll('[data-creb="article-toc"]').forEach(function (body) {
    if (body.getAttribute('data-creb-ready')) return;
    var used = {};
    Array.prototype.forEach.call(body.querySelectorAll('h2'), function (h, i) {
      if (!(h.textContent || '').trim()) return;
      var id = h.id || slugify(h.textContent) || ('section-' + (i + 1));
      var base = id, n = 2;
      while (used[id] || (!h.id && document.getElementById(id))) { id = base + '-' + n; n += 1; }
      used[id] = true;
      h.id = id;
      h.setAttribute('data-creb-toc-target', '');
    });
    body.setAttribute('data-creb-ready', 'true');
  });
}
