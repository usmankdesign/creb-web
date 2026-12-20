/* ==========================================================================
   Sign-up handoff form (How it works hero)
   Markup (Webflow form block; the wrapper's own action/method are ignored):
     <form data-creb="signup">
       <input type="email" name="email" required>
       <button type="submit">Get started</button>
     </form>
   - Stops Webflow's form handler, so no email is ever stored in Webflow.
   - Checks the email in the browser, then sends the visitor to the app's
     sign-up page (CONFIG.signup.url).
   - The handoff is a real link click, so whichever bundle owns attribution
     (creb-site-code today, creb.min.js after migration) decorates it with the
     stored UTMs / click IDs exactly as it does for every other app link.
   - The email goes into the URL only when CONFIG.signup.emailParam is set
     (off by default: URLs end up in analytics and server logs).
   - Pushes `signup_start` to the dataLayer.
   CSS: styles/hiw.css (focus ring, divider)
   ========================================================================== */

import { CONFIG } from '../../config.js';

var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function buildSignupUrl(email, base, param) {
  var url = new URL(base);
  if (param && email) url.searchParams.set(param, email);
  return url.toString();
}

function go(href) {
  var a = document.createElement('a');
  a.href = href;
  a.setAttribute('data-cta', 'primary');
  a.setAttribute('data-dest', 'signup');
  a.hidden = true;
  document.body.appendChild(a);
  a.click(); // attribution listeners decorate the href on this click
  setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
}

export function initSignupForms() {
  var C = CONFIG.signup;
  document.querySelectorAll('form[data-creb="signup"]').forEach(function (form) {
    var input = form.querySelector('input[type="email"], input[name="email"]');
    if (!input) return;
    form.setAttribute('novalidate', '');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation(); // Webflow's own form submit
      var email = (input.value || '').trim();
      if (!EMAIL.test(email)) {
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'signup_start', cta_location: form.getAttribute('data-loc') || '' });
      go(buildSignupUrl(email, C.url, C.emailParam));
    }, true);
  });
}
