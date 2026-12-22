/* ==========================================================================
   CREB — Shared configuration
   Single source of truth for IDs, rates and breakpoints used across modules.
   Change values here, rebuild, and tag a new release.
   ========================================================================== */

export const CONFIG = {
  // Viewport breakpoints (match Webflow's tablet / mobile-landscape breakpoints)
  breakpoints: {
    desktop: 992, // >= 992px = desktop (mega menu hover)
    mobile: 767   // <= 767px = mobile (contact CTA sheet)
  },

  // Desktop mega panels keep this gap to the viewport edge (live site: 16px,
  // the same gap as the panel's max-width calc(100vw - 32px))
  nav: {
    panelEdge: 16
  },

  // Klaviyo (public client API — company ID is safe to expose)
  klaviyo: {
    companyId: 'WucAEj',
    revision: '2023-08-15',
    bondGuideListId: 'VqWaeL'
  },

  // Attribution capture + propagation to the app
  attribution: {
    appHost: 'app.compoundbanc.com',
    ttlDays: 30,
    timestampKey: '_creb_attr_ts',
    trackedKeys: [
      'fbclid', 'gclid',
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
      'ref', 'referral_code'
    ]
  },

  // Bond guide popup (modules/ui/guide-popup.js). The PDF is the approved
  // investor guide already served on the live site; swap the URL here when a
  // new edition is published. Storage keys are new (sessionStorage +
  // localStorage) and never touch the attribution / cookie keys.
  guidePopup: {
    pdfUrl: 'https://cdn.prod.website-files.com/69f689c731bd4a7b8ba2411c/6ad269fd950e71c8f6509b55_CREB_Investor_Guide_10_16_2026.pdf',
    pdfName: 'CREB-Bond-Investment-Guide.pdf',
    scrollRatio: 0.5,        // auto-open once this share of the page is read
    autoOpenMinWidth: 768,   // below this, open only from [data-creb-guide-open]
    // Auto-open on every page load (true), or only once per browser session
    // (false). Usman asked for every load, 21 Dec 2026.
    everyLoad: true,
    // Stop auto-opening for someone who already requested the guide.
    skipAfterRequest: false,
    // Auto-open (scroll trigger) only on these paths; other pages open the
    // popup only from [data-creb-guide-open] buttons. Usman, 21 Dec 2026.
    autoOpenPaths: ['/'],
    seenKey: 'creb_guide_seen',   // sessionStorage: shown this session
    doneKey: 'creb_guide_done',   // localStorage: already requested the guide
    leadSource: 'Bond Investment Guide',
    // Only these hosts send leads to Klaviyo. Anywhere else (the webflow.io
    // dev site, local tests) the form runs end to end without sending.
    liveHosts: ['compoundrealestatebonds.com', 'www.compoundrealestatebonds.com']
  },

  // Sign-up handoff form (modules/forms/signup-form.js, How it works hero).
  // emailParam: query parameter the app reads to prefill the email. Empty =
  // don't send the email (default until the app team confirms a parameter;
  // URLs land in analytics and logs).
  signup: {
    url: 'https://app.compoundbanc.com/signup',
    emailParam: ''
  },

  // See a demo pages (/see-a-demo, /see-a-demo/library, /explore-product).
  // assets: tour data, app screens and voice-over clips, served from this repo
  // by jsDelivr at the pinned commit that added them (images and short audio
  // only, never video). New assets = new commit, then update this line.
  // videos: Wistia media IDs (Ramp hosts its demo videos on Wistia). Empty =
  // the player shows its poster and a "coming soon" note instead of playing.
  demo: {
    assets: 'https://cdn.jsdelivr.net/gh/usmankdesign/creb-web@1cc0d0647ead1e2198ab05a4a26b8a05ae6a86b7/assets/demo/',
    wistiaScript: 'https://fast.wistia.com/assets/external/E-v1.js',
    videos: {
      // Wistia account usmankdesign, folder "CREB See a Demo" (v4as44gtu1)
      lib_full: 'hxuhrlxxfq', lib_onboarding: 'aq1nm29tju', lib_invest: '93kfxjsgai', lib_withdraw: 'rt2qezyzsv',
      tour_onboarding_web: '1cmunzdtpl', tour_invest_web: '0zoywgrtnw',
      tour_onboarding_mobile: 'o5if3l6v6b', tour_invest_mobile: 'hyhrloj3gi'
    },
    // Tour email screen: the email goes to Webflow Forms (the form on the
    // page) and, on liveHosts only, to this Klaviyo list. Empty = Webflow only.
    leadListId: 'WQjH3H', // Klaviyo list "CREB_Webflow_Platform Tour Leads" (created 23 Dec 2026)
    leadSource: 'Platform tour',
    liveHosts: ['compoundrealestatebonds.com', 'www.compoundrealestatebonds.com']
  },

  // Calculator rates (nominal annual rates)
  rates: {
    creb: 0.085,     // CREB headline rate — used by both calculators
    hys: 0.044,      // High-yield savings comparison
    national: 0.005  // National average savings comparison
  }
};
