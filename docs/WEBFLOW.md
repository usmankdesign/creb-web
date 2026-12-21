# Webflow implementation guide

How the design system in `DESIGN-SYSTEM.md` is built in Webflow. Environment and cutover: `MIGRATION.md`.

**Stacking classes in Webflow.** Every class after the first on an element is a combo of the whole chain, so a new combination (`t-body u-color-secondary u-mt-sm`) must exist as an (empty) combo before it can be applied through the API; the global rules of each class still do the styling. Put a component's margins on its `c-x t-y` combo, never only on `c-x`, so `t-*` margin resets can't win by source order.

## 1. Variables

**Built on CREB II (site `6b2790e4b0b917cbaa455535`, crebonds.webflow.io) on 2026-12-20.**

The design system is **six scoped collections**, mirroring `tokens/tokens.json` one to one (collection names, token names and modes are identical in both):

| Collection | Webflow ID | Count | Modes |
|---|---|---|---|
| CO Primitives | `collection-55a92bbe-e925-1aef-698d-919c1166b891` | 42 colours | — |
| CO Theme | `collection-a66de3ed-6d54-3254-c38f-78c74d2de5b9` | 23 colours, each an alias of a primitive | Light (base), **Dark** `mode-dc2ba425-f7e8-4d5b-dfc9-c8d69f6ec615` (19 values) |
| CO Typography | `collection-9c132ea6-df73-0dcf-c6b3-972b845958e3` | 41 (families, weight, leading, sizes, tracking) | — |
| CO Spacing | `collection-a31a1724-4bd9-b945-3888-9aa6eced6b0c` | 41 (space scale, section, container, gutter, stack, header, button) | — |
| CO Shape | `collection-52ff0885-8fe8-cd85-a107-ff376baa2854` | 6 radii | Desktop (base), **Mobile** `mode-08026ffc-495d-3419-d7f7-7fc967692bc8`, bound to the small breakpoint so it applies on the body automatically (`radius/xl` 28px → 20px) |
| CO Effects | repo only | shadows, easings, durations | Webflow has no variable type for them |

CSS names: Webflow writes `--_<collection slug>---<token, / as -->`, e.g. `--_co-theme---text--primary`, `--_co-shape---radius--xl`. `scripts/build-tokens.mjs` emits the same names in `tokens.css` inside `:where()` (zero specificity), so Webflow's values win where they exist and the repo values are the fallback.

Dark sections: add the class `u-theme-dark` (sets the CO Theme Dark mode). Mobile radii need nothing: the Shape Mobile mode follows the breakpoint.

Build order used: primitives → theme aliases → Dark values → typography → spacing → shape + Mobile mode → rebind every class → delete the old flat variables. Legacy variables and classes are never edited.

**Leftover to remove by hand**: the default "Base collection" is now empty but still has the old **Inverse** mode (`mode-0ef8f0fe-…`), which the API cannot delete. Variables panel › Base collection › modes › delete Inverse. (In Webflow the first mode of each collection shows as "Base mode"; that is Light in CO Theme and Desktop in CO Shape.)

**Webflow quirks found**: `row-gap`/`column-gap` cannot bind a variable; use `grid-row-gap`/`grid-column-gap` (Webflow emits them as `row-gap`/`column-gap`). Size variables reject `ms`. The API cannot rename or delete collections, and caps variable deletes at about 50 per burst (HTTP 429).

## 2. Global styles

- Body tag style: family/text, size/body, leading/body, text/primary, surface/page (API can set Body; headings and rich text come from repo `base.css`).
- Fonts (done 2026-12-20): `Sanomat Web` 400 and `Compound Season Sans` 400, both woff2, `font-display: swap`. ⚑ Season Sans Medium 500 / SemiBold 600 still to upload; the family name must stay exactly `Compound Season Sans`.
- Site custom code: `webflow/dev-site-code.html` (noindex, creb.min.css, creb-page.min.js @v0.3.0).

