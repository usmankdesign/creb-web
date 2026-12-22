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

  // See a demo pages (/see-a-demo, /see-a-demo/library, /explore-platform).
  // assets: tour data, platform screens and voice-over clips, served from this repo
  // by jsDelivr at the pinned commit that added them (images and short audio
  // only, never video). New assets = new commit, then update this line.
  // videos: Wistia media IDs (Ramp hosts its demo videos on Wistia). Empty =
  // the player shows its poster and a "coming soon" note instead of playing.
  demo: {
    assets: 'https://cdn.jsdelivr.net/gh/usmankdesign/creb-web@345090ea144cb77cef314d52fc1fb6912332848c/assets/demo/',
    wistiaScript: 'https://fast.wistia.com/assets/external/E-v1.js',
    videos: { lib_full:'v83epchskb', lib_onboarding:'cf4ps170y9', lib_invest:'yjnv9fw8xn', lib_withdraw:'pe83vyxucu', tour_onboarding_web:'cf4ps170y9', tour_invest_web:'yjnv9fw8xn', tour_withdraw_web:'pe83vyxucu', tour_onboarding_mobile:'h0bd9yens7', tour_invest_mobile:'2mow0u1jjp', tour_withdraw_mobile:'29f366x6g5' },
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
