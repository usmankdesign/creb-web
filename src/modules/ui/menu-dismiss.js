/* ==========================================================================
   Menu dismiss — native <details class="c-menu"> dropdowns (Education
   Topics, Search, Filters) behave like menus:
     - opening one closes any other open c-menu
     - a click or tap outside an open menu closes it
     - Escape closes it and returns focus to its <summary>
   Markup (Webflow): details.c-menu > summary.c-menu__summary + .c-menu__panel
   Related CSS: styles/education.css (Menu). Exits quietly when absent.
   ========================================================================== */

export function initMenuDismiss() {
  var menus = Array.prototype.slice.call(document.querySelectorAll('details.c-menu'));
  if (!menus.length) return;

  function closeAll(except) {
    menus.forEach(function (m) { if (m !== except && m.open) m.open = false; });
  }

  menus.forEach(function (m) {
    m.addEventListener('toggle', function () { if (m.open) closeAll(m); });
  });

  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' && e.key !== 'Esc') return;
    menus.forEach(function (m) {
      if (!m.open) return;
      m.open = false;
      var s = m.querySelector('summary');
      if (s && m.contains(document.activeElement)) s.focus();
    });
  });
}
