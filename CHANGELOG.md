# Changelog

All notable changes to creb-web. Semver: major = renamed/removed tokens, minor = new tokens or modules, patch = fixes.

## 0.47.0 — 2026-12-28
- Guide panels (spec 3.32.0): timelines inside Education article bodies keep their own grid rhythm (no list margin). Webflow adds the `c-timeline is-3` combo.

## 0.46.1 — 2026-12-28
- Education article body: system panels (`c-card`, `l-grid`, `c-spec`, `c-checklist`) get `space/24` before and after, for static guides such as /understanding-your-investment. Spec 3.31.0.

## 0.46.0 — 2026-12-26
- Section-head guard: no top margin inside `c-section-head__title` (heading/lead tops align). QA: section-head margin rule, pixel alignment of heading vs lead at 1440, off-system button colours (incl. guide popup and drawer). Spec 3.30.0.

## 0.45.1 — 2026-12-26
- Removed the one-off `c-holdings__foot` CSS (fine print now uses `c-legal`). QA: fails section fine print without `c-legal` and any `c-arrow-link` that renders differently from the page's first one.

## 0.45.0 — 2026-12-26
- Photo panel (`c-photo-frame__card`, spec 3.28.0): sheet shadow and 4:5 phone crop in `styles/bond.css`.

## 0.44.0 — 2026-12-26
- Bond Overview v2: media card (`c-card is-media`, `__media`, `__img`, `__stat`, `__content`, `__meta`) and `c-holdings` grid for the "What we invest in" allocation (spec 3.27.0). Webflow classes carry layout and tokens; `styles/bond.css` adds the chip shadow, the fine-print measure and the horizontal tablet cards.

## 0.43.1 — 2026-12-24
- Article tables fit the column on phones (no forced minimum width); they still scroll when content is wider.

## 0.43.0 — 2026-12-24
- `ui/rich-text-clean`: unwraps dead `#` links; migrated tables move into the CO `.c-table` panel with inline styles removed (smoke test covers both).
- `styles/education.css`: rich text h3/h4/list/figure rhythm, table rows, card rails snap on tablets, 40px touch area for View all.
- `scripts/qa_layout.py`: Related content heading may be `t-h3`.

## 0.42.3 — 2026-12-24
- Education list sections sit closer together (3/4 of `section/y-sm` per same-background edge); `qa_layout.py` checks it.

## 0.42.2 — 2026-12-24
- Education *View all* sits on the section heading's baseline.

## 0.42.1 — 2026-12-24
- Article aside labels (In this article, Share this article) use `size/label`.

## 0.42.0 — 2026-12-24
- New `ui/rich-text-clean`: removes blank spacer paragraphs migrated from the old CMS, so the gap between article sections is the designed `space/32`.
- Article h2 to its content: `space/24`.

## 0.41.1 — 2026-12-24
- Reading time sits on the same baseline as the date beside it, with equal space either side of the dot.

## 0.41.0 — 2026-12-24
- New token `container/article` (760px) for the Education article column.
- `styles/education.css`: article hero breadcrumb sits level with the image top; space between a date and the reading time.

## 0.40.0 — 2026-12-24
- New `ui/menu-dismiss`: Education `details.c-menu` dropdowns close on an outside click, when another menu opens, and on Escape.
- `styles/education.css`: clock icon before `[data-creb-read]` reading times; article body h2 spacing (`space/32` above, `space/16` to content) and `radius/md` images; hero title leading/tracking; uppercase aside labels; share widget matches the help share rail; View all centres on its heading.
- `styles/demo.css`: `c-demo__back is-next` nudges right on hover.
- `scripts/qa_layout.py`: Education list headings may be `t-h3`.

## 0.39.3 — 2026-12-24
- `ui/blog-filter`: chips are found by `data-creb-topic` outside the grid (Webflow renders Buttons as `<a>`, so `button[...]` matched nothing and stage/length chips did nothing). The `is-active` chip sets the starting filter, so the hub's stage section opens on "Getting started" only. Smoke test covers Webflow markup.

## 0.39.2 — 2026-12-24
- `ui/blog-filter` and `ui/rail`: clicks on chips, Load more and rail arrows no longer follow the `href="#"` Webflow gives its Button elements (the page used to jump to the top). Rail arrows read `aria-disabled` at the ends.

## 0.39.1 — 2026-12-24
- Docs only (no build change): spec 3.21.1 records the Education CMS wiring (Blog Topics *Posts* reference, full reading-time label, current-item card links). `webflow/dev-site-code.html` points at the 0.39.0 build.

## 0.39.0 — 2026-12-24
- Education pages: `styles/education.css` (menu, card, chip, slider and article states, reduced motion).
- New `ui/article-toc`: h2 headings in a CMS article body become "In this article" targets.
- `ui/help-toc`: heading targets are labelled by their own text (shortened).
- `ui/blog-filter`: optional `[data-creb-count]` shows the number of cards.

## 0.38.7 — 2026-12-24

- Docs only (no build change): spec 3.20.8 records the Help article disclaimer, the spaced logo bar and the two new Contact page sections, all built from existing CO classes in Webflow.

## 0.38.6 — 2026-12-24

- Stacked benefit cards: with 5 or 6 cards the grid gets one (or two) tabs of bottom padding, so the last card clears the legal line below it (same 28–32px gap as the 4-card homepage). Previously the 5th card ran over the line on How it works.

## 0.38.5 — 2026-12-23

- Stacked benefit cards: offsets for a 5th and 6th card, so How it works' five-card stack tabs correctly (the 5th card no longer slides up to the first card's top).

## 0.38.4 — 2026-12-23

- Help Center search results: on hover (and arrow-key highlight) the title turns brand green (`action/primary`) with an underline; the grey background fill is gone.

## 0.38.3 — 2026-12-23

- Help Center search: the suggestions list is no longer clipped by the hero or hidden under the sticky topics bar (while open, the hero stops clipping and sits above the next section; the topics bar steps beneath it; the site header stays on top).
- Help Center search: a "Results for “…”" line tops the list ("No results for “…”" plus a contact link when nothing matches).

## 0.38.2 — 2026-12-23

- Tour on phones: the email field is 16px, so iOS no longer zooms the page in when it is tapped (and the field is blurred on submit).
- Tour on phones, interactive phone view: the phone fills the width and the stage scrolls between the fixed bar and the fixed step card; each step scrolls its highlight into view. Voice-over (left) and the progress ring (right) sit just above the step card.

## 0.38.1 — 2026-12-23