## 3. Classes

Namespaces `c- l- t- u-`, variables from the DS collections; modifiers as combo `is-*` (see spec §3). Build order: layout → type → colour utilities → components. Every property binds a variable; no raw values except where the spec says (shadows, easings).

## 4. Components

Built so far (Design System page, 20 Dec 2026). Classes carry the look; Webflow components carry editable content.

| Component (folder) | Root class | Props | Variants |
|---|---|---|---|
| Button (`CO / Actions`) | `c-button` | Label, Link, Show arrow | Primary (base), Secondary, Outline |
| Section head (`CO / Layout`) | `c-section-head` | Eyebrow, Title, Lead, Show eyebrow, Show lead | — (use combo `is-single` on the root for one column) |
| Stat (`CO / Data`) | `c-stat` | Value, Label | — (place in a `c-stats` / `c-stats is-3` block) |
| FAQ item (`CO / Content`) | `c-faq__item` | Question, Answer (rich text) | — (place in a `c-faq` block with `data-creb="faq"`) |
| Header (`CO / Layout`) | `c-header` (`data-creb="header"`; contains the mega panels and the drawer `c-drawer`, `id="co-drawer"`) | — (site-wide; edit links once in the component) | — |
| Footer (`CO / Layout`) | `c-footer` (`data-creb="footer"`) | — | — |
| Bottom bar (`CO / Layout`) | `c-bottom-bar` (`data-creb="bottom-bar"`, starts `is-hidden`) | — | — |

Page skeleton: Header → `main` (hero section carries `data-creb-hero`) → Footer → Bottom bar. The header sits in normal flow, as on the live site, so heroes start below it; reduce a hero's `hero/top` padding if the page was laid out for the old absolute header. JS hooks inside the header: `data-creb="nav-menu" / "nav-item" / "nav-panel"`, `data-creb-nav-trigger`, `data-creb="lang"`, `data-creb-lang-trigger`, `data-creb="nav-drawer" / "nav-root" / "nav-screen"`, `data-creb-nav-open / -sub / -back / -close`. The ≥1280 step is in repo CSS, so check 1280+ on a staging page (with the code loaded), not on the Designer canvas. Logo: asset `compound-reb-wordmark-white.svg` (taken from the approved artifact).

Class-only (no component yet, composed per page): `c-link` (+`is-quiet`), `c-card` (+`is-subtle`, `is-deep`, `is-interactive`), `c-stats`, `c-faq`, `c-cta-band`.

Homepage classes (v0.12.0, Home page of the dev site): `c-hero*`, `c-trust*`, `c-calc*`, `c-facts*`, `c-product*`, `c-checklist*`, `c-snapshot*`, `c-text-link`, `c-legal`, `c-press*`, `c-benefits*`, `c-benefit*`, `c-notice*`, `c-how*`, `c-how-card*`, `c-mock*`, `c-alloc*`, `c-alloc-legend*`, `c-chart*`, `c-range-tabs*`, `c-rail-bar*`, `c-steps*`, `c-step*`, `c-reviews*`, `c-review*`, `c-faq-section*`, `c-contact*`; combos `t-h2.is-tight / is-full`, `c-section-head.is-top`, `c-section-head__title.is-spaced`, `c-section-head__lead.is-offset`. CO Theme modes are set on the class (Dark: `c-hero`, `c-benefits`, `c-benefit`, `c-how-card`, `c-review.is-more`, `c-contact__card`; Light: `c-calc`, `c-benefit.is-stone / is-light`, `c-notice`, `c-mock`, `c-mock-stack`, `c-contact__card.is-stone`). Shadows, transitions, pseudo-elements, masks, scroll snapping and range-input internals are in `src/styles/home.css`. Hooks: `data-creb="hero-calc" / "rail" / "notice" / "benefit" / "faq" / "marquee" / "fine-fit"`, `data-creb-rail-for`, `data-creb-rail-prev / -next`, `data-creb-reveal`, `data-creb-hero`; CTAs keep `data-cta`, `data-loc`, `data-dest`. The page uses the Header component's **Light** variant (v0.14.0).

