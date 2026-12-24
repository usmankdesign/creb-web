/* ==========================================================================
   CREB web — Phase A page bundle (entry) → dist/creb-page.min.js
   Loaded per page (Page settings › Custom code) on redesigned pages only,
   while the rest of the site still runs creb-site-code site-wide.

   It contains the design-system modules only. Attribution, forms, cookie
   banner and copyright year are deliberately left out: creb-site-code already
   runs them on every page, and running them twice would double-decorate links
   and inject two cookie banners. After full migration, pages switch to the
   complete bundle (dist/creb.min.js) loaded site-wide.
   ========================================================================== */

import { onReady } from './utils/dom.js';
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
import { initHeroCalculator } from './modules/calculators/hero-calculator.js';

document.documentElement.classList.add('creb-js');

var MODULES = [
  ['href-override',   initHrefOverride],
  ['nav-menu',        initNavMenu],
  ['nav-drawer',      initNavDrawer],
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

onReady(function () {
  MODULES.forEach(function (m) {
    try { m[1](); } catch (err) { console.error('[CREB] ' + m[0] + ' failed to initialise:', err); }
  });
});
