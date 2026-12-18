# CREB redesign — migration architecture, SEO/GEO preservation and Phase A plan

**18 Dec 2026 · Status: recommendation for approval · Owner: Usman · Prepared by Claude**

Every finding below comes from the live site and connected data on 18 Dec 2026: a crawl of all 187 URLs (sitemap + every Webflow page), Google Search Console (last 30 days, via Windsor.ai; older history isn't available on the current Windsor trial), DNS, the GTM container, and the Webflow project (pages, CMS, variables, styles, components, custom code, schema). Nothing was changed in production.

---

## 1. Existing Webflow architecture and production configuration

| Item | Finding |
|---|---|
| Webflow project | **CREB** (`69f689c731bd4a7b8ba2411c`), workspace *Compound Banc*. Staging `compounds.webflow.io` and production are **the same project**. No page branching (Enterprise only). No Shared Libraries installed or shared yet. |
| Domains | `compoundrealestatebonds.com` is the canonical host. `www` → apex and `http` → `https` both 301 (Webflow). DNS on Google Cloud DNS: apex A `198.202.211.1`, www CNAME `cdn.webflow.com`. Webflow hosting (Cloudflare edge). |
| Separate host | `support.compoundrealestatebonds.com` → Intercom help center (CNAME `us.intercomhelpcenter.com`). Not Webflow. **Still indexed** (30+ articles with impressions). |
| Pages | 55 Webflow pages: 20 static in the sitemap, 28 noindexed (campaign/landing/thank-you pages, `/help-center`, `/search`), `/401`, `/404`, and 1 draft (`/referral` → 404). 6 CMS collections: Blog Posts (31 live), Help Articles (83), Help Topics (18), Video Testimonials (6), Help Sections (utility), Newsrooms (no public items). |
| Canonicals | Every page has a self-referencing canonical on the apex host (187/187). |
| Robots | `robots.txt` = sitemap line only. `<meta name="robots">` on all pages: `max-image-preview:large, max-snippet:-1, max-video-preview:-1`; plus `noindex` on 28 pages. |
| Sitemap | Webflow auto sitemap, 156 URLs (20 static + 138 CMS items). |
| Redirects | Webflow 301 table in use (verified: `/privacy-policies` → `/privacy-policy`, trailing-slash normalisation). The full table is in Site settings › Publishing (not readable through the API on this plan) — **export it before any structural change**. Some old URLs 404 with no redirect (e.g. `/blog/q1-2026-market-report-…-2`, still has impressions). |
| Structured data | Site-wide `Organization`/`FinancialService` + `WebSite` graph in site head. Page-level JSON-LD stored in **Webflow's schema markup field** (readable/writable by API) on every key page: `FinancialProduct`, `AboutPage` + `Person`, `FAQPage` + `Article`, `BlogPosting`, `VideoObject`, `BreadcrumbList`, `DigitalDocument`. |
| Headings | Several indexed pages have multiple H1s today: Home 10, Bonds Overview 6, Blog 4, About 2. |
| Custom code | Site head/footer: verification metas, JSON-LD, ContentSquare, Optibase (+ anti-flicker), Hotjar, GA4 gtag, Intercom, Meta Pixel, creb-site-code **v1.0.1** CSS/JS (repo is at v1.0.2), ~30KB inline nav/mega-menu/mobile-drawer/help-accordion CSS+JS. Home page head: ~25KB of embed CSS (calculator, hero card, goal planner, bond guide popup). |
| Design system | 4,823 classes (1,830 combos), 7 variable collections (≈270 variables, two overlapping systems), 14 components with duplicates. |

## 2. Existing SEO / GEO / tracking infrastructure

**Search Console** — domain property `sc-domain:compoundrealestatebonds.com`, verified by DNS TXT. History belongs to the domain, so it survives any Webflow-side change. Last 30 days: 173 URLs with impressions; homepage 203 clicks / 4,949 impressions (avg position 6.8); blog posts are the largest non-home asset (8,404 impressions combined); `/product-overview` 821; `/about-us` 745 (incl. www).

**Observations that matter for the migration**
- **www URLs still collect impressions** (e.g. `www…/blog/how-to-buy-treasury-bonds` 1,380) even though they 301 to apex. Keep the www→apex redirect exactly as is; it is consolidating equity.
- **28 noindexed pages still show impressions** (`/help-center` 243, `/welcome-bonus` 180 …): noindex was set on Dec 13 and Google is dropping them. Don't change their status during Phase A.
- **Old help center on `support.`** still ranks (e.g. "role of Equity Trust", 407 impressions). Later opportunity: 301 its articles to the matching `/help/{slug}` (needs Intercom-side redirects; Phase B or later).
- A paid-ad landing URL with full UTM/gclid query was indexed once (2 impressions). The self-canonical handles it.

**GEO / AEO** — `llms.txt`: none (404). Strong entity data in JSON-LD (Organization, CIKs, people, FinancialProduct) and FAQ content on `/how-does-creb-pay-8-5` and `/is-creb-legit` (FAQPage). ChatGPT Business Hub profile approved (Dec). These URLs and their Q&A text are what AI systems cite: keep URLs, keep the text, keep the schema.

**Tracking (verified in page HTML and the GTM container)**

| System | ID / where it loads | Note |
|---|---|---|
| Google Tag Manager | `GTM-KCBJ92CH` via Webflow site setting (all pages) | Container includes GA4 `G-V458RF4474` **and a second GA4 `G-B3C5G93MT6`**, Google Ads `AW-10996925820`, LinkedIn Insight |
| GA4 | `G-V458RF4474` also hard-coded (gtag in site head) | ⚑ Likely double page_view if GTM also fires it — verify in GA4 DebugView; don't change during Phase A without approval |
| Google Ads | `AW-10996925820` via GTM | Conversions/triggers must be audited in GTM before any page cutover (triggers may use CSS selectors, IDs or URLs) |
| LinkedIn Insight | via GTM | — |
| Meta Pixel | `553298693388649` hard-coded | Lead events from custom code on CTAs |
| Hotjar | `3417919` | — |
| ContentSquare | `b3fcca7574c1b` | — |
| Optibase | site head + anti-flicker style | Active experiments may target legacy elements on Home — check before Home cutover |
| Intercom | `ljnuc8mg` (CREB domains, incl. compounds.webflow.io), `slu43bvt` (gold) | — |
| Klaviyo | creb-site-code forms (`.klaviyo-form`, bond guide) | — |
| Attribution | creb-site-code (UTM + click IDs → app.compoundbanc.com links) | Business-critical (ROAS) |
| Not present | Microsoft Clarity, Microsoft UET, TikTok, Reddit | — |
| Note | GTM and GA4 load on `compounds.webflow.io` too | Staging traffic already reaches production analytics; a separate dev project must not load production tags |

## 3. Page classification

**Rule**: Group A = pages with Google evidence of being indexed now: Search Console impressions in the last 30 days, on an indexable URL (200, no noindex, self-canonical). URLs that are indexable and in the sitemap but had no impressions in the window are **unverified** — not assumed indexed — and need a Search Console URL Inspection check. Full per-URL data (title, description, canonical, H1 count, clicks, impressions): `docs/inventory/group-a.csv`, `group-a-unverified.csv`, `group-b.csv`.

### Group A — static pages (17 verified + 1 unverified)

| URL | GSC clicks / impressions (30d) | Current title | H1s now | Redesign artifact |
|---|---|---|---|---|
| `/` | 203 / 4951 | Compound Real Estate Bonds (CREB) \| Fixed 8.50% Income | 10 | CREB homepage revamp · index.html (Dec 17) |
| `/product-overview` | 2 / 821 | How Compound Real Estate Bonds Work \| CREB Dashboard | 1 | CREB How It Works v1.0 (test) ⚑ confirm mapping |
| `/about-us` | 5 / 745 | About Us \| Compound Real Estate Bonds (CREB) | 2 | CREB homepage revamp · about.html |
| `/testimonials` | 3 / 363 | Investor Success Stories \| CREB Reviews | 1 | CREB homepage revamp · customers.html |
| `/ira` | 2 / 273 | Real Estate Bond IRA at a Fixed 8.50% \| CREB | 1 | CREB IRA v1.0 (test) |
| `/blog` | 0 / 235 | Real Estate Bond & Fixed Income Guides \| CREB Blog | 4 | CREB homepage revamp · blog.html |
| `/contact-us` | 2 / 199 | Contact Us \| Compound Real Estate Bonds (CREB) | 1 | CREB homepage revamp · contact.html |
| `/how-does-creb-pay-8-5` | 2 / 197 | How Does CREB Pay 8.5%? Where the Yield Comes From \| CREB | 1 | — none |
| `/referral-program` | 1 / 78 | CREB Referral Program — Share Something You Believe In, Earn Together | 1 | CREB Referral Program v1.0 (test) |
| `/terms-of-service` | 1 / 65 | Terms of Service \| Compound Real Estate Bonds (CREB) | 1 | CREB Terms of Service v1.0 (test) |
| `/is-creb-legit` | 1 / 41 | Is CREB Legit? How Compound Real Estate Bonds Works, Risks & Reviews | 1 | — none |
| `/legal-filings` | 2 / 20 | Legal Filings \| CREB | 1 | CREB Legal Directory v1.0 (test) |
| `/press` | 0 / 11 | Press and News \| Compound Real Estate Bonds (CREB) | 1 | CREB homepage revamp · press.html |
| `/help` | 0 / 7 | Help Center \| Compound Real Estate Bonds (CREB) | 1 | CREB Help Center v1.0 (test) |
| `/free-investor-guide` | 0 / 3 | Free Investor Guide \| CREB | 1 | — none |
| `/bonds-overview` | 0 / 1 | Fixed 8.50% Real Estate Bonds \| CREB | 6 | CREB Bond Overview v19.0 (test) |
| `/book-a-call` | 0 / 1 | Book a Call With Investor Relations \| CREB | 1 | — none |
| `/privacy-policy` ⚠ unverified | 0 / 0 | Privacy Policy \| Compound Real Estate Bonds (CREB) | 1 | CREB Privacy Policy v1.0 (test) |

### Group A — CMS templates (91 verified items + 47 unverified)

| CMS template (URL pattern) | Items with impressions | Items unverified | Clicks / impressions (30d) | Redesign artifact |
|---|---|---|---|---|
| blog post `/blog/{slug}` | 18 | 13 | 18 / 8404 | — none |
| help topic `/help-topic/{slug}` | 13 | 5 | 2 / 100 | CREB Help Topic v1.0 (test) |
| help article `/help/{slug}` | 55 | 28 | 13 / 820 | CREB Help Article v1.0 (test) |
| video testimonial `/video-testimonials/{slug}` | 5 | 1 | 2 / 90 | — none |

One template serves every item, so Phase A redesigns **4 templates**, not 138 pages; unverified items follow automatically when they're confirmed.

**Group A pages without a redesign artifact** (7): `/how-does-creb-pay-8-5`, `/is-creb-legit`, `/book-a-call`, `/free-investor-guide`, the blog post template, the video testimonial template, and the mapping of `/product-overview` to the "How It Works" artifact needs confirmation. These need a design in the new system before they can be built (§9).

### Group B — out of Phase A scope (31)

| URL | Why B | Impressions (30d) |
|---|---|---|
| `/401` | not in sitemap | 0 |
| `/404` | not in sitemap | 0 |
| `/call-booked` | noindex (set Dec 13) | 0 |
| `/cash-vs-ira` | noindex (set Dec 13) · still has impressions, dropping | 12 |
| `/creb-ira-401k` | noindex (set Dec 13) · still has impressions, dropping | 3 |
| `/creb-ira-rollover` | noindex (set Dec 13) · still has impressions, dropping | 30 |
| `/creb-ira-rollover-v2` | noindex (set Dec 13) · still has impressions, dropping | 5 |
| `/creb-private-client` | noindex (set Dec 13) | 0 |
| `/creb-private-client-lp` | noindex (set Dec 13) · still has impressions, dropping | 64 |
| `/help-center` | noindex (set Dec 13) · still has impressions, dropping | 243 |
| `/idle-cash` | noindex (set Dec 13) · still has impressions, dropping | 63 |
| `/investor-guide-thank-you` | noindex (set Dec 13) | 0 |
| `/investor-overview-architectural` | noindex (set Dec 13) · still has impressions, dropping | 59 |
| `/investor-overview-editorial` | noindex (set Dec 13) · still has impressions, dropping | 28 |
| `/invite` | noindex (set Dec 13) | 0 |
| `/ira-benefits` | noindex (set Dec 13) · still has impressions, dropping | 11 |
| `/ira-book-a-call` | noindex (set Dec 13) · still has impressions, dropping | 15 |
| `/ira-claim-1000` | noindex (set Dec 13) · still has impressions, dropping | 12 |
| `/ira-new-customers` | noindex (set Dec 13) · still has impressions, dropping | 17 |
| `/ira-open-online` | noindex (set Dec 13) · still has impressions, dropping | 1 |
| `/ira-welcome-offer` | noindex (set Dec 13) · still has impressions, dropping | 27 |
| `/is-creb-legit-v2` | noindex (set Dec 13) | 0 |
| `/landing-page` | noindex (set Dec 13) · still has impressions, dropping | 46 |
| `/new-customer-bonus` | noindex (set Dec 13) · still has impressions, dropping | 11 |
| `/private-client` | noindex (set Dec 13) · still has impressions, dropping | 2 |
| `/private-consultation-trust` | noindex (set Dec 13) · still has impressions, dropping | 14 |
| `/refer` | noindex (set Dec 13) | 0 |
| `/referral` | HTTP 404 | 0 |
| `/search` | noindex (set Dec 13) | 0 |
| `/thank-you` | noindex (set Dec 13) | 0 |
| `/welcome-bonus` | noindex (set Dec 13) · still has impressions, dropping | 180 |

Plus every Claude artifact without an indexed URL (CompoundMoney® concepts, IRA campaign variants, Homepage v1–v3 iterations).

## 4. Risks of each development approach

| Risk | A. New Webflow project, move domain | B. Build inside production project | C. Recommended hybrid (§5) |
|---|---|---|---|
| Live site disrupted during build | None | Medium (shared publish, half-built work in the live project) | None (build happens elsewhere; production only receives finished, unused library assets) |
| Every URL must exist at launch | **Yes: all 187 URLs incl. 28 campaign pages with live ad spend, Calendly thank-you pages, invite/refer flows** → forces Group B into Phase A or breaks them | No | No |
| 301 table, CMS items, slugs, forms, search, 404/401, page schema to recreate | All, by hand or API (CMS item IDs change) | None | None |
| Domain move / SSL / hosting plan | Yes (second hosting plan, domain reassignment, short SSL window) | No | No |
| Legacy and new styles mixed | Clean | Coexist (namespaced) | Coexist in production, namespaced and read-only (library) |
| Reviewable previews | Yes (webflow.io) | Poor (draft pages can't be previewed on staging) | Yes (dev project webflow.io) |
| Per-page rollout and rollback | No (big bang) | Yes | Yes |
| Tracking continuity | Must reinstall everything; GTM site setting, integrations | Unchanged | Unchanged |
| Cost | Extra site plan | None | Dev project needs no hosting plan; Shared Libraries depend on workspace plan (⚑ verify) |

## 5. Recommended architecture: build clean in a development project, deliver in place

1. **Development project** "CREB — Design System" (new, blank, in the Compound Banc workspace; staging only on its webflow.io; no hosting plan). It holds the whole new system (DS variables, `c-/l-/t-/u-` classes, `DS /` components) and full builds of every Group A page and the 4 CMS templates (with a copy of the 4 collections' schema and items for realistic testing). All design QA happens here: visual comparison with artifacts, responsive, accessibility, interactions. **No production tags** on it (no GTM, no Pixel), so dev traffic never pollutes analytics.
2. **Shared Library**: the dev project shares its library; the production project installs it. Production receives the variables, classes and components **read-only and unused**, so a normal production publish changes nothing visible. Library tag styles stay **off** (they would restyle legacy pages).
3. **Assemble each Group A page in production as a draft** at a temporary slug (e.g. `/about-us-next`, never published, so never crawlable and never in the sitemap), built only from library components, with today's content and the exact SEO title, description, OG data and page JSON-LD copied over by API. Its custom code is the creb-web **page bundle** (`creb-page.min.js` + CSS), loaded at page level only; legacy pages keep creb-site-code unchanged.
4. **Cut over page by page** (each batch needs your approval): site backup → old page renamed to `/legacy-…` and set to draft (kept, not deleted) → new page takes the original slug → publish → verify live. Webflow offers to create a redirect when a slug changes: **decline** (the URL itself isn't changing).
5. **CMS templates** can't be drafted: they are rebuilt in the dev project first, rehearsed against real items, then swapped in production in one quiet-window change with a backup taken immediately before.

**Why this is the best option for CREB:**
- SEO equity is tied to the domain and to each URL. Search Console is a DNS-verified domain property. Analytics are tag- and domain-based. Keeping the production project keeps all of these exactly as they are.
- The 301 table, CMS slugs, page schema, campaign pages, forms, Optibase and integrations stay untouched.
- Option A could only launch after Group B was rebuilt, which the phase gate forbids.
- The new system stays fully independent. It is authored only in the dev project, arrives namespaced and read-only, and is never mixed with legacy classes.

**Fallback if the workspace plan doesn't include Shared Libraries** (the first share attempt returns 402): the same dev-project workflow. I recreate the identical system in production from `tokens/tokens.json` and the component specs, scripted through the Webflow API, so both copies are generated from one source and can be diffed.

## 6. How SEO equity and tracking continuity are preserved

- **URLs**: every Group A URL keeps its exact path; CMS item slugs are untouched (same items, same project). No new redirects are needed.
- **Canonical, robots, sitemap**: Webflow keeps emitting the self-canonical and the same meta robots. Draft pages never enter the sitemap. `robots.txt` is unchanged.
- **Metadata**: SEO title/description, OG title/description/image copied per page. Verified by automated diff of the live HTML before vs after cutover.
- **Structured data**: page JSON-LD copied verbatim through the schema API, then validated live (Rich Results Test). Site-wide graph unchanged.
- **Content**: same copy, same FAQ text (AI-cited). Design changes only. Headings fixed to one H1 per page (improves on today's 10 H1s on Home).
- **Internal links**: the new nav, footer and body links point to the same URLs.
- **Images**: same assets, alt text kept or improved, explicit dimensions, lazy below the fold.
- **Performance**: Core Web Vitals measured before and after on each page. Budget: CSS < 60KB gz, JS < 40KB gz. Fonts preloaded.
- **Tracking**:
  - GTM stays in the Webflow site setting, so it loads on new pages automatically.
  - Every CTA keeps its tracking hooks (`data-cta`, `data-loc`, the same IDs where GTM triggers use them) and dataLayer event names. A GTM trigger audit is needed first (container export or GTM access).
  - Meta Pixel and Lead events, Klaviyo forms and attribution keep working, because creb-site-code stays site-wide and the page bundle deliberately excludes duplicates. This is tested in the repo.
- **After each cutover**: request indexing in Search Console. Watch for 14 days: GSC impressions and position per URL, GA4 sessions and conversions per page, Ads conversions, 404s.

## 7. How redesigned pages replace their existing counterparts

Order (low risk first, highest value last, once the system is proven): Terms → Legal Filings → Press → Contact → Help + Help Topic/Article templates → Referral Program → Testimonials → About → Blog + blog post template → IRA → Product Overview → Bonds Overview → Home. Each step goes through the gate in §6, and the next batch waits for a clean 7-day read on the previous one.

## 8. Rollback and contingency

- **Per page (minutes)**: swap slugs back (`/legacy-x` → `/x`, new page → draft) and publish. Nothing was deleted.
- **Whole site**: the Webflow backup taken before each batch can be restored. Webflow takes a pre-restore backup, so the restore itself can be undone.
- **Code**: Webflow pins a creb-web tag; rollback means pointing back to the previous tag. creb-site-code is never changed during Phase A.
- **Templates**: backup immediately before; the old template structure kept until the 14-day check passes.
- **DNS, domain, hosting**: untouched, so nothing to roll back there.
- **Triggers for rollback**: tracking events missing on a cutover page; any Group A URL returning non-200; organic impressions for the page down > 30% for 7 consecutive days with stable site-wide impressions; conversion rate down > 25% over 7 days at comparable traffic.

## 9. Decisions needed before Phase A build starts

1. Approve the architecture (§5), or choose another.
2. Create the dev Webflow project in the Compound Banc workspace (a dashboard action; this tool can't create sites) and share its ID.
3. Create the empty public GitHub repo `usmankdesign/creb-web` (the session can't create repositories).
4. Display serif: Sanomat Web or Compound Arizona. Season Sans Medium/SemiBold files.
5. The 7 Group A pages with no artifact: I design them in the new system as artifacts for your approval, or they stay on legacy for now.
6. GTM access or a container export, to audit triggers before any cutover.
7. Optionally, run URL Inspection on the 48 unverified URLs (or upgrade the Windsor history window) to settle their status.

**Production migration (any cutover) and Group B both require your explicit authorization. Neither starts automatically.**
