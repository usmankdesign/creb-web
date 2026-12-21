/* ==========================================================================
   Share — social share links and copy-link button for the current page
   Markup (Webflow):
     <aside data-creb="share">
       <a data-share="facebook" target="_blank" rel="noopener">…</a>
       <a data-share="x" …>  <a data-share="linkedin" …>
       <a data-share="copy" href="#">…</a>
       <span data-share-status aria-live="polite"></span>
     </aside>
   Uses the page's canonical URL (falls back to the address without query
   string or hash), so share links never carry UTM or click IDs.
   Copy writes the URL to the clipboard and announces "Link copied".
   Exits quietly when absent.
   ========================================================================== */

var NETS = {
  facebook: 'https://www.facebook.com/sharer/sharer.php?u=',
  x: 'https://x.com/intent/post?url=',
  linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url='
};

export function pageUrl(doc, loc) {
  var c = doc.querySelector('link[rel="canonical"]');
  var href = c && c.getAttribute('href');
  if (href && /^https?:\/\//.test(href)) return href;
  return loc.origin + loc.pathname;
}

export function initShare() {
  document.querySelectorAll('[data-creb="share"]').forEach(function (root) {
    var url = pageUrl(document, window.location);
    var status = root.querySelector('[data-share-status]');
    root.querySelectorAll('[data-share]').forEach(function (el) {
      var net = el.getAttribute('data-share');
      if (NETS[net]) {
        el.setAttribute('href', NETS[net] + encodeURIComponent(url));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
        return;
      }
      if (net !== 'copy') return;
      el.setAttribute('role', 'button');
      el.addEventListener('click', function (e) {
        e.preventDefault();
        var done = function () {
          if (!status) return;
          status.textContent = 'Link copied';
          setTimeout(function () { status.textContent = ''; }, 2500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, function () {});
        } else {
          var t = document.createElement('textarea');
          t.value = url;
          t.setAttribute('readonly', '');
          t.style.position = 'absolute';
          t.style.left = '-9999px';
          document.body.appendChild(t);
          t.select();
          try { document.execCommand('copy'); done(); } catch (err) { /* ignore */ }
          document.body.removeChild(t);
        }
      });
    });
  });
}
