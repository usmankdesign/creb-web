# Tracking inventory — GTM-KCBJ92CH

Source: live container **version 23** ("Calendly UTM passthrough (marketing site)", published 2026-11-23 by chase@cometogether.media), read 2026-12-20. 19 tags, 9 triggers, 5 user variables, 6 built-in variables. No templates, no folders in use.

## Tags

| ID | Tag | Type | Fires on | Notes |
|---|---|---|---|---|
| 3 | GA4 Configuration – Marketing Site | Google tag | Hostname contains compoundrealestatebonds.com | G-V458RF4474 |
| 6 | Conversion Linker | Conversion linker | All Pages | duplicate of 31 |
| 8 | Sign-up Form | Google Ads conversion | Sign-up Submission | AW-10996925820 / 66NfCLrd29kZEPyK3_so |
| 9 | Call From Website | Google Ads call conversion | All Pages | label tbcKCMDo39kZEPyK3_so (number swap) |
| 13 | GA4 sign-up | GA4 event `sign_up` | Sign-up Submission | G-V458RF4474 |
| 14 | LinkedIn Tag | Custom HTML | All Pages | partner 6958300 |
| 15 | Google Tag G-Y0LSRS4YW6 | Google tag | — | **paused** |
| 16 | Google Tag AW-10996925820 | Google tag | All Pages | |
| 17 | Webflow UTM Parameter Carryover | Custom HTML | All Pages | **paused** |
| 19 | Store GCLID to Internal Links | Custom HTML | DOM Ready | **paused** |
| 22 | GA4 Configuration – App | Google tag | Hostname contains app.compoundbanc.com | G-B3C5G93MT6 (app property) |
| 24 | FB Lead Pixel | Custom HTML `fbq track Lead` | thank you page view | |
| 30 | Google Ads – Deposit Conversion | Google Ads conversion | CE deposit_complete | hJjwCPLarc4cEPyK3_so (app) |
| 31 | Google Ads – Conversion Linker | Conversion linker | All Pages | duplicate of 6 |
| 33 | Meta – CompleteRegistration (sign_up) | Custom HTML | Sign-up Submission | |
| 35 | Google Ads – IR Call Booked (Calendly) | Google Ads conversion | `ir_call=booked` in URL, or path /call-booked | s_alCJTX2ZQdEPyK3_so |
| 37 | GA4 – ir_call_booked | GA4 event | path /call-booked | G-V458RF4474 |
| 38 | Meta – IRCallBooked | Custom HTML `fbq trackCustom` | path /call-booked | |
| 39 | CREB – Calendly UTM passthrough | Custom HTML | marketing hostname | rewrites `a[href*=calendly]` and `iframe[src*=calendly]` |

## Triggers

| ID | Trigger | Condition |
|---|---|---|
| 10 | Mobile Call | Click URL contains `tel` (not used by any tag) |
| 12 | Sign-up Submission | dataLayer event `sign_up` |
| 18 | All DOM Ready Events | DOM ready |
| 20 | Hostname > compoundrealestatebonds.com | Page Hostname contains it |
| 21 | Hostname > app.compoundbanc.com | Page Hostname contains it |
| 23 | thank you page view | Page URL contains `thank-you` |
| 29 | CE – deposit_complete | dataLayer event `deposit_complete` |
| 34 | PV – IR Call Booked | Page URL contains `ir_call=booked` |
| 36 | PV – Call Booked | Page Path contains `/call-booked` |

Variables: DLV deposit_value, user_data.email, transaction_id, currency, gclid. Built-ins: Page URL, Page Hostname, Page Path, Referrer, Event, Click URL.

## What the redesign must preserve

Nothing in the container selects by CSS class or element ID, so new class names cannot break tracking. The dependencies are:

1. **URL slugs**: every `*thank-you*` page (Meta Lead) and `/call-booked`; the `ir_call=booked` redirect parameter.
2. **dataLayer events**: `sign_up` (Ads, GA4 and Meta sign-up conversions) and `deposit_complete` (app). Event names and payload keys must not change.
3. **Calendly embeds** stay as plain `<a href>` links or `<iframe src>` pointing at Calendly so tag 39 can append UTMs.
4. **Phone numbers** stay as visible text and `tel:` links so the Ads call-conversion number swap (tag 9) keeps working.
5. **Hostname**: GA4 marketing (tag 3) and Calendly passthrough fire only on compoundrealestatebonds.com, but Ads, LinkedIn and conversion linkers fire on All Pages, which includes the webflow.io staging/dev domains.

## Issues found (not changed; for the owner to decide)

- GA4 G-V458RF4474 loads both from GTM (tag 3) and from the hard-coded snippet in Webflow head code, so marketing-site page views are likely double counted.
- Two conversion linkers (6 and 31) do the same job.
- Three paused legacy tags (15, 17, 19) and an unused trigger (10).
- Ads/LinkedIn tags fire on staging and dev domains; add a hostname exception before the dev project gets traffic.
- The previously unknown G-B3C5G93MT6 is the app.compoundbanc.com property, not the marketing site.
