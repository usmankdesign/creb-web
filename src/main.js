/* ==========================================================================
   CREB web — site scripts (entry)
   Bundled + minified to dist/creb.min.js. Webflow loads it in the site footer
   with `defer`, pinned to a release tag (see docs/DEPLOYMENT.md).

   Rules (docs/DESIGN-SYSTEM.md §3, §8):
   - Every module finds its own elements via data attributes and exits quietly
     when they are not on the page (the bundle loads on every page).
   - Each module runs isolated: an error in one can never stop the others.
   - Attribution runs first so click IDs/UTMs are stored before anything else.
   ========================================================================== */

import { onReady } from './utils/dom.js';

// Tracking (carried over unchanged from creb-site-code — business critical)
import { initAttribution } from './modules/tracking/attribution.js';

// Forms (carried over unchanged)
import { initPhoneInputs } from './modules/forms/phone-input.js';
import { initKlaviyoForms } from './modules/forms/klaviyo-forms.js';
import { initBondGuideForms } from './modules/forms/bond-guide-form.js';

// UI
import { initCookieBanner } from './modules/ui/cookie-banner.js';
import { initCopyrightYear } from './modules/ui/copyright-year.js';
import { initReveal } from './modules/ui/reveal.js';
import { initNavDrawer } from './modules/nav/nav-drawer.js';
import { initNavMenu } from './modules/nav/nav-menu.js';
import { initFaq } from './modules/ui/faq.js';
import { initSignupForms } from './modules/forms/signup-form.js';
import { initMarquee } from './modules/ui/marquee.js';
import { initFineFit } from './modules/ui/fine-fit.js';
import { initRails, initNotices } from './modules/ui/rail.js';
import { initBottomBar } from './modules/ui/bottom-bar.js';
import { initBlogFilter } from './modules/ui/blog-filter.js';
import { initLoadMore } from './modules/ui/load-more.js';
import { initRelated } from './modules/ui/related.js';
import { initDateFormat } from './modules/ui/date-format.js';
import { initReadMore } from './modules/ui/read-more.js';
import { initStarRating } from './modules/ui/star-rating.js';
import { initGuidePopup } from './modules/ui/guide-popup.js';
import { initMeters } from './modules/ui/meter.js';
import { initVideoLibrary } from './modules/demo/video-library.js';
import { initTour } from './modules/demo/tour.js';
import { initTrendCharts } from './modules/ui/trend-chart.js';
import { initSectionNav } from './modules/ui/section-nav.js';
import { initHelpSearch } from './modules/ui/help-search.js';
import { initArticleToc } from './modules/ui/article-toc.js';
import { initHelpToc } from './modules/ui/help-toc.js';
import { initShare } from './modules/ui/share.js';
import { initMenuDismiss } from './modules/ui/menu-dismiss.js';
import { initRichTextClean } from './modules/ui/rich-text-clean.js';
import { initHrefOverride } from './modules/ui/href-override.js';

// Calculators
import { initHeroCalculator } from './modules/calculators/hero-calculator.js';

// Mark JS as available before modules run, so reveal styles only apply when
// the script that reveals them is present.
document.documentElement.classList.add('creb-js');

export var MODULES = [
  ['href-override',   initHrefOverride],
  ['nav-menu',        initNavMenu],
  ['nav-drawer',      initNavDrawer],
  ['attribution',     initAttribution],
  ['phone-inputs',    initPhoneInputs],
  ['klaviyo-forms',   initKlaviyoForms],
  ['bond-guide-forms', initBondGuideForms],
  ['cookie-banner',   initCookieBanner],
  ['copyright-year',  initCopyrightYear],
  ['reveal',          initReveal],
  ['faq',             initFaq],
  ['signup-forms',    initSignupForms],
  ['marquee',         initMarquee],
  ['fine-fit',        initFineFit],
  ['rails',           initRails],
  ['notices',         initNotices],
  ['bottom-bar',      initBottomBar],
  ['blog-filter',     initBlogFilter],
  ['date-format',     initDateFormat],
  ['related',         initRelated],
  ['load-more',       initLoadMore],
  ['read-more',       initReadMore],
  ['star-rating',     initStarRating],
  ['guide-popup',     initGuidePopup],
  ['meters',          initMeters],
  ['video-library',   initVideoLibrary],
  ['tour',            initTour],
  ['trend-charts',    initTrendCharts],
  ['article-toc',     initArticleToc],
  ['help-toc',        initHelpToc],
  ['section-nav',     initSectionNav],
  ['help-search',     initHelpSearch],
  ['share',           initShare],
  ['menu-dismiss',    initMenuDismiss],
  ['rich-text-clean', initRichTextClean],
  ['hero-calculator', initHeroCalculator]
];

function run(name, init) {
  try {
    init();
  } catch (err) {
    console.error('[CREB] ' + name + ' failed to initialise:', err);
  }
}

onReady(function () {
  MODULES.forEach(function (m) { run(m[0], m[1]); });
});