- Tour on phones: the progress launcher is a round 44px ring in the right-hand gutter (was a lopsided pill clipping the phone frame); the phone frame now always leaves room for it. "100%" uses a smaller label so it stays inside the ring.
- See a Demo card titles use `size/title-sm` (combo `c-demo-card__title`, all three cards); Video library heading is larger on phones (midway between `size/h2` and `size/h3`). Both set in Webflow.

## 0.38.0 — 2026-12-23

- Header: Log in is a plain text link, new See a demo outline button (`c-header__demo`) sits between it and Open account. Drawer gets the same (`c-drawer__demo`, Log in as text). Resources dropdown and drawer list See a demo.
- See a Demo: when the tour and videos cards stack (tablet and mobile), the text sits above the image.
- Demo pages: "app" wording replaced with "platform" (tour card text, tour email screen, tour meta description, tour toolbar labels and screen alt text).

## 0.37.0 — 2026-12-23

- Tour slug renamed `/explore-product` → `/explore-platform` (product → platform naming). The page was never on production, so no redirect is needed.
- Marquee pace: `data-creb-speed` is now seconds per logo set, so repeating a short set no longer speeds the strip up (demo pages move at the homepage pace again, about 5x slower than the last build).
- See a Demo: below desktop, the Investor Relations card moves after the tour and videos cards (`order` on `c-demo-card.is-call`, medium and down).
- New token `mask/fade-x`. The demo pages' press strip fades out at the left and right edges.
- Marquee fix: with few logos (demo pages), one copy of the set was narrower than the bar, so the strip ran empty after each loop. The module now repeats the set until it covers the bar before duplicating it.

## 0.36.2 — 2026-12-23

- Tour: the email screen now shows on every visit, like Ramp's (no longer remembered in the browser).
- Videos re-recorded full-bleed: the app screen fills the whole web frame (no stone margin); title-card text balanced over two lines. New Wistia IDs.
- Play button on thumbnails is now live markup (`c-play` > `__svg` with `__ring`, `__disc`, `__icon`), identical to Ramp: frosted disc with a lighter ring and white icon; on hover ring and icon turn brand green (`action/primary`), disc ink; inner disc r18 of 26, duration/base linear, no scaling. Thumbnails no longer bake in a play button.

## 0.36.1 — 2026-12-23

- Demo videos re-recorded from the current interactive tour (web and mobile, all three parts plus the full walkthrough): logo intro, title card in the site design language (no logo on the card), voice-over per step. New Wistia IDs in `CONFIG.demo.videos`; Withdraw now has its own tour video.
- Chapters and lengths updated (`tour.json` videoMeta, video library). Thumbnails rebuilt in the original style (web screen card, phone mockup, black overlay) without titles, lengths or pills; new tour posters.
- Build scripts in `tools/demo-video/`.

## 0.36.0 — 2026-12-23