Guide popup classes (v0.14.0, Home page, after the Footer): `c-guide` (display none: show it from the Navigator to edit), `c-guide__card`, `__close`, `__close-icon`, `__body`, `__form-wrap`, `__form-block` (the Webflow form wrapper; margins reset), `__form` (on the form element), `__input`, `__ok`, `__ok-icon`, `__media`, `__img`, `__link`; combos on system classes `t-eyebrow.u-color-accent.c-guide__eyebrow`, `t-h3.c-guide__title`, `t-lead.u-color-secondary.c-guide__text`, `c-button.is-bright.c-guide__submit`, `t-caption.c-guide__error`, `t-caption.u-color-tertiary.c-guide__note(.is-tight)`, `c-button.is-secondary.c-guide__docs`. Hooks: `data-creb="guide-popup"`, `data-creb-guide-card`, `-close`, `-form-wrap`, `-form`, `-error`, `-done`; `data-creb-placeholder` on the email input (Webflow's API has no placeholder field; edit the copy there or set the placeholder in the Designer, which wins); `data-pdf-url` on `c-guide` overrides the PDF in config.js. Put `data-creb-guide-open` on any link or button (any page, any size) to open it. Webflow strips the `hidden` attribute on publish, so modules set hidden states themselves; never rely on `hidden` in Webflow markup. Opening, closing, the done state and the scroll lock are code (`src/styles/guide-popup.css`).

Testimonials page (v0.16.0): built from the shared system. Sections `l-section` + size (`is-lg is-joined u-surface-subtle` for the ratings band, `is-md is-flush-b` / `is-lg is-flush-b` for the stacked white sections, `is-md` for the join band); text `t-*` + `u-color-*` (+ `u-mt-*`, `u-max-*`); heads `c-section-head is-single`; grids `l-grid is-3` (`is-start` for reviews); buttons `c-button-group is-center`; stars `c-stars` (`__track`, `__fill`, `__icon is-lg`); people `c-person` + `c-avatar`. Page components that remain: `c-stories-hero*` (collage), `c-ratings__*` (list, item, laurels, brand), `c-video-card*`, `c-pull-quote` + `__text`, `c-review-card` + `__body` / `__toggle`, `c-join__card` / `__bg` / `__title`. CO Theme modes: Light `c-stories-hero`, Dark `c-pull-quote`, `c-join__card`. Hover zoom, line clamps, the vignette mask and rail snapping are in `src/styles/testimonials.css`. Hooks unchanged: `data-creb="load-more"` (+ `data-creb-step`, `data-creb-item`, `data-creb-more`), `data-creb="read-more"` (+ `data-creb-clamp`, `data-creb-toggle`), `data-creb="rating"` (+ `data-creb-rating`, `data-creb-rating-fill`); CTAs keep `data-cta`, `data-loc`, `data-dest`. Header uses the **Light** variant.

Guide popup classes (v0.14.0, Home page, after the Footer): `c-guide` (display none: show it from the Navigator to edit), `c-guide__card`, `__close`, `__close-icon`, `__body`, `__form-wrap`, `__form-block` (the Webflow form wrapper; margins reset), `__form` (on the form element), `__input`, `__ok`, `__ok-icon`, `__media`, `__img`, `__link`; combos on system classes `t-eyebrow.u-color-accent.c-guide__eyebrow`, `t-h3.c-guide__title`, `t-lead.u-color-secondary.c-guide__text`, `c-button.is-bright.c-guide__submit`, `t-caption.c-guide__error`, `t-caption.u-color-tertiary.c-guide__note(.is-tight)`, `c-button.is-secondary.c-guide__docs`. Hooks: `data-creb="guide-popup"`, `data-creb-guide-card`, `-close`, `-form-wrap`, `-form`, `-error`, `-done`; `data-creb-placeholder` on the email input (Webflow's API has no placeholder field; edit the copy there or set the placeholder in the Designer, which wins); `data-pdf-url` on `c-guide` overrides the PDF in config.js. Put `data-creb-guide-open` on any link or button (any page, any size) to open it. Webflow strips the `hidden` attribute on publish, so modules set hidden states themselves; never rely on `hidden` in Webflow markup. Opening, closing, the done state and the scroll lock are code (`src/styles/guide-popup.css`).

Still to build: Hero [Media, KPI] for other pages, Video story card, Blog card, Press row, Person card, Office card, Fine print, Bond guide popup, Form field, and the header's language menu (Español is a plain link for now).

Global tag style: `body` is bound to CO Typography/Theme (family/text, size/body, leading/body, text/primary on surface/page). Webflow's default h1–h6/p margins are reset by every `t-` class.

Behaviour is attached with `data-creb` / `data-*` custom attributes (Element settings › Custom attributes), never by class.

**Quirks found while building components**: the WHTML builder keeps `var(--_co-…)` in CSS as raw text instead of binding it, so every property is bound afterwards with `variable_as_value` (script: generate update_style actions from the component CSS); it maps `column-gap`/`row-gap` to `grid-column-gap`/`grid-row-gap`; inline SVG becomes editable DOM elements. Also: a grid class with a literal two-column template gets an implicit second row (`auto auto`) in Webflow; every two-column grid class therefore sets `grid-template-rows: auto`. Webflow element types: a `<button>` written in HTML becomes a Link; a `<span>` cannot take a text binding, so bindable text uses a TextBlock/Paragraph/Heading.

## 5. Pages

Phase A only: the Group A pages and CMS templates listed in `MIGRATION.md` §3. Group B is out of scope until explicitly authorized.

Each page: build from components → compare side by side with its artifact at 1440 and 390 → fix through tokens/components (never page overrides) → QA checklist (§6).

### Footer (v0.18.0)

Rebuilt from the Terms of Service v3 artifact inside the `CO / Layout / Footer` component, so every page gets it. Order: `c-footer__band` (stripe image `footer-band.webp`) → `l-container is-chrome` > `__top` (CO mark `footer-co-mark.svg` + `__cols`) → `__mid` (social SVGs, App Store / Google Play badge images `app-store-badge.png`, `google-play-badge.png`) → `__note` (investor count: confirm and date before production) → `__legal` (`__legal-title` + `__legal-p`; the last one is the address) → `__bottom` (`__fine`, `__fine.is-tight`, `__legal-links`). The year in the copyright line is a `copyright-year` span filled by code. Footer links keep `data-loc="footer"` for tracking.

Guide popup timing lives in `src/config.js` → `guidePopup`: `everyLoad: true` opens it once per page view after half the page is read (≥768px); set `false` for once per session. `skipAfterRequest: true` stops it for people who already asked for the guide. To open it on demand anywhere, use `data-creb-guide-open`.

### How it works (`/how-it-works`, dev site, v0.19.0; slug and header fixed in v0.20.0)

From the How It Works artifact. Slug `/how-it-works` (Usman, 21 Dec 2026: How it works is not the product overview page, so `/product-overview` stays unmapped). Header (Bond panel and drawer) and footer "How it works" links point here. Header uses the **White** variant (beige top bar, white nav) for its white hero. Built by duplicating Home, then replacing `main`: `c-page-hero` (`#top`, sign-up form + video poster) → `c-press is-managers` (`#managers`, partner logos marquee) → `#earn` (`c-section-head is-action`, `l-rail#earn-rail` of four `c-earn`) → `#deposit` (`l-rail#deposit-rail` of five `c-step` app screens) → `#assets` (`c-feature`) → `#ways` (three `c-way`) → FAQ (9 questions, head "Questions, answered.") → `#start` (`c-support`). Images are site assets `hiw-*.webp`; the four earn visuals and the assets collage are renders of the artifact's UI in system fonts, so their figures ($10,000, 8.50%, 1,000 bonds) are baked in: re-render them if a figure changes. The sign-up form is a Webflow form only for layout; `forms/signup-form` takes over the submit (nothing reaches Webflow Forms). The video poster `href` is `#` until the video exists. `c-page-hero__title` uses `size/page-hero` (min(60px, 4.308vw − 2.25px)) on desktop so both nowrap lines always fit the copy column (≈49px at 1190, 60px from 1445), `size/display` on tablet (one column), and on phones (≤767) steps down to `size/h2` / `leading/h2` (≈33px, as the artifact) so its two nowrap lines fit 390px.

### Bond overview (`/bonds-overview`, dev site, v0.17.0)

Built by duplicating Home (keeps Header, Footer, Bottom bar, FAQ shell, guide popup), then replacing the hero copy, facts and body. Order in `main`: `c-hero` (`#top`) → `c-facts is-subtle` → `c-subnav` → `c-doc` with six `c-panel` sections (`#overview`, `#portfolio` (+ `#loans`), `#protection` (+ `#record`), `#terms`, `#documents`, `#risks`) → FAQ on `l-section is-lg u-surface-subtle` (7 bond questions; no `is-flush-b`, because the footer follows directly — `is-flush-b` is only for sections followed by another padded section). Chart values are written once in the markup as `data-creb-meter` (0–100) next to the visible figure; edit both together. Donut segments are SVG circles: to change a share, recompute `stroke-dasharray` (`share × 6.2832` and the remainder of 628.32) and the running `stroke-dashoffset`. Manager logos and loan photos are site assets (`logo-*.svg`, `loan-*.webp`); hero watermark `bo-hero-art.webp`. Leadership uses initials (`c-monogram`) until approved headshots exist.

## 6. QA checklist per page

- [ ] Visual diff against the artifact at 1440, 1024, 820, 390, 360, 280 (section heights, positions, type, spacing)
- [ ] No horizontal scroll at any width
- [ ] One H1; no skipped heading levels (`audit_accessibility`)
- [ ] Alt text on every image (`audit_asset_alt_text`)
- [ ] All interactions work (calculator, FAQ, marquee, filters, nav, drawer, popups)
- [ ] All links resolve; CTAs carry attribution
- [ ] No console errors
- [ ] SEO title, description, OG, schema (`audit_page_settings`)
- [ ] Lighthouse performance and accessibility ≥ 90 on staging

## About Us (`/about-us`)

From the About Us v1.0 artifact. Production slug kept (Group A, `/about-us`); SEO title copied from production ("About Us | Compound Real Estate Bonds (CREB)"). Built by duplicating Home and replacing `main`; Header stays **Dark** (dark hero); no guide popup (homepage only). Sections: `c-hero` (`#top`: `t-overline`, `c-page-hero__title t-display` with two `c-hero__line`s so phones get the h2 size, `t-lead u-max-lead`, `c-photo is-hero`) → `c-facts is-subtle` with `c-facts__grid is-3` (10,000+ / 8.50% / $150M, same figures as the homepage strip) → three `l-section is-sm u-surface-subtle` rows `#story`, `#beliefs`, `#approach` (`l-split`: `c-photo` (`is-end` on rows 1 and 3) + eyebrow, `t-h2`, `t-lead`, `t-body`) → `#serve` (`c-section-head is-single` + `l-grid is-3` of three `c-video-card` links: sign-up, /ira, Calendly) → `#quote` (`c-pull-quote is-left` with mark, photo and "Meet our leadership" arrow link) → `#leadership` (`l-grid is-4 c-team` of seven photo `c-team__card`s + `is-join` careers card) → `#connect` (`c-ways__title` + three `c-way`: Calendly, media@ email, office + phone). Images are site assets `about-*.webp`. Copy changed from the artifact to meet the copy rules: hero "Real estate-backed income" → "Real estate income"; "Protection over promises" → "Clarity over promises"; "backed by real assets" → "from real assets". Leader photos (`team-*.webp`) come from the artifact, which marks them as placeholders: swap the assets when approved headshots arrive. Story copy columns use `l-split__copy` (560 max); the hero photo has `space/40` (24 ≤767) under it so it clears the facts card.

## IRA (`/ira`)

From the IRA v1.0 artifact. Production slug and title kept (Group A). Duplicated from Home; Header **Dark**; no guide popup. Sections: `c-hero is-photo` (still image `ira-hero.webp` in place of the artifact video) → `c-facts has-note` (8.50% / Daily / $0 + note) → `#why-ira` (`l-split`: render `ira-why.webp` with the illustrative fixed-vs-market card baked in, `c-checklist is-stack`) → `#start-here` (stone, three path `c-way`s, first `is-deep`) → `#offer` (`c-feature`, render `ira-offer-card.webp` with the welcome-benefits card) → `#expect` (`l-split`, `c-numbered`) → `#custody` (`c-feature` copy + `c-spec` Equity Trust table) → `#rollover-help` (`c-support`, `c-checklist is-stack`) → Customer stories (`c-reviews is-sm`, heading "Why investors trust CREB.") → FAQ (7 IRA questions) → `#open` (`c-join__card`). All sections `is-sm` (128 / 80 gaps). Copy changes for the copy rules: "credited daily" → "compounded daily"; "backed by real estate lending" → "from real estate lending and U.S. Treasury reserves"; "simple, secure and free" → "simple and free"; FAQ minimum filled with the locked $10,000 IRA minimum; the rollover-time FAQ and step durations (artifact DUMMY values) carry no figures.

- IRA (2026-12-21): all artifact copy kept word for word, placeholders ([date], [amount], [X]) included, until the site-wide content audit. Fill these before production.

## Newsroom (`/press`) and press releases (`/press/{slug}`)

- Page `/press` (title and description kept from the live page). Header Dark. Hero (`c-hero` split with `c-photo is-hero`), facts strip (plain `c-facts has-note`, white because the releases section is white), releases section, light contact card (`is-edge-b`).
- CMS collection **Press Releases** (slug `press`): Name, Slug, Category (Press Release / Filings / Product), Release date, Summary (card text, lead and meta description), Body (rich text), SEO title (optional). 14 items from the artifact; dates hold the artifact's month and year, the day is a placeholder (the page shows month and year only). Bodies read "[Full release text to be added before launch.]" until the content audit.
- Newsroom list: collection list sorted by Release date (newest first), limit 100, inside `data-creb="load-more" data-creb-step="6"`; items carry `data-creb-item`; "Load more releases" is a `c-button is-outline` with `data-creb-more`.
- Template: Header White, white page hero in `l-container is-narrow` (back link, category and date, `t-h2` title, summary, rich-text body max `container/text`, media contact line), "More announcements." related list (`data-creb="related" data-creb-max="3"`, limit 4, 3-up), light contact card. SEO title `{Name} | CREB Press`, description = Summary.
- New URLs: the 14 `/press/{slug}` pages don't exist on the live site. They are dev-only until approved.

## Contact Us (`/contact-us`)

- Same slug as the live page; SEO title and description kept from live. Header Overlay Light (transparent over the stone hero). Hero stripes are the artifact's own image (`contact-hero-stripes.webp`).
- Sections: stone hero `#top`; Main offices `#locations` (two `c-office` cards, HQ and Boca Raton photos as managed assets); Investor inquiries `#inquiries` on stone (three `c-card`s); Media inquiries `#media` (one `c-card is-subtle`). Edge rule: every section is `is-edge-t is-edge-b` because the backgrounds alternate stone / white / stone / white / footer.
- Tracking: phone links `data-cta="phone"`, Calendly links `data-cta="book_meeting" data-dest="calendly"`, press email `data-cta="email"`, each with `data-loc`.
- ⚑ The HQ phone shows 561-600-0707, flagged in the artifact as "confirm". Confirm before launch.

## Help Center (`/help`, `/help-topic/{slug}`, `/help/{slug}`)

Built 21 Dec 2026 (v0.23.0) from the three Help artifacts. Header **Overlay Light** on all three; stone hero with the artifact stripes (asset `contact-hero-stripes.webp`).

**CMS (dev mirrors production slugs and field slugs):**
- Help Topics (`help-topic`, 18): name, subtitle, group (option: CREB 101, The Bond, Accounts, Moving Money, Security & Safety, Regulation & Documents, Taxes, Support), sort-order, seo-title, meta-description, **sections** (multi-ref to Help Sections, new on dev; ⚑ add to production in the migration). Keep `sections` in the same order as each section's sort-order.
- Help Articles (`help`, 83): excerpt, body, primary-topic, topics, published, updated, image, read-time, popular, popular-order, card-title, card-text, card-link (path that overrides the card link, e.g. `/is-creb-legit`), seo-title, meta-description.
- Help Sections (`help-sections`, 31): topic, sort-order, articles. Template is `noindex` (head code); never link to it.

**Hub `/help`:** hero (centred copy + search), tabs (`c-subnav is-page`, anchors = group ids), Popular (articles with `popular` on, sort `popular-order`, limit 3), eight `c-help-group` blocks each with a Help Topics list filtered by group and sorted by sort-order, hidden search index (all articles). To add a topic: create it with the right group and sort-order; it appears automatically. To change Popular: toggle `popular` and set `popular-order`.

**Topic template:** breadcrumb (Help Center › name), title, subtitle; sections list from the topic's `sections`; inside each, the section's `articles` as FAQ items (question = article name, answer = excerpt, "Read more" = article page). Table of contents is built by JS from the section headings.

**Article template:** breadcrumb (Help Center › primary topic › name; the topic link is set by `ui/href-override` from the bound primary-topic slug, falls back to /help), title, published date, share rail, rich text body. Tables in bodies are embeds: `<div class="c-table"><table>…</table></div>`.

**SEO:** hub title/description/schema copied from production; templates use `{{seo-title}} | CREB Help Center` and the meta-description field; JSON-LD (CollectionPage / Article + BreadcrumbList) in each template's head code.

**Tracking:** `data-section` help_hero, help_popular, help_topics, help_topic_hero, help_topic_body, help_article_hero, help_article_body; `data-loc` help_tabs, help_popular, help_topics, help_search, help_toc, help_topic_answer, help_breadcrumb, help_share.

⚑ Content flags carried over from production: several articles still contain `[CONFIRM]` placeholders; `what-is-a-bond` mentions a "$10 face value"; read times are 1 min in the CMS (the artifact showed 4); the artifact's "Is CREB legit?" popular card uses the `sec-qualified` article with card-link `/is-creb-legit`.

**Item links:** card links use Webflow's "Current Help Article / Current Help Topic" link (set in the Designer; the API cannot write it). Links the Designer step did not reach yet (search index, topic "Read more", newsroom cards) fall back to `data-creb-href-base` + bound slug, which `ui/href-override` turns into the item URL. ⚑ In the Designer set these to "Current …" too: Help hub › hidden index link, Help Topic template › Read more, Article template › topic crumb (Primary Topic), Newsroom › release card, Release template › related card.

**Collection lists:** never delete a list's Empty State (Webflow removes the whole list with it); hide its text block instead.


### Help Center combos (0.23.1)

- `c-video-card__cta.is-topic`: the 16px card CTA used on hub topic cards (pushes to the card bottom).
- `c-faq__answer.t-body.is-help`: Help topic FAQ answers at 70% width; full width at tablet and below.