- See a demo, Platform videos and Interactive platform tour, built from the artifacts in the Ramp pattern. Slugs match Ramp: `/see-a-demo`, `/see-a-demo/library`, `/explore-product`.
- New module `demo/video-library`: any `[data-creb-video="full|onboarding|invest|withdraw"]` opens a pop-up player with chapters and "Up next".
- New module `demo/tour`: the interactive tour mounts on `[data-creb="tour"]`, loads `assets/demo/tour/tour.json`, app screens and voice-over clips from this repo (jsDelivr, pinned to commit 1cc0d06), and moves the Webflow email screen (`[data-tour-gate]`) into its pop-up. The email goes to Webflow Forms, and to Klaviyo on live hosts once `CONFIG.demo.leadListId` is set.
- New util `video`: one interface over Wistia (Ramp's host for its demo videos). The eight videos are uploaded to Wistia (folder "CREB See a Demo") and their IDs are in `CONFIG.demo.videos`; an empty ID shows the poster and "Video coming soon".
- Tour emails: Webflow Forms (form "Platform tour") plus Klaviyo list `CREB_Webflow_Platform Tour Leads` (`CONFIG.demo.leadListId`), Klaviyo only on the live domain.
- Webflow (dev site): the three pages are built on design-system classes with every spacing, colour, radius and type value bound to CO variables; new asset `compound-reb-wordmark-dark.svg`.
- Styles `demo.css`, `demo-tour.css`. Assets `assets/demo/` (images and short audio only; videos are never served from jsDelivr).

## 0.35.2 — 2026-12-21

- Spec tables: a legend directly under a rule head gets 14px top/bottom padding and 14px between items (fixes the cramped Assets list on /is-creb-legit).

## 0.35.1 — 2026-12-21 (Webflow only, no code change)

- 404 page rebuilt in the design system (stone page hero, two CTAs, popular-pages links, shared header, footer and bottom bar).
- Offers dropdown: eyebrows removed, panel one `space/56` wider, column right padding `space/40`.

## 0.35.0 — 2026-12-21

- Removed token `nav/panel-min-h` (added in 0.34.1, never on production): dropdowns size to their own content again. Removal of a token, so a minor bump while the project is pre-1.0.
- Webflow: Company Newsroom back in the first column; new combo `c-header__panel-col is-single` gives the Offers column right padding `space/28`.
- Webflow still points at d619a0a (its only difference is the unused variable), so no new code lines are needed.

## 0.34.2 — 2026-12-21

- Dropdown bottom padding 1.25x the top (35 / 28); `nav/panel-min-h` 336 → 329 to match. Nav promo pills enlarged (Webflow images).

## 0.34.1 — 2026-12-21

- Token `nav/panel-min-h` (336px): every nav dropdown is the Bond dropdown's height. Dropdown bottom padding is 1.5x the top (42 / 28); promo CTA text one step smaller (`size/ui-sm`).
- Nav promo graphics redrawn on the dark CTA stripes with a larger white card; Company Newsroom moved to the second column.
- Bond guide popup columns 1.45fr / 1fr so the heading sits on two lines.

## 0.34.0 — 2026-12-21

- New token `filter/backdrop` (blur 6px): the bond guide popup now softly blurs the page behind it.
- Bond guide popup smaller: `modal/max` 1000 → 880, `modal/media` 500 → 440 (body padding 48 / 40 set in Webflow).
- Nav (Webflow): Bond and Company promo graphics redrawn with the striped CO mark (no bubbles); Company promo shows 10,000+ investors; Resources is two columns (Education, Support, Reviews | Press, Careers); Company "Reviews" renamed "Customer reviews".

## 0.33.1 — 2026-12-21

- Home (mobile): one-line "What is CREB" title now measured against the title's max width as well as the screen, with a small safety margin, so it stays on one line from 320px to 767px.

## 0.33.0 — 2026-12-21

- Hero calculator: new optional `data-creb-start` sets the starting amount (the slider moves to it on load). Homepage now starts at $100,000 on a $500 to $1,000,000 range.
- Home (mobile): "What is CREB" section title capped so "A real estate income bond" fits one line on phones; Bond snapshot card title 1.2x larger on mobile.

## 0.32.0 — 2026-12-21

- Nav: each dropdown's right column is now a single promo card (image, title, one line, accent link with arrow) instead of two small cards, and the same card appears at the bottom of each mobile drawer screen. Bond Overview → How CREB pays 8.50% APY; Company → investor stories; Offers → IRA new customer offer. New classes `c-nav-promo*`, `c-drawer__promo`.

## 0.31.0 — 2026-12-21

- Webflow (dev): `c-join__text` now carries the section-head title gap below the CTA heading (18px at 1440), so every join CTA (Referral, Press, Is CREB legit, dark and light) spaces heading and subheading the same.

- Notification card on a photo (`c-photo-frame .c-notice`, Referral hero): inset 24 from the bottom-right of the photo (12 on phones) instead of flush against its edge, and an opaque card so the stacked ghost cards peek out above it rather than showing through.
- Header, Overlay variant (white nav over dark photo heroes: IRA, Referral): black top bar with light utility links, matching the Dark variant (it was stone).
- Header, Overlay Light variant (stone page heroes: Help Center, help topics and articles, Is CREB legit, Privacy, Terms, Legal…): the bar is solid `surface/subtle` instead of transparent, so the hero stripes no longer show behind the nav.

## 0.30.2 — 2026-12-21

- Webflow (dev), Help Center hub: topic rows 32 apart (was 48) and topic groups (CREB 101, The Bond, …) now 32 apart too (was 80); outer edges unchanged.

## 0.30.1 — 2026-12-21

- Static article: the 16px gap under a panel's rule head applies only to a rule head directly in the card, so the first cell of a two-column spec no longer sits lower than its neighbour.
- Spec grid rows align to the top (Yes/No sits on the question line; stacked values no longer drop to the bottom of taller neighbours).
- Webflow (dev): Offers panel uses new combo `c-header__panel.is-single`, width (panel + feature + gutter) / 2, so its one column is exactly as wide as a column in the two-column panels.

## 0.30.0 — 2026-12-21

- Spec table variants: `c-spec is-grid` (two columns, one on phones, rule head across both) and `is-grid is-stack` (term above a left-aligned value). Used on /is-creb-legit for "CREB at a glance" and Key terms, as in the v2 artifact.
- Webflow (dev): the Offers menu lists both offers in one column (new combo `c-header__group.is-next`, `space/32` above the second group).

## 0.29.0 — 2026-12-21

- Section nav / table of contents: scroll-spy rewritten. The active link follows the last section whose top has passed 30% of the viewport, the final sections light up at the bottom of the page, a clicked link is marked at once, and every section nav on a page works (before, only the first one did, and the active section was lost when the 5% detection band fell between sections).
- Webflow (dev): the copy-link share icon is now the standard two-link chain (24px grid, 2px stroke) on the Help article template and /is-creb-legit, the only places it appears.
- Help TOC active link is now clearly visible: accent colour, medium weight and a 2px accent bar on the divider (it was ink on a 1px line, barely different from the rest).

## 0.28.1 — 2026-12-21

- Trend chart: round axis steps (0, 10, 20, 30), first and last date labels no longer clipped, the event label flips left when it would overflow, hover dots now show, every date label shown above 420px wide.

## 0.28.0 — 2026-12-21

- New module `ui/trend-chart` (`data-creb="trend"`): an interactive line chart drawn from the data table inside it, so the chart and the "View the data behind this chart" table can never disagree. Hover, tap or arrow keys move a live readout between dates; Escape or leaving the chart restores the summary. It redraws at its real width (labels stay legible on phones), shows every other date label on narrow screens, and supports a dashed event marker. Styles in bond.css; smoke-tested.
- Static help article pattern (`[data-creb-article]` on `c-help-article__body`): chapters (`c-help-chapter`, `data-creb-toc-target`) of `u-prose` text and system figures, with a table of contents in the share rail. Article rich-text heading and bullet styles now apply only to class-less h3 and ul, so `c-rule-head`, `c-risk` and other components inside an article keep their own type.
- Webflow (dev): new page `/is-creb-legit` built from the production v2 content on the Help article layout, with the balance-sheet asset mix (`c-alloc is-lg`), the bonds-outstanding trend chart, spec panels, leadership cards, risks grid, FAQ, join CTA and fine print. SEO, Open Graph and JSON-LD (Article, Breadcrumb, FAQ) set.

## 0.27.1 — 2026-12-21

- Mobile drawer: tapping a sub-menu (Bond Overview, Company, Offers) no longer shuts the drawer. Webflow renders those buttons as `a href="#"`, which the "close on link tap" handler treated as navigation; in-drawer controls are now excluded.

## 0.27.0 — 2026-12-21

- Rails scroll sideways only (`overflow-y: hidden`): the homepage Getting started cards no longer wobble up and down while dragged.
- Type system rule (DESIGN-SYSTEM.md): one eyebrow style (`t-eyebrow u-color-accent`), all-caps `t-overline` retired as an eyebrow; every section-level h2 is `t-h2`. qa_layout now fails pages that break it. Webflow: eyebrows unified on Home, About, Bond overview, How it works, Legal and Referral; Home product heading, Bond overview section headings and Referral "Program terms" set to t-h2.
- Nav: "Dashboard" is now "How it works"; new Offers menu (desktop panel and mobile drawer screen) with the IRA new customer offer and Refer a friend.
- Legal directory column gap space/96; homepage product CTA (Start investing + note) hidden on phones.

## 0.26.0 — 2026-12-21

- Rails (every `[data-creb="rail"]`): arrows go to real card positions, clamped to the first and last card, so tapping back at the start can no longer strand the cards off to the right on iPhone. When a swipe settles outside the range or between cards, the rail goes back to the nearest card. `overscroll-behavior-x: contain`, one card per swipe (`scroll-snap-stop`), and no hover lift on touch screens. A rail no longer needs an id. The homepage steps rail now has `data-creb="rail"`.
- Fine print (`c-legal`): on phones it runs full width with centred text on every page (fine-fit shrink-wrap is desktop and tablet only). The Legal, Referral and Testimonials disclaimers now use the standard `c-legal t-fine u-color-fine u-text-center`.
- Legal directory: wider gap between the two columns (Webflow combo `l-grid.is-2.is-wide`, space/128 desktop, space/48 tablet).
- Privacy and Terms: the artifact's in-page Table of Contents (numbered accent links) after the introduction.

## 0.25.0 — 2026-12-21

- Slugs: /legal-filings → /legal, /referral-program → /referral (Help Center already /help). 301s on staging for /legal-filings, /legal-fillings, /referral-program and /help-center; every internal link, footer, header, CMS article and JSON-LD URL points at the new paths.
- Footer nav links: hover turns the text green and draws the line in from the left (same language as inline links); reduced motion keeps the colour only.
- Privacy and Terms follow the artifact layout: centred hero, one narrow column, H2 section titles, no table of contents. New Webflow combo `c-help-section__title.t-h2`; spacing in help.css (`[data-creb-legal-main]`).
- Legal directory: SEC filings and Terms and privacy sit side by side (`l-grid is-2`, new combo `c-releases.is-stack`).
- Referral page follows the artifact with system parts: dark hero (`c-page-hero.is-dark`), step cards overlapping the hero (`l-section is-sm is-overlap`, accepted by qa_layout, `c-card.is-step`), qualification as a deep card with copy and timeline side by side (`c-timeline.is-flush`), rewards as ruled columns (`c-card.is-rule`).
- Every Calendly link now books /discovery-call (pages, header, footer, bottom bar, 18 help articles).

## 0.24.0 — 2026-12-21

- New pages on staging, all on the CO system: Referral program (/referral-program), Legal directory (/legal-filings), Privacy policy, Terms of service. Legal pages share one layout (help topic layout + sticky table of contents); production URLs, SEO and JSON-LD carried over.
- Inline text links site-wide: green text and a moving underline on hover (rich text, u-prose, c-link, footer legal links, c-inline-link).
- New component: c-timeline (referral qualification steps).
- u-prose gets real specificity for paragraph spacing; help-toc reads `data-creb-toc-loc` for analytics and long tables of contents scroll inside the rail.
- Webflow: nav bar links (c-header__link, c-drawer__link) set to medium weight.

## 0.23.1 — 2026-12-21

- Help hub topic cards: "View topic" now uses the shared 16px card CTA (`c-video-card__cta` + `c-video-card__arrow`, new combo `is-topic` for spacing), same as the Popular cards.
- Help topic FAQ answers: new Webflow combo `c-faq__answer.t-body.is-help` sets the answer width to 70% (full width at tablet and below). FAQs elsewhere stay at 55%.
- Hover on topic cards and Popular cards turns the title accent green and nudges the arrow; reduced motion respected.

## 0.23.0 — 2026-12-21

- Help Center. New modules: `ui/help-search` (instant suggestions from the hidden article index, ARIA combobox, keyboard, empty state to Contact), `ui/help-toc` (topic page table of contents from section headings, then `ui/section-nav` marks the active one), `ui/share` (Facebook / X / LinkedIn share links from the canonical URL without query or hash; copy link with a live status), `ui/href-override` (`data-creb-href` path override for CMS cards; `data-creb-href-base` + slug for referenced items).
- `styles/help.css`: search input and suggestions, card text clamp, topic card and "Read more" hovers, TOC links, share buttons, article rich text (serif h2, accent bullets, stone tables). Reduced motion respected.
- Tests: unit (search ranking, safe hrefs, share URL) and a Help page smoke test.
- Webflow (no build): `/help` hub, Help Topic and Help Article templates, Help Sections noindex, new Help Topics `sections` field; all text CTAs (`c-link`, `c-text-link`) medium weight; Contact card text `t-body`.
- Spec 3.21.0.

## 0.22.0 — 2026-12-21

- New module `ui/related`: on a CMS template, the related collection list (`data-creb="related"`, `data-creb-max`) drops the item whose link is the current page and hides anything past `max`. Webflow's API can't filter "not the current item", so the list fetches one extra.
- New module `ui/date-format`: `data-creb-date="month"` shows a CMS date as "Nov 2026" (the API can't set a date field's display format); the full date stays in `title`; unparseable text is left alone.
- `components.css`: release card hover (title to `text/accent`, arrow nudges `space/4`; no motion under reduced-motion).
- `scripts/qa_layout.py`: staging layout check run before any page is reported done (overflow, one H1, section edge spacing).
- Webflow (no build): Newsroom `/press` and the Press Releases CMS (collection `press`, 14 items, template `/press/{slug}`); section edge rule `is-edge-t` / `is-edge-b` on IRA and About; Header **Overlay** variant for photo heroes; IRA offer moved into the beige band with an inset image.
- Spec 3.18.0.

## 0.21.0 — 2026-12-21

- Follow-up Webflow fixes (no new build): Header component gets a **White** variant (beige top bar, white nav) for white heroes, used on How it works; `c-feature` keeps equal halves and only widens the copy column as far as its two-line title needs (`minmax(min-content,1fr)` + nowrap `c-feature__title`, normal wrapping ≤991); FAQ answers max 55% wide on desktop; homepage `c-checklist__item` inset is `icon/check + space/10` (28px) instead of the borrowed `footer/social-gap`, which the 0.18.0 footer retune had shrunk to 14px and pushed the ticks into the text.

- Rails: arrow bar (line + square prev/next) sits above the cards on every rail, like Customer stories. New combo `c-rail-bar is-top`; the gap under it is `reviews/rail-mt` + `space/4`, identical to Customer stories (41px at 1440). How it works arrows are real `<button>`s (the HTML import had turned them into links). Home "How CREB works" bar moved above its rail; How it works bars rebuilt with the line. Section CTAs move under the cards, centred (How it works "View bond overview"; head button and phone-only duplicate removed).
- Rail arrows: hover and focus turn the border ink, no fill (Webflow `c-rail-bar__btn:hover`, home.css).
- Token `tracking/text` loosened from `calc(0.32px - 0.025em)` to `calc(0.36px - 0.02em)` (16px text: −0.08px → +0.04px).
- Spec 3.17.0.

## 0.20.0 — 2026-12-21

- Token: `size/page-hero` = `min(60px, calc(4.308vw - 2.25px))` for `c-page-hero__title` on desktop. The headline was set at `size/display` (up to 68px) and its nowrap lines ran into the video between 992 and 1600px; it now scales with the copy column (60px at 1440, as the artifact).
- How it works: slug `/how-it-works` (not `/product-overview`), header and footer links updated, Light header variant.
- Guide popup: the submit button keeps its gap with a left margin instead of flex `column-gap`, so the empty status div Webflow injects into the form no longer doubles the right inset (the 0.19.1 `:empty` rule didn't match it and is removed).
- Spec 3.16.0.

## 0.19.1 — 2026-12-21

- Square icon buttons (FAQ toggle, document links): hover/focus turns the border ink; no fill change (Webflow `c-iconbtn:hover` and components.css).
- FAQ answers: max 40% wide on desktop (≥992), full width on tablet and phone (Webflow `c-faq__answer`).
- Guide popup: auto-opens on the homepage only (`CONFIG.guidePopup.autoOpenPaths`); bond overview keeps it for its download buttons; removed from How it works. Media image is now the guide-book artwork (`guide-popup-book.webp`). Submit button inset is even: the empty status div Webflow adds inside the form no longer creates a second gap.
- Spec 3.15.1.

## 0.19.0 — 2026-12-21

How it works page (`/product-overview`, dev site) from the How It Works artifact, on the master design system.

- Webflow: page built from Home's shell. New components `c-page-hero`, `c-signup`, `c-video`, `l-rail`, `c-earn`, `c-feature` (CO Theme Dark mode), `c-ways`/`c-way`, `c-support`, `c-chat`; utilities `u-text-center`, `u-show-mobile`. Reuses `c-press`, `c-step`, `c-rail-bar`, `c-section-head`, buttons, `c-text-link`, `c-legal`, FAQ.
- Tokens: `hero/split-pt`, `form/max`, `rail/card`, `video/play-w`, `feature/py`, `feature/px`, `chat/w`; `footer/band-h` added to tokens.json (it existed in Webflow since 0.18.0).
- JS: `forms/signup-form` (email check, blocks Webflow's submit, hands off to the app sign-up through a link click so attribution decorates it; `CONFIG.signup`). In both bundles. Tests for the handoff and URL builder.
- CSS: `styles/hiw.css` (divider rules, focus rings, play button, rail snapping, hovers, reduced motion).
- Header and footer "How it works" links now go to `/product-overview`.
- Spec 3.15.0.

## 0.18.1 — 2026-12-21

- Token: `tracking/text` (Season Sans letter-spacing, every page) tightened from `max(0px, calc(0.48px - 0.02em))` to `calc(0.32px - 0.025em)`.
- Webflow: header utility links and language button medium; bond page team role lines medium (`u-weight-medium`).
- Spec 3.14.1.

## 0.18.0 — 2026-12-21

Footer rebuilt to match the Terms of Service v3 artifact, plus refinements from review.

- Webflow footer: stripe band on top, CO mark, five fixed-width columns (adds "How it works"), social order Instagram, Facebook, X, LinkedIn, badge images, investor-count note, disclosures block with caps title, bottom block (viewing line, `|` links, trademark lines, copyright). Unused `c-footer__app-icon/-text/-small` and `c-footer__copyright` removed.
- Tokens: `footer/pt`, `footer/mid-mt`, `footer/mid-pb`, `footer/mid-gap`, `footer/social-gap`, `footer/logo-w` retuned; new `footer/logo-col`, `footer/col-w`, `footer/app-w`, `footer/band-h`, `button/h-xs`.
- Eyebrows (`t-eyebrow`) and FAQ questions now medium. Home steps section has an eyebrow ("Getting started").
- Icon buttons: `c-iconbtn` now matches `c-faq__icon` (size, border, radius); both turn ink with a white icon on hover/focus, like the rail buttons.
- Bond overview: subnav "Download bond guide" button black, 34px tall, 13px; FAQ section keeps its bottom padding above the footer; document icon column widened to the button size.
- JS: guide popup auto-opens on every page load (`CONFIG.guidePopup.everyLoad`), once per page view; `skipAfterRequest` (off) can stop it for people who already asked for the guide. Storage keys unchanged.
- Spec 3.14.0.

## 0.17.0 — 2026-12-21

Bond overview page (`/bonds-overview`, dev site) from the Bond Overview v19 artifact, on the master design system.

- Webflow: page built from Home's shell; new type role `t-data`, utilities `u-weight-medium`, `u-data-1…4`, and bond components (`c-subnav`, `c-doc`, `c-panel`, `c-rule-head`, `c-spec`, `c-bars`, `c-alloc is-lg`, `c-donut`, `c-logo-wall`, `c-loan`, `c-stack`, `c-numbered`, `c-kpi`, `c-leader`, `c-monogram`, `c-doclist`, `c-iconbtn`, `c-risk`, `c-endnotes`, `c-ref`, `c-textlink`, `c-callout`), all bound to existing tokens. Reuses `c-hero` (+ `is-page`), `c-facts` (+ `is-subtle`), `c-card is-subtle`, buttons, grids, FAQ. No new tokens.
- JS: `ui/meter` (passes `data-creb-meter` to CSS as `--creb-meter`), `ui/section-nav` (sticky in-page nav scroll-spy). Both in the site and page bundles.
- CSS: `styles/bond.css` for what Webflow classes cannot express (meter-driven widths, donut strokes, gridlines, hatching, endnote counters, anchor offsets).
- Spec 3.13.0.

## 0.16.0 — 2026-12-20

Class architecture cleanup (Testimonials and Home, dev site): one shared system instead of a class per element.

- Webflow: new shared classes `t-h6`, `t-overline`, `u-mt-xs/sm/md/lg`, `u-max-text/narrow/lead`, `l-section` sizes (`is-md`, `is-lg`, `is-flush-b`, `is-joined`), `l-grid is-3 is-start`, `c-button-group`, `c-stars`, `c-person`, `c-avatar`. Testimonials and Home text moved to `t-*` + `u-color-*`; 54 page-only classes deleted; structural component classes no longer repeat typography.
- Webflow: four properties bound to the wrong kind of token now use spacing tokens (`c-product__cta`, `c-legal`, `c-section-head__title.is-spaced`, `c-hero__ctas`). The product CTA gap had silently changed with the header gutter in 0.15.0; it is back on the space scale (72px).
- CSS: read-more clamp now targets the `data-creb-clamp` hook (`[data-creb-clamp].is-clamped > *`) instead of a styling class; the how-card line-break rule targets the heading element; review titles rely on the base heading `text-wrap: balance`.
- Spec 3.12.0: "How classes are chosen" rule in §3 so new pages reuse the system first.

## 0.15.2 — 2026-12-20

- Tokens 3.11.2: nav logo back to 32px / 40px (≥1280), reverting 0.15.1. Footer logo smaller instead: `footer/logo-w` 288 → 220px (full width on phones unchanged). Same changes on the Webflow variables.

## 0.15.1 — 2026-12-20

- Tokens 3.11.1: desktop nav logo smaller, `nav/logo-h` 32px (992–1279) and 40px (≥1280) → 30px on both. Tablet and phone sizes unchanged. Same change on the Webflow variable.

## 0.15.0 — 2026-12-20

Nav and footer side margins from the Homepage v3.2 artifact.

- Tokens 3.11.0: new `chrome/max` 1600px, `chrome/gutter` 32px, `chrome/gutter-sm` 20px. CO Nav `pad-x` is now 32px inside a 1600px frame on desktop and wide screens (192px each side at 1920), 32px on tablet, 20px on phones (was 32 / 76 / 60 / 40 / 20).
- Webflow (dev site): Footer container uses the new `l-container is-chrome` (1600 max, 32/20 gutters) instead of the 1440 page container, so the logo, columns and legal line up with the header.

## 0.14.3 — 2026-12-20

- Fix: on the published site the guide popup showed the error line and the "Your guide is on its way" state from the start. Webflow removes the `hidden` attribute when it publishes, so `ui/guide-popup.js` now sets the start state itself (form shown, error and done hidden). Test covers markup without `hidden`.

## 0.14.2 — 2026-12-20

- Tokens 3.10.1: `footer/pt` 56–96px → 48–72px (390 → 1440). Webflow: `c-footer` bottom padding 56 → 40px (`space/40`; 120px ≤767 kept so the mobile bottom bar never covers the legal text). Header Light variant: top bar on white (`surface/page`) instead of stone.

## 0.14.1 — 2026-12-20

- Fix: the guide popup sends leads to Klaviyo only on the live domain (`guidePopup.liveHosts` in config.js). On the webflow.io dev site and in tests the form runs end to end (done state, PDF, `bond_guide_download` with `dry_run: true`) without sending, so the dev site never feeds production data.

## 0.14.0 — 2026-12-20

One system, Medium weight, light header, bond guide popup.

- Tokens 3.9.0 → 3.10.0. Removed the 55 page-only `stories/*` sizes and `container/stories-inner` (added in 0.13.0, used only by the Testimonials page, which moves to shared tokens in this release; that is why this is a minor and not a major). Added 11 reusable tokens (`section/y-md`, `hero/page-pt`, `hero/page-pb`, `collage/unit`, `container/wide`, `icon/laurel`, `card/video-h`, `card/pad`, `card/pad-lg`, `avatar/md`, `size/quote-lg`), `weight/medium` 500, and `modal/max`, `modal/media`, `modal/media-sm`.
- Season Sans Medium: buttons, header and drawer CTAs, mega-panel titles, inline action links and `b`/`strong` use 500 (`base.css`). The font file is in Webflow only, never in this repo.
- Header: hover colours in `components.css` read theme roles instead of fixed white, so the new Light variant works.
- New `ui/guide-popup.js` + `styles/guide-popup.css`: bond guide dialog. Opens once per session at 50% read (≥768px) or from `[data-creb-guide-open]`; Klaviyo Bond Guide list with stored UTMs/click IDs, PDF download, `guide_popup_view` and `bond_guide_download` dataLayer events; focus trap, Esc/overlay/close, scroll lock, reduced motion. New keys `creb_guide_seen` (sessionStorage) and `creb_guide_done` (localStorage); existing keys untouched. Config in `config.js` (`guidePopup`). Registered in both bundles.
- Tests: guide popup open/Esc/validation/submit/close; drawer test scoped to the drawer.
- Webflow (dev site, not published): testimonials classes bound to the shared variables, `is-stories` removed, the 55 old variables deleted; Season Sans Medium uploaded (family Compound Season Sans, 500); Header component variants Dark (default) and Light, Light used on Testimonials; guide popup added to Home.

## 0.13.1 — 2026-12-20

- Fix: the "Load more" and "Read more" buttons stayed visible when there was nothing more to show, because the button class's `display` beat the browser's `hidden` rule. `testimonials.css` now hides `[data-creb-more][hidden]` and `[data-creb-toggle][hidden]`.
- Webflow (dev site, not published): the 68 v0.13.0 tokens added as Webflow variables (CO Primitives, CO Theme with Dark values, CO Spacing, CO Typography, CO Shape), so the new classes bind in the Designer and the Dark cards get the right dates, notes and stars. Ratings laurels are site assets instead of inline SVG.

## 0.13.0 — 2026-12-20

Testimonials (customer stories) page, built on the CO system from the approved artifact.

- Tokens 3.8.0: 68 new tokens: three primitives, seven theme roles (rating ink, empty star, rating separator, note and date text, bright action and its hover), `radius/card`, effects `duration/zoom` and `mask/vignette`, and 55 sizes taken from the artifact's own fluid clamps (`stories/*`, `container/stories-inner`).
- New `src/styles/testimonials.css`: hover zoom and arrow nudge on story cards, 2-line and 5-line clamps, the CTA vignette mask, ratings-rail snapping, text balancing, the load-more hidden state.
- New modules `ui/load-more.js` (shows a list three at a time, moves focus to the first new item), `ui/read-more.js` (clamps long reviews and adds "Read more" only when the text overflows) and `ui/star-rating.js` (fills the stars to the rating). Registered in both bundles.
- Tests: load more, read more, star fill.
- Webflow (dev site, not published): `testimonials` page built from these classes and the Header, Footer and Bottom bar components.

## 0.12.1 — 2026-12-20

Tighter gap between section heads and their content, on every section.

- Tokens 3.7.1: `section-head/mb` 46–78px → 32–48px (390 → 1440) and `faq/head-mb` 32–64px → 16–32px, so the FAQ head sits 48px above the list on desktop like the other sections. Same change made to the Webflow variables.
- Webflow (dev site, not published): Home page built from homepage classes, the Header, Footer and Bottom bar components, and the CO system classes (`c-button`, `c-section-head`, `c-faq`). Webflow defaults reset where they leaked through: blockquote border/padding on review quotes, link underline on `c-faq__trigger` and `c-trust`, bold on two headings. Trustpilot badge links to CREB's Trustpilot profile; hero subheading breaks after "portfolio" on desktop.

## 0.12.0 — 2026-12-20

Homepage, built on the CO system from the approved artifact.

- Tokens 3.7.0: 211 new tokens (palette and theme roles the homepage needs, fixed icon and spacing sizes, effects, and 116 fluid component tokens sampled from the artifact at 360–1920). `t-h2` line height and the section-head title gap become fluid.
- New `src/styles/home.css`: the homepage parts Webflow classes cannot express (shadows, transitions, CO mark stripes, card rings and photo shade, button and review arrows, checklist ticks, range-input track and thumb, stacked-card offsets, notification reveal, rail scroll snapping, step copy variants, FAQ chevron).
- New module `ui/rail.js`: `initRails` (prev/next by one card, disabled at the ends, aria-controls, arrow keys) and `initNotices` (notification cards slide in at 40% of their card). Registered in both bundles.
- `hero-calculator`: also sets `--creb-pv` (0–1) so the track fill ends under the thumb. `fine-fit`: `data-creb-balance="off"` keeps natural line breaks.
- Tests: rails, notices, fine-fit option, `--creb-pv`, homepage tokens.

## 0.11.0 — 2026-12-20

Header matches the live site's nav at every breakpoint, on the CO design system. Breaking for token consumers (superseded nav tokens removed).

- Webflow `CO / Layout / Header` rebuilt from the live compoundrealestatebonds.com nav: black top bar with Investor Relations, Newsroom and an English / Español language menu; logo; Bond Overview and Company mega panels (two link columns with badges and descriptions, featured column with two image cards), Dashboard, Insights, Customers, Help Center; Log in and Open account; burger. Mobile drawer with Bond Overview and Company sub-screens, Investor relations contact block and both buttons. Same links and copy as live. The old artifact-based Header and Nav drawer components were removed.
- New token collection CO Nav (tokens 3.6.0): the live site's stepped values for 992–1279, ≥1280, ≤991, ≤767 and ≤479, plus nav constants. `build-tokens` emits the ≥1280 step on `.c-header` (the dev site has no 1280 breakpoint), and the others as fallbacks. Removed `size/nav`, `header/bar`, `logo/w`, `nav/link-x`, `nav/cta-x`, `drawer/w`, `drawer/link-y`. New effects `duration/nav-line`, `duration/nav-screen`, `shadow/nav-panel`, `shadow/nav-menu`.
- New module `modules/nav/nav-menu.js`. Panels open on hover with pointer devices and on click or keyboard. One panel is open at a time, and Esc, an outside click or focus leaving closes it. The caret points at its trigger, and a panel that would overflow is kept 16px inside the viewport (`CONFIG.nav.panelEdge`), as on live. The language menu works the same way.
- `nav-drawer.js`: sub-screens (`data-creb-nav-sub`, `data-creb-nav-back`), which reset when the drawer closes. `html.is-nav-locked` lifts the header above the page while the drawer is open. Hidden screens are skipped by the focus trap.
- `components.css`: live-site hover and open states (link underline, chevron flip, panel fade, caret, hover bridge, title underline, arrow nudge, outline-to-solid Log in, language menu, drawer slide, sub-screen slide), all on tokens, all honouring reduced motion.
- Tests: drawer sub-screens and lock class, panel open/close/one-at-a-time/Esc/outside, language menu, CO Nav generation, removed tokens absent.

## 0.10.0 — 2026-12-20

Header, nav drawer, footer and mobile bottom bar.

- New Webflow components in `CO / Layout`: Header (utility bar, logo, primary nav, Log in, Open account, burger), Nav drawer, Footer (five columns, social, app badges, legal), Bottom bar. Measured from the homepage artifact at 360–1920 with the new `scripts/fidelity/sample_boxes.py`; sizes are fluid tokens anchored on the artifact.
- New module `modules/nav/nav-drawer.js` (open/close, focus trap, Esc, overlay and link close, scroll lock, focus return), in both bundles. `ui/bottom-bar` now also hides while the footer is on screen, as in the artifact.
- `components.css`: header link underline, drawer open state and motion, footer link hover, bottom bar shadow, safe-area padding and equal-width buttons; all respect reduced motion.
- Tokens (3.5.0): `size/nav, ui-md, ui-sm, menu, micro`, `header/bar`, `logo/w`, `nav/link-x`, `nav/cta-x`, `footer/pt, head-gap, mid-mt, mid-pb, mid-gap, social-gap, legal-gap, pb-bar, logo-w`, `drawer/w, link-y`, `radius/badge`, primitives `white-alpha/72, white-alpha/85, ink-alpha/25`, theme `text/utility`, `border/emphasis`, effects `duration/drawer`, `shadow/drawer`, `shadow/bottom-bar`.
- Rule recorded in FIDELITY.md: every page uses the one CO system; page artifacts are matched for layout and content, sizes come from the shared tokens.

## 0.9.0 — 2026-12-20

Fluid-first sizing. Breaking for token consumers (stepped size tokens removed).

- Every type and spacing size is now one fluid expression: exact on the approved artifact at 390px and 1440px, linear in between, and following the artifact's own rule below 390 and above 1440. Checked in a real browser against the artifact at 360–1920 (31 roles, worst 0.08px) and read back from the Webflow canvas.
- Refit: `size/display, h2, h3, h4, h5, numeral, numeral-lg, lead, subhead, body, intro, eyebrow, button, ui-lg, label, caption, fine`, `gutter`, `section/y` (was far too large: 108 → 64.8 at 1440), `section-head/mb`, `button/h`.
- New: `button/px`, `button/gap`, `faq/py`, `faq/gap`, `faq/icon`, `faq/answer-pr`.
- Removed: `size/display-mobile, h2-mobile, body-mobile, eyebrow-md, eyebrow-sm, intro-sm, subhead-sm`, `button/h-compact`. In Webflow, the per-breakpoint size overrides on t-display, t-h2, t-eyebrow, t-body, t-intro, t-subhead, c-button, c-button__arrow and c-faq__* were removed; breakpoints now change layout only.
- New scripts: `scripts/fidelity/sample_roles.py`, `scripts/fidelity/fit_fluid.py`; data in `docs/fidelity/roles-homepage.json`, `docs/fidelity/fluid-fit.json`. FIDELITY.md contract rewritten.

## 0.8.0 — 2026-12-20

- **Fidelity pass against the homepage artifact** (`docs/FIDELITY.md`, measurements in `docs/fidelity/`, harness in `scripts/fidelity/`). Tokens refit so Webflow output equals the artifact at 1920/1440/1280/1024/768/390/360: gutter, display and H2 (incl. mobile rules), body 16/14, eyebrow 15/14.5/14 at leading 1.3, button 16px/leading 1/padding 20 (46px ≤991, 15px and 16px padding on mobile), nav button 44px.
- New tokens: `stone/220`, `stone/240`, `border/rule`, `border/control`, `space/18`, `space/36`, `button/h-compact`, `section-head/gap`, `section-head/mb`, `container/lead(-md)`, `radius/tile`, `size/button`, `size/intro(-sm)`, `size/subhead(-sm)`, `size/eyebrow-md/-sm`, `size/body-mobile`, `size/display-mobile`, `size/h2-mobile`, `leading/intro`, `leading/subhead`, `leading/button`.
- Webflow: new type styles `t-intro` and `t-subhead`; section head (title + 440px lead), FAQ (Season Sans question, ink top rule, warm dividers, boxed icon) and button rebuilt to the measured values.

## 0.7.0 — 2026-12-20

- **Breaking (tokens):** the design system is named **CO** (Compound). Collections renamed `DS …` → `CO …` in Webflow (renamed in place, so every binding and ID is kept) and in `tokens/tokens.json`; CSS names change from `--_ds-<collection>---…` to `--_co-<collection>---…`. All repo CSS and tests migrated. Component folders `CO / Actions`, `CO / Layout`, `CO / Data`, `CO / Content`.
- Class prefixes `c- l- t- u-` unchanged: the legacy site already uses `co-` classes, so a `co-` class prefix would collide (spec §3 Naming).

## 0.6.0 — 2026-12-20

- New `src/styles/components.css`: the effects Webflow classes cannot express (button arrow nudge on parent hover, interactive card lift, reduced-motion overrides). Imported in `main.css`.
- Webflow CREB II: component classes built on DS variables (`c-button`, `c-link`, `c-section-head`, `c-card`, `c-stats`/`c-stat`, `c-faq`, `c-cta-band` with combos and hover/focus/breakpoint states); `c-card is-deep` and `c-cta-band` switch DS Theme to Dark.
- Webflow components with props: Button (variants Primary/Secondary/Outline), Section head, Stat, FAQ item. Specimens on the Design System page.
- `body` tag style bound to DS tokens; `t-` classes reset default margins; two-column grid classes set `grid-template-rows: auto`.
- Spec §3–§4 and `docs/WEBFLOW.md` §4 updated: on-dark variants removed (theme mode handles dark surfaces).

## 0.5.0 — 2026-12-20

- **Breaking (tokens):** design system reorganised into scoped collections, matching Webflow 1:1: `DS Primitives`, `DS Theme` (Light/Dark), `DS Typography`, `DS Spacing`, `DS Shape` (Desktop/Mobile), `DS Effects` (code only). CSS names change from `--ds--<token>` to `--_ds-<collection>---<token>` (e.g. `--ds--text--primary` → `--_ds-theme---text--primary`). All repo CSS migrated.
- **Breaking (classes):** `u-theme-inverse` → `u-theme-dark`; `data-ds-theme="inverse"` → `"dark"`.
- `radius/xl-mobile` removed; `radius/xl` is 20px through the Shape Mobile mode (≤767px), in Webflow and in `tokens.css`.
- `scripts/build-tokens.mjs` rewritten for collections and modes; unit tests cover the Dark and Mobile output.
- Webflow CREB II: variables rebuilt in the new collections, every class rebound, old flat variables deleted.

## 0.4.0 — 2026-12-20

- **Breaking (tokens):** removed `weight/medium` and `weight/semibold`. Season Sans is used at 400 only (decision 2026-12-20); `t-ui`, `t-label` and `t-eyebrow` are 400. Removed from Webflow CREB II as well.
- `phone-input.css` uses `--ds--weight--regular` instead of a raw 500.
- Webflow: internal Design System specimen page on CREB II (`/design-system`, not published).

## 0.3.1 — 2026-12-20

- Webflow: design system built on the CREB II dev project. All `ds/` variables in the default collection (Base + Inverse modes) so CSS names match `tokens.css` exactly; documented in `docs/WEBFLOW.md` and spec §2.
- Base classes created: 16 `t-`, `l-section/container/stack/grid/split` (+ combos, responsive), `u-color-*`, `u-surface-*`, `u-theme-inverse` (Inverse mode), `u-visually-hidden`, `u-hide-mobile`, `u-mobile-only`.
- `webflow/*.html` reference files written (they were empty in 0.3.0); new `webflow/dev-site-code.html`.
- `docs/TRACKING.md`: GTM-KCBJ92CH v23 inventory and redesign constraints.

## 0.3.0 — 2026-12-18

- Display serif set to Sanomat Web (licensed). Compound Arizona removed from the token stack.
- Spec: serif numerals are proportional (Sanomat has no tnum/lnum); changing figures use fixed-width boxes.

## 0.2.0 — 2026-12-18

- Design system made fully independent of the legacy Webflow system: variables renamed to the `ds/` namespace (CSS `--ds--…`), collections `DS 1 · Primitives` … `DS 5 · Effects`, classes `c- l- t- u-`.
- FAQ and marquee hooks moved from classes to data attributes (`data-faq-*`, `data-marquee-track`).
- New Phase A page bundle `dist/creb-page.min.js`: design-system modules only, for redesigned pages while creb-site-code still runs site-wide (no double attribution or cookie banner; tested).
- `docs/MIGRATION.md`: production audit, Group A/B classification from Search Console evidence, architecture recommendation, SEO/tracking preservation, cutover order, rollback. Inventories in `docs/inventory/`.

## 0.1.0 — 2026-12-18

Initial scaffold for the CREB redesign.

- Design system spec v2.0 draft (`docs/DESIGN-SYSTEM.md`), measured from the approved artifacts.
- Token source (`tokens/tokens.json`) and generator (`scripts/build-tokens.mjs`) producing zero-specificity fallbacks with Webflow's CSS variable names.
- Base tag styles (body, headings, rich text, focus, skip link, reduced motion) and Season Sans tracking formula.
- New modules: reveal, faq (ARIA), marquee, fine-fit, bottom-bar, blog-filter, hero-calculator.
- Carried over unchanged from creb-site-code: attribution, phone input, Klaviyo forms, bond guide form, cookie banner, copyright year.
- Unit tests (calculator maths, token generation) and jsdom smoke test for every module.
- Action green set to `#37845e` (AA 4.54:1 with white text; artifacts used `#38855f`, 4.48:1).
