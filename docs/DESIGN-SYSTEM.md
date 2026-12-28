# CREB Design System — canonical specification

**Version 2.1 (draft) · 18 Dec 2026 · Owner: Usman (Outcraft) · Maintainer: Claude**

This document is the source of truth for the redesigned compoundrealestatebonds.com. Webflow (variables, classes, components) and the code repo (`tokens/`, `src/`) implement it; when they disagree, this document wins and the implementation is fixed. Any new page, section or component starts here.

v2.0 is a **new, independent system** (directive of 18 Dec 2026). It reuses no legacy Webflow variable, class, component or token: legacy collections (Base, Typography, Colors, Radius, and the Dec 13 CREB Color Primitives / CREB Color / CREB Space) and legacy classes (`creb-`, `co-`, `cn-`, page prefixes) stay where they are, untouched, until the pages that use them are retired. The new system lives in its own namespace (variables `ds/…`, classes `c-` `l-` `t-` `u-`), so the two can never mix, even while both exist in one Webflow project. Values are measured from the approved artifacts.

> **Pending decisions** are marked ⚑. Until decided, the value shown is the working default.

---

## 0. Sources and how values were measured

Primary reference (Group A, Dec 17): the "CREB homepage revamp" artifact: Home, About, Contact, Customers, Press, Blog. Computed styles were sampled at 1440px and 390px across all six pages (≈4,000 text nodes), then clustered into the scales below.

Secondary reference (Group B, Nov 23–29): Bond Overview v19, How It Works, IRA, Help Center/Topic/Article, Legal Directory, Referral, Terms, Privacy. These share the nav and footer lineage but use an earlier token generation (button `#2bb86a`, 1600px container, 10–22px card radii). They are re-skinned onto this system; their layouts and content stay.

## 1. Principles

1. **Institutional, not fintech.** CREB should read like an enterprise real estate investment firm: calm evergreen surfaces, editorial serif headlines, restrained motion, real architecture photography. No gradients-for-decoration, no neon, no badges everywhere.
2. **Numbers are the hero.** Rates, balances and stats get the serif numeral styles and tabular figures. Every figure on a page must come from the approved fact registry.
3. **Compliance is part of the layout.** Disclaimers, "Not FDIC insured", testimonial notices and risk lines are designed components (`t-fine` inside `c-fine-print`), never afterthoughts, and never shrunk below 10.5px.
4. **One source per decision.** A value appears once, as a token. Components consume semantic tokens only; pages consume components.
5. **Fluid first.** Type and spacing scale continuously between 390px and 1440px; breakpoints change layout, not size.
6. **Accessible by default.** WCAG 2.2 AA contrast, visible focus, 44px touch targets, reduced-motion respected, one H1 per page.

## 2. Tokens

> **Values:** `tokens/tokens.json` is canonical for every token value, and `docs/FIDELITY.md` records the artifact measurements behind them (refit 20 Dec 2026: gutter, display, H2, body, eyebrow, button, section head, FAQ). Where a table below disagrees with tokens.json, tokens.json wins; the tables are being brought in line component by component.

Token names below are written without their collection. In Webflow the design system is **six scoped variable collections**, each with its own modes, the way a library is organised in Figma: `CO Primitives` (raw palette, never used by components directly), `CO Theme` (semantic colour; modes **Light** and **Dark**), `CO Typography`, `CO Spacing`, `CO Shape` (radii; modes **Desktop** and **Mobile**, Mobile applies automatically at ≤767px), and `CO Effects` (shadows, easings, durations: repo-only, because Webflow has no variable type for them). Webflow derives each CSS name from collection + token: `--_<collection-slug>---<token with / as -->`, e.g. `CO Theme` · `text/primary` → `--_co-theme---text--primary`. The repo's `tokens.css` emits exactly those names as zero-specificity fallbacks, so Webflow classes and repo CSS read the same variables. No legacy variable uses the `--_co-` prefix.

### 2.1 Colour primitives — `CO Primitives`

| Token | Value | Use |
|---|---|---|
| `ink/950` | `#001410` | Brand ink: hero and dark sections, primary text |
| `evergreen/900` | `#062a24` | Deep surface (dark bands, dark cards) |
| `evergreen/850` | `#112924` | Raised on dark (dark card on dark band) |
| `evergreen/800` | `#1d2a25` | Hairline/raised details on dark |
| `slate/700` | `#3a4744` | Secondary text on light |
| `slate/600` | `#4b5551` | Muted body text on light |
| `slate/500` | `#6b7671` | Fine print, captions (4.71:1 on white) |
| `green/700` | `#17844a` | Accent text (eyebrows, links, positive figures) on light |
| `green/600` | `#37845e` | **Action** (primary buttons, slider, focus). The artifacts use `#38855f` (white text 4.48:1, just under AA); one step darker passes at 4.54:1 with no visible change |
| `green/650` | `#2f7352` | Action hover (green/600 −8% L) |
| `green/400` | `#67b18d` | Accent text on dark |
| `green/100` | `#e3f4ea` | Accent subtle fill (slider track, success chips) |
| `status/positive` | `#2bb86a` | Positive status dot/chip only (legacy brand green; no longer an action colour) |
| `sage/300` | `#adbba5` | Data and illustration secondary |
| `stone/50` | `#f6f5f2` | Lightest warm surface |
| `stone/100` | `#f2f1ef` | **Beige band / subtle card** (CompoundMoney beige) |
| `stone/200` | `#e5e3dc` | Muted card, dividers on beige |
| `stone/300` | `#cccac4` | Strong border on beige |
| `neutral/0` | `#ffffff` | Page |
| `neutral/1000` | `#000000` | Top bar only |
| `gold/500` | `#d4c48a` | Gold accent (sparingly) |
| `red/600` | `#b4453a` | Error / warning |
| `data/blue` | `#7e95c8` | Data series only |
| `data/copper` | `#c98862` | Data series only |
| `ink-alpha/{4,7,10,14,20,28,50,75}` | `rgba(0,20,16,a)` | Borders, rings, shadows on light |
| `white-alpha/{10,12,20,40,55,60,70,82}` | `rgba(255,255,255,a)` | Text and borders on dark |

### 2.2 Semantic colour — `CO Theme` (modes: Light, Dark)

Components reference only these. Dark sections add the utility class `u-theme-dark`, which applies the **Dark** mode (in code: `.u-theme-dark` or `[data-ds-theme="dark"]`); the component markup doesn't change.

| Token | Light | Dark |
|---|---|---|
| `text/primary` | ink/950 | neutral/0 |
| `text/secondary` | slate/700 | white-alpha/82 |
| `text/tertiary` | slate/600 | white-alpha/70 |
| `text/fine` | slate/500 | white-alpha/55 |
| `text/accent` | green/700 | green/400 |
| `text/inverse` | neutral/0 | ink/950 |
| `text/error` | red/600 | `#ffb4a8` |
| `surface/page` | neutral/0 | ink/950 |
| `surface/subtle` | stone/100 | evergreen/900 |
| `surface/muted` | stone/200 | evergreen/850 |
| `surface/inverse` | ink/950 | neutral/0 |
| `surface/deep` | evergreen/900 | evergreen/900 |
| `surface/accent-subtle` | green/100 | `rgba(103,177,141,.14)` |
| `border/subtle` | ink-alpha/7 | white-alpha/10 |
| `border/default` | ink-alpha/20 → `rgba(0,0,0,.2)` | white-alpha/40 |
| `border/strong` | ink-alpha/50 | white-alpha/60 |
| `border/divider` | ink-alpha/10 | white-alpha/12 |
| `action/primary` | green/600 | green/600 |
| `action/primary-hover` | green/650 | green/650 |
| `action/on-primary` | neutral/0 | neutral/0 |
| `action/secondary` | ink/950 | neutral/0 |
| `action/on-secondary` | neutral/0 | ink/950 |
| `focus/ring` | green/600 | green/400 |

Contrast checks (computed, WCAG 2.2): white on green/600 4.54:1 ✓; white on green/650 (hover) 5.68:1 ✓; green/700 on white 4.73:1 ✓; slate/600 on white 7.73:1 ✓; slate/500 on white 4.71:1 ✓; slate/500 on stone/100 4.18:1 ✗, so fine print on beige uses `text/tertiary` (6.85:1); white-alpha/55 on ink 6.19:1 ✓; white-alpha/70 on ink 9.47:1 ✓; green/400 on ink 7.45:1 ✓.

### 2.3 Typography — `CO Typography`

**Families**

| Token | Value |
|---|---|
| `family/display` | `"Sanomat Web", Georgia, "Times New Roman", serif` — **Sanomat (Commercial Type), licensed Dec 2026**, Regular 400, web file `Sanomat-Regular-Web.woff2`. Replaces Compound Arizona, which the artifacts render; display sizes, leading and tracking are re-checked on the dev build against the artifacts. |
| `family/text` | `"Compound Season Sans", system-ui, -apple-system, "Segoe UI", sans-serif` |

**Weights**: `weight/regular 400` for everything by default, and `weight/medium 500` (Compound Season Sans Medium, licensed 20 Dec 2026; uploaded to Webflow as the same family at 500, never committed to this repo) for **action and emphasis only**: button labels (`c-button`, `c-header__cta`, `c-header__login`, `c-drawer__cta`), mega-panel link titles (`c-header__panel-title-text`), inline action links (`c-video-card__cta`, `c-review-card__toggle`, `c-ratings__link`), all eyebrows (`t-eyebrow`, since 21 Dec 2026), FAQ questions, header utility links and language button, team role lines, the footer disclosures title, and `b` / `strong` in running text. Headlines, body and labels stay 400: hierarchy still comes from size, family, colour and case. Sanomat stays 400. Where an artifact asks for 600, use 500 (there is no SemiBold); the browser is never allowed to fake bold (`font-synthesis: none`).

**Display scale (serif, weight 400)** — fluid. Each size is exact on the artifact at 390 and 1440, linear between, and follows the artifact's own rule outside (expressions in `tokens/tokens.json`, method in `docs/FIDELITY.md`).

| Style | 360 | 390 → 1440 | 1920 | Leading | Tracking | Use |
|---|---|---|---|---|---|---|
| `display` | 33.66 | 36.47 → 61.92 | 68 | 1.05 | −0.014em | Page H1 (heroes) |
| `page-hero` | — | 40.5 (992) → 59.8 (1440) | 60 | 1.05 | −0.014em | Split page hero H1 (`c-page-hero__title`) on desktop; scales with the copy column so two nowrap lines fit. Tablet uses `display`, phones `h2` |
| `h2` | 30.96 | 33.54 → 48.36 | 56 | 1.08 | −0.014em | Section headings |
| `h3` | 22 | 22 → 38.04 | 40 | 1.10 | −0.01em | Large card titles |
| `h4` | 21 | 21 → 29.96 | 30 | 1.18 | −0.005em | Step titles, sub-sections |
| `h5` | 20 | 20 → 26.08 | 28 | 1.20 | 0 | Small serif titles |
| `numeral-lg` | 40 | 40 → 64.8 | 72 | 1.00 | −0.014em | Calculator result, hero rate |
| `numeral` | 25.56 | 26.19 → 40 | 40 | 1.00 | −0.01em | Stats strip, KPI cards |
| `data` (`t-data`) | 14.53 | 14.53 → 20 | 20 | `leading/data` | serif-sm | Table values, small serif titles in lists and cards (bond overview) |

Numerals: Season Sans has tabular figures, so sans numbers use `font-variant-numeric: tabular-nums lining-nums`. **Sanomat has no tabular or lining figure features** (it ships `case, frac, numr, dnom, ordn`), so serif numerals are proportional: static figures (stats, rates) are fine; figures that change in place (calculator result, counters) sit in a fixed-width box, right-aligned, so the layout never shifts.

**Text scale (Season Sans, weight 400)** — fluid, same method

| Style | 390 → 1440 | Leading | Use |
|---|---|---|---|
| `lead` | 15.09 → 18 | 1.50 | Hero sub |
| `subhead` | 15.75 → 19 | 1.35 | FAQ questions, list titles |
| `ui-lg` | 15.5 → 17 | 1.30 | Nav links, footer links |
| `body` | 14 → 16 | 1.55 | Paragraphs, card copy (also the `body` tag) |
| `intro` | 14 → 16 | 1.60 | Section-head lead |
| `button` | 15 → 16 | 1.00 | Buttons |
| `ui` | 15 | 1.30 | Tabs, chips, form labels |
| `body-sm` | 13 → 14 | 1.50 | Secondary copy, meta |
| `eyebrow` | 14 → 15 | 1.30 | Section eyebrows (`text/accent`) |
| `label` | 12 → 13 | 1.30 | Card labels, table headers |
| `caption` | 12.5 → 13.5 | 1.50 | Footer legal, dates |
| `fine` | 11 → 11.5 | 1.55 | Disclaimers |

**Tracking (Season Sans).** One size-aware formula replaces Inter's negative table: `letter-spacing: calc(.36px - .02em)` → +0.08px at 14px, +0.04px at 16px, −0.02px at 19px. History, 21 Dec 2026: `max(0px, calc(.48px - .02em))` read loose; `calc(.32px - .025em)` read too narrow; this sits between. Uppercase labels add `+0.04em`. Serif styles carry their own tracking (table above).

**Rules**: one H1 per page (`display`); headings never skip levels; type classes carry no colour, margin or padding; links inside body text use `text/accent` with a 1px underline at 0.3 alpha that fills on hover.

### 2.4 Space and layout — `CO Spacing`

| Token | Value |
|---|---|
| `space/{0,2,4,6,8,10,12,14,16,20,24,28,32,40,48,56,64,72,80,96,112,128,160}` | px, 2/4px base |
| `section/y` | fluid 38.4 (390) → 64.8 (1440) → 67.2 cap — **every** section, all pages |
| `section/y-sm` | `clamp(40px, 4.5vw, 64px)` — tight bands (logo marquee, stats) |
| `hero/top` | `clamp(104px, calc(69.83px + 8.762vw), 196px)` — content start under the absolute header |
| `hero/bottom` | `section/y` |
| `container/max` | `clamp(1440px, 80vw, 1920px)` (1440 up to 1800px viewports, then grows to 80vw, max 1920) |
| `container/narrow` | `872px` (articles, legal, FAQ) |
| `container/text` | `640px` (paragraph measure ≈ 68ch) |
| `gutter` | fluid 20 (390) → 32.48 (1440) → 40 cap |
| `section-head/mb` | fluid 46 → 74.88 → 78 cap |
| `button/h` · `button/px` · `button/gap` | fluid 46 · 16 · 6 (390) → 48 · 20 · 14 (1440) |
| `faq/py` · `faq/gap` · `faq/icon` · `faq/answer-pr` | fluid 18 · 16 · 36 · 0 → 20 · 24 · 40 · 64 |
| `grid/gap` | `20px` (12-column grid, Usman's 1440 frame) |
| `stack/{xs,sm,md,lg,xl}` | `8 / 14 / 24 / 48 / 72px` (vertical rhythm inside sections; fluid −30% on mobile) |
| `header/h` | `124px` desktop / `72px` mobile (absolute over dark heroes) |
| `topbar/h` | `40px` |
| `hero/split-pt` | `clamp(40px, calc(34.057px + 1.5238vw), 56px)` — top padding of split page heroes (`c-page-hero`) |
| `form/max` | `480px` — sign-up form measure |
| `rail/card` | `clamp(287px, calc(245.03px + 10.762vw), 400px)` — card width in `l-rail` |
| `video/play-w` | `clamp(89px, calc(71.914px + 4.381vw), 135px)` — `c-video__play` width |
| `feature/py` · `feature/px` | `clamp(41px, calc(23.54px + 4.476vw), 88px)` · `clamp(17px, calc(-0.46px + 4.476vw), 64px)` — `c-feature` padding |
| `chat/w` | `360px` — `c-chat` overlay width |

Grid: 12 columns, 20px gutter. Common spans: 6/6 (split), 5/7 (text/media), 4/4/4 (cards), 3×4 (KPIs). Tablet (≤991): 2 columns; mobile (≤767): 1 column.

### 2.5 Shape, depth and motion — `CO Shape` (Desktop, Mobile) and `CO Effects` (code only)

**Radius**

| Token | Desktop | ≤767 | Use |
|---|---|---|---|
| `radius/xs` | 6px | 6px | Chips, inputs, small tags |
| `radius/btn` | 10px | 10px | Buttons |
| `radius/md` | 14px | 14px | Small cards, popups, menus |
| `radius/lg` | 20px | 20px | Media, inner cards |
| `radius/xl` | 28px | 20px | Section cards, CTA bands, calculator |
| `radius/pill` | 999px | 999px | Pills, segmented controls |
| `radius/round` | 50% | 50% | Avatars, icon buttons |

**Shadow**

| Token | Value | Use |
|---|---|---|
| `shadow/ring` | `0 0 0 1px ink-alpha/7, 0 1px 2px ink-alpha/4` | Cards on white |
| `shadow/float` | `0 8px 24px -8px rgba(0,0,0,.4)` | Popups on photos |
| `shadow/popover` | `inset 0 1px 0 white-alpha/60, 0 24px 48px rgba(0,0,0,.55)` | Glass popovers on dark cards |
| `shadow/sheet` | `0 30px 80px rgba(0,20,16,.35)` | Modals, bond guide |
| `shadow/bar` | `0 -1px 0 ink-alpha/6, 0 -10px 24px -14px ink-alpha/28` | Mobile bottom bar |
| `shadow/focus` | `0 0 0 3px focus/ring at 35%` | Focus halo (plus 2px outline) |

**Motion**

| Token | Value |
|---|---|
| `duration/fast` | 150ms (hover, colour) |
| `duration/base` | 250ms (menus, accordions) |
| `duration/slow` | 400ms (reveals, drawers) |
| `duration/story` | 600ms (stacked cards, counters) |
| `ease/standard` | `cubic-bezier(.2,.7,.2,1)` |
| `ease/out` | `cubic-bezier(0,0,.2,1)` |

Reveal: `opacity 0 → 1, translateY(16px) → 0`, `duration/slow`, `ease/out`, 60ms stagger, once per element. `prefers-reduced-motion: reduce` disables all transforms and auto-play (marquee, counters, stacked-card scrub).

### 2.6 Breakpoints

| Name | Webflow | Range | Layout change |
|---|---|---|---|
| Large desktop | xxl | ≥1920 | Container grows (80vw) |
| Desktop | xl / large / main | 992–1919 | Reference 1440 |
| Tablet | medium | ≤991 | Mobile nav; 2-column grids; stacked heroes |
| Mobile L | small | ≤767 | 1 column; radius/xl → 20; section CTAs move after content |
| Mobile P | tiny | ≤478 | Bottom bar; tighter gutters |

Artifacts used 1023/767/420; they map to 991/767/478. QA widths: 1920, 1440, 1280, 1024, 991, 820, 767, 390, 360, 280.


### 2.3a CO Nav (header only)

The nav deliberately mirrors the live site, which steps at fixed breakpoints instead of scaling fluidly. Values per mode (Desktop 992–1279 · Wide ≥1280 · Tablet ≤991 · Mobile L ≤767 · Mobile ≤479):

| Token | Desktop | Wide | Tablet | Mobile L | Mobile |
|---|---|---|---|---|---|
| `pad-x` | 32 | 76 | 60 | 40 | 20 |
| `gap` | 20 | 24 | 20 | 20 | 20 |
| `bar-h` | 84 | 84 | 72 | 72 | 72 |
| `logo-h` | 32 | 40 | 38 | 38 | 36 |
| `menu-ml` | 6 | 10 | 6 | 6 | 6 |
| `link-x` | 7 | 12 | 7 | 7 | 7 |
| `link-size` | 14 | 15 | 14 | 14 | 14 |
| `btn-x` | 16 | 20 | 0 | 0 | 0 |
| `btn-size` | 14 | 15 | 15 | 15 | 15 |
| `btn-h` | 44 | 44 | 40 | 40 | 40 |

Constants: type 11.5 / 12 / 13 / 14 / 14.5 / 16 / 17, leading 1.25 (panel titles) and 1.45 (descriptions), panel 880 wide at 14px below the bar, featured column 290, thumbnails 88, drawer `calc(100% - 96px)` max 320, item radius 12, featured radius 8.

## 3. Class architecture (Webflow)

**Naming.** The system is called **CO** (Compound). It is a brand-family system, not a CREB-only one, so the namespace is the parent brand's, the way IBM ships Carbon as `cds` and Shopify ships Polaris. CO names everything that is global and shared: the variable collections (`CO Primitives`, `CO Theme`, `CO Typography`, `CO Spacing`, `CO Shape`, `CO Effects`), their CSS names (`--_co-theme---text--primary`) and the Webflow component folders (`CO / Actions`, `CO / Layout` …). Classes keep short functional prefixes (`c- l- t- u-`), as the leading Webflow frameworks do (Client-First, Lumos, Relume), for two reasons: classes are typed hundreds of times in the Designer, and the legacy CREB site already uses `co-` on its own classes (`co-tabs`, `co-tab-wrap`, `co-card-…`), so a `co-` class prefix would collide with the system it replaces. JS hooks stay `data-creb` (the repo's runtime contract with the live site).

Independent of every legacy class. Four layers, each with its own prefix; a class belongs to exactly one layer.

| Layer | Prefix | Examples | Carries |
|---|---|---|---|
| Layout | `l-` | `l-section` (`is-sm`, `is-md`, `is-lg`; `is-flush-b` drops the bottom padding when the next section supplies it; `is-lg is-joined` continues the section above with `space/16` top), `l-container` (`is-narrow`, `is-text`), `l-grid` (`is-2`, `is-3`, `is-4`, `is-3 is-start`; resets list styles so it can sit on a `ul`), `l-stack` (`is-xs`…`is-xl`, `is-row`, `is-center`), `l-split` | width, grid, gap, section padding |
| Type | `t-` | `t-display`, `t-h2`…`t-h6`, `t-overline` (caps label, Medium), `t-numeral-lg`, `t-numeral`, `t-lead`, `t-ui-lg`, `t-body`, `t-ui`, `t-body-sm`, `t-label`, `t-eyebrow`, `t-caption`, `t-fine` | family, size, leading, tracking, weight. **No colour, no spacing.** |
| Layout variant | `l-container is-chrome` | site chrome container (Header, Footer): max `chrome/max` 1600, gutter `chrome/gutter` 32 / `chrome/gutter-sm` 20 ≤767 | |
| Utility | `u-` | `u-color-primary/secondary/tertiary/fine/accent/inverse`, `u-mt-xs/sm/md/lg` (stack scale 8/14/24/48), `u-max-text/narrow/lead` (measure), `u-surface-page/subtle/muted/deep/inverse`, `u-theme-dark`, `u-visually-hidden`, `u-hide-mobile`, `u-mobile-only` | one property each |
| Component | `c-` | `c-button`, `c-card`, `c-faq`, `c-hero`, `c-nav`, `c-footer` … with elements `c-card__media`, `c-card__body` | appearance of one component |

- **Modifiers and states** are Webflow combo classes on a `c-`/`l-` base: `is-*` for variants (`c-button is-secondary`), `is-open` / `is-active` / `is-hidden` for states. Combos are scoped to their base class, so they never touch legacy styles of the same name.
- **Elements** use BEM-style double underscore: `c-{block}__{element}`.
- **JS hooks** are attributes, never classes: `data-creb="calculator"`, `data-creb-reveal`, `data-faq-trigger`. Restyling or renaming a class can't break behaviour.
- **IDs** only for anchors (`#faq`, `#leadership`, `#offices`) and ARIA relationships.
- **Components** live in Webflow in the folder `CO / …` (e.g. `CO / Navigation / Header`), separate from legacy components.
- **Forbidden**: any legacy class or variable on a new page; numbered duplicates (`c-button 2`); size-named or page-named classes (`col-425px`, `home-hero-wrap`); colour or spacing on `t-` classes (each `t-` class does set margin-top/bottom to `space/0`: a reset of Webflow's default heading and paragraph margins, not spacing); raw hex/px values in component styles (variables only, except shadows and easings, which Webflow can't store as variables).

**How classes are chosen (v3.12 rule, applies to every new page and section).** Pick in this order and stop at the first that works:

1. **Type + colour utilities** for any text: `t-*` + `u-color-*` (+ `u-mt-*` for the space above it, `u-max-*` for its measure). A text element never gets its own class just to set size, colour or margin.
2. **Layout primitives** for any wrapper: `l-section` (+ size), `l-container`, `l-grid`, `l-stack`; buttons in a row are `c-button-group` (`is-center`; stacks full-width ≤767).
3. **Shared components** before new ones: `c-card`, `c-section-head`, `c-stars` (`__track`/`__fill` for partial ratings, `__icon` `is-lg`), `c-person` (`is-center`, `is-push` pins it to the bottom of a card) + `c-avatar` (`is-lg`), `c-button`, `c-cta-band`, `c-legal`.
4. **A new `c-` class only for real structure** (position, grid, overflow, media, a measure no utility covers). When such an element also carries text, the component class holds only that structure and the type comes from `t-*` stacked on it (`c-product__title t-h3`); component margins move to that combo so the order of CSS rules can't override them.
5. **No new token for a one-off.** Snap to the nearest step of the existing scale (type ±2px, space ±4px) unless the design deliberately needs a new step; then add it to this spec first. Never bind a property to a token of another kind (a radius as a margin, a nav padding as a gap).

Review before a page ships: every new class is listed in this spec, has at least one property a shared class can't express, and is used. Orphans are deleted.

## 4. Components

Each is a Webflow component (props in brackets) backed by `c-` classes; behaviour, where needed, lives in the repo module named.

| Component | Anatomy | Variants / props | Behaviour |
|---|---|---|---|
| **Header** (incl. top bar, mega panels, drawer) | Matches the live compoundrealestatebonds.com nav at every breakpoint, built on CO tokens. `c-header` (in normal flow, CO Theme Dark): `__top` black 40px bar (≥992: Investor Relations, Newsroom, `__lang` English/Español menu), `__bar` (`nav/bar-h` 84 / 72 ≤991) with `__logo-img` (`nav/logo-h` 32 · 40 ≥1280 · 38 ≤991 · 36 ≤479), `__nav` > `__menu` of `__item` > `__link` (`nav/link-size` 14 · 15, `nav/link-x` 7 · 12); Bond Overview and Company open a `__panel` (880 wide, two `__panel-col` lists of `__panel-link` with Sanomat 17px titles, `__badge`, 14px `__panel-desc`, and a `__feature` column of two `__feature-card`s); `__actions` with `__login` (outline; text link ≤991), `__cta` (hidden ≤991), `__burger` (≤991). `c-drawer` inside the header: `__panel` (`nav/drawer-w`, max 320) with a root `__screen` (links, Investor relations contact block, Open an account / Log in) and two sub-screens (Bond Overview, Company). All steps come from the CO Nav collection (§2.3a). | component `CO / Layout / Header`, variants **Dark** (default: CO Theme Dark, black top bar, white logo; dark heroes) and **Light** (CO Theme Light, `__top` white (`surface/page`) and `__bar` on `surface/subtle`, logo `brightness(0)`, Log in without border; light/stone heroes such as Testimonials) and **White** (`__top` on `surface/subtle`, `__bar` white; white heroes such as How it works) | `nav/nav-menu` (hover/click panels, caret, viewport clamp, language menu, Esc/outside close) + `nav/nav-drawer` (open/close, sub-screens, focus trap, scroll lock) |
| **Legend in a spec table** | `c-spec > c-rule-head + c-legend`: padding 14 top and bottom, items 14 apart, so legend rows sit on the same rhythm as `c-spec__row` (repo CSS, bond.css). | — | — |
| **Education** (hub `/blog`, topic `/blog-topic/{slug}`, article `/blog/{slug}`) | Betterment layouts in CO. Head: `l-section c-edu-head` > `c-edu-head__bar` (`c-breadcrumb` + `c-edu-head__tools`) + `c-edu-head__title t-display` (combo sets `size/h2`, `leading/h2`). Menus: native `details.c-menu` (`is-end` opens left on phones) > `summary.c-menu__summary` (`c-button is-outline is-sm` or `c-iconbtn`, `c-menu__caret` / `c-menu__icon`) + `c-menu__panel` (`is-search` holds `c-help-search`, `is-chips` holds filter chips) of `c-menu__link t-body-sm`. Cards: `c-blog-card` (`__media` 16:9 `radius/md`, `__img`, `c-chip is-tag`, `__title t-h6` with `leading/subhead` + `tracking/serif-sm`, read time `t-body-sm u-color-tertiary [data-creb-read]` = clock icon before the label) in `l-grid is-3 c-blog-grid` (row gap `space/64`, `space/48` on phones). Featured: `c-post-feature` (`__media` `radius/md`, `__img` 3:2, `__copy`, `__title t-h2` on the hub, `t-h3` in the topic slider; both `leading/h4` + `tracking/h4`); `is-panel` = stone panel, image right (`__media is-end`, `__title is-flush`), stacks ≤991. Topic slider: `c-post-slider` > `__item` (100%), `c-rail-bar c-post-slider__bar` with the homepage rail arrows (`<button class="c-rail-bar__btn">` + `c-rail-bar__icon` long arrows). List headings (hub topic rows, Now trending, topic Latest content) are `t-h3`; other section headings stay `t-h2`. Section *View all* = `c-demo__back is-next` (demo back link, right arrow, on the heading's baseline). Menus close on an outside click, when another menu opens, and on Escape. Chips: `c-chip is-tag` (topic label), `is-link` (topic link, current = filled), `is-filter` (button); `c-chips is-center` (Explore more topics). `c-count` (pill count after a heading, `t-label`). CTA band: `c-card is-subtle c-edu-cta`. Article: `c-page-hero is-subtle` > `l-split c-post-hero` (copy: breadcrumb level with the image top, rest centred below; `c-page-hero__title t-h2` with `leading/h4` + `tracking/h4`, `c-page-hero__sub t-body`; `c-post-hero__img` `radius/md`); body `c-post-layout` (2fr / 1fr, `space/112` gap; one column ≤991) > `c-post-layout__main` (max `container/article` 760; body h2 `space/32` above, `space/24` to its content (blank spacer paragraphs from the old CMS are removed by `ui/rich-text-clean`); images `radius/md`: `c-person`, rich text `c-help-article__body w-richtext`, `c-help-disclaimer t-fine u-color-fine`, `c-chips c-post-topics` of every topic, `c-card c-post-bio`) + `c-post-aside` (sticky; `c-post-toc` "In this article" hidden ≤991, `c-card is-subtle c-post-cta`, `c-post-share` = the help share rail: label, `c-help-share__list`, status, left-aligned; both aside labels `c-help-toc__title t-ui u-weight-medium u-color-accent`, uppercase, `size/label`, `tracking/caps`, share label "Share this article"). | CMS: Blog Posts (*Primary topic* → card label and breadcrumb; *Topics* multi-reference → topic pages and end-of-article tags; *Length* → Quick read / In-depth filter), Blog Topics (*Sort order* drives menus and Explore more topics; *Posts* multi-reference lists the topic page's slider and grid, so tick a post under both its *Topics* and each topic's *Posts*; add a topic by adding an item). Card links inside lists use the Designer's *Current item* link (the Data API cannot set it). | `ui/article-toc` (h2 in the CMS body → contents targets), `ui/help-toc`, `ui/section-nav`, `ui/blog-filter` (stage chips, Load more, Filters, `data-creb-count`), `ui/rail`, `ui/help-search` (`data-creb="help-index"` list), `ui/share`, `ui/menu-dismiss`, `ui/rich-text-clean`; states in `styles/education.css` |
| **404 page** | Webflow utility page `404`: Header (Overlay Light) > `main.c-home` > `c-page-hero is-subtle` (stripes `__bg`) > `c-page-hero__copy is-center`: `t-eyebrow u-color-accent` "Error 404", `c-page-hero__title t-display`, `c-page-hero__sub t-lead`, `c-button-group is-center u-mt-md` (Back to home, Visit the Help Center), popular-pages line `t-body-sm u-color-secondary u-mt-md c-inline-link-scope` with `c-link`; then Footer and Bottom bar. | — | `data-creb-hero` |
| **Nav dropdown sizing** | Each `c-header__panel` takes its own content height (no fixed minimum); columns pad 28 top, 35 bottom (1.25×); single-column panels (Offers, no group eyebrows) use `c-header__panel is-single` (half the two-column width + `space/56`) and `c-header__panel-col is-single` (right padding `space/40`); promo CTA `size/ui-sm`. Company: Who we are, Leadership, Customer reviews, Newsroom | Press releases, Contact us, Our offices. Resources: Education, Support, Reviews | Press, Careers. | — | `nav/mega-menu` |
| **Nav promo** | Graphics: the dark CTA stripes artwork (CO mark in stripes under the `mask/vignette` radial fade, as on `c-join__card`) with one large white figure card and a green pill (Bond: 8.50% APY; Company: 10,000+ investors); Resources uses a photo. One per dropdown: `c-header__feature` (stone column) > `a.c-nav-promo` (column, gap `space/8`): `__img` (12:5, cover, `radius/md`), `__title` (`size/ui-lg`, medium), `__text` (`body-sm`, secondary), `__cta` (accent, medium, `__arrow` slides on hover). The same card sits under each drawer sub-list in `c-drawer__promo` as `c-nav-promo is-card` (stone, padding 16, `radius/lg`) | `is-card` | — |
| **Button** | `c-button` link: label + optional `c-button__arrow` | Webflow component `CO / Actions / Button`: variants **Primary** (action/primary), **Secondary** (action/secondary), **Outline** (border/default); props Label, Link, Show arrow. Class combos for code or one-offs: `is-secondary`, `is-outline`, `is-pill`, `is-sm` (40px desktop, 48px ≤767 for tap size), `is-full`. No on-dark variant: inside `u-theme-dark`, `c-card is-deep` or `c-cta-band` the CO Theme Dark mode recolours all three | hover colour 150ms, 2px focus ring offset 2px; arrow nudges 2px on hover (components.css) |
| **Text link** | `c-link`: 1px underline at 0.22em offset in border/strong | `is-quiet` (secondary colour, underline on hover only); dark surfaces via theme | hover: accent colour, underline in currentColor, 150ms |
| **Eyebrow** | 15px/500 accent text | — | — |
| **Section head** | `c-section-head`: `__title` (eyebrow + h2, capped at container/narrow) left, `__lead` right (6/6); stacks ≤991 | component `CO / Layout / Section head`: props Eyebrow, Title, Lead, Show eyebrow, Show lead; combo `is-single` | — |
| **Hero (homepage)** | `c-hero` (CO Theme Dark) > `__inner` grid 55% / 40% (stacks ≤991): `__copy` (`c-trust` Trustpilot chip, `__title` three nowrap `__line`s, `__sub`, `__ctas`, `__note`) and the calculator. Top padding is `hero/pt − header/h` because the header is in normal flow | — | `data-creb-hero` (bottom bar) |
| **Hero calculator** | `c-calc` (CO Theme Light glass card, `shadow/sheet`, `filter/glass`): `__label`, `__figure` (`size/figure`), `__row` + `__amount`, `__range` (fill to the thumb centre via `--creb-pv`), `__balance`, `__ctas` (≤991), `__fine` | — | `calculators/hero-calculator` (`data-creb="hero-calc"`, rate from config; range from `data-creb-min`/`-max`, starting amount from `data-creb-start`. Homepage: $500 to $1,000,000, starts at $100,000) |
| **Facts strip** | `c-facts` (overlaps the hero by `facts/overlap`) > `__grid` (4 → 2 ≤991, `shadow/card`) of `__item` (label above `__value`) | — | — |
| **Stats strip** | `c-stats` (white `radius/xl` card, subtle border) of `c-stat` cells (`t-numeral` value + `t-caption` label); dividers on desktop only | component `CO / Data / Stat` (props Value, Label); `c-stats is-3` for three. 4-up → 2×2 ≤991; 3-up stays 3 columns | optional count-up. Values only from the fact registry |
| **Card** | `c-card`: page surface, border/subtle, `radius/xl`, padding 32 / 24 ≤767, stack/sm gap; `c-card__body` | `is-subtle` (stone, no border), `is-deep` (evergreen + CO Theme Dark), `is-interactive` (whole card is a link: border/strong on hover, lift 2px, focus ring), `is-photo` (to build) | — |
| **Stacked cards** | `c-benefits` (CO Theme Dark) > `__grid`: sticky `__copy` (min-height `benefit/h + 3·benefits/tab`) and `__stack` of `c-benefit` cards (sticky, height `benefit/h` / `benefit/h-tab` / `benefit/h-m`, gap 0.55·h (0.45·h ≤991), each offset by `benefits/tab`; `is-photo` with `__img` + `gradient/photo-shade`, `is-stone` / `is-light` in CO Theme Light; rings drawn in repo CSS) | is-photo / is-stone / is-light | sticky in CSS |
| **Notification card** | `c-notice` (CO Theme Light; `__ghost` ×2 + `__card`: CO mark `__icon`, `__head`, `__title`, `__meta`), centred on the stat, in flow above it ≤767 | is-stone | `ui/rail` `initNotices` (`data-creb="notice"`, slides in at 40% of its card) |
| **Calculator** | amount readout, slider, result numeral, two CTAs, fine print | [Rate token] [Preset amounts] | `calculators/returns` (daily compounding; rate from `config`) |
| **Product card** | `c-product__card` (stone, `radius/xl`; 4-row grid so intro + CTA centre against the snapshot; flat ≤767): `__intro` (`__eyebrow`, `__title` `size/title-lg`, `__text`, `c-checklist`), `__cta`, `c-snapshot` | — | — |
| **Bond snapshot** | `c-snapshot`: `__head`, `__list` 2-col dl of `__row` (`__term` / `__value` serif `size/data`), `c-text-link` | — | — |
| **How-it-works card** | `c-how-card` (CO Theme Dark, CO mark in stripes drawn in repo CSS): `__title`, `__text`, `__visual` with `c-mock` app panels (`is-row`, `is-sum`, `is-pad`), `c-alloc` bar + `c-alloc-legend`, `c-chart`, `c-range-tabs` | — | rail ≤991 |
| **Step tile** | `c-step` (stone, `radius/tile`): `__copy` (`__eyebrow`, `__title`, `__text` with desktop / tablet / mobile copy spans), `__media` phone `__img` | — | rail ≤991 |
| **Rail** | `c-rail-bar` (line + square prev/next `__btn`, `data-creb-rail-for`) placed **above** the scroller, as Customer stories; `c-rail` scroller (`data-creb="rail"`, `id`). Arrow hover/focus: ink border, no fill. Section CTAs sit under the cards, centred | `is-mobile` (bar shown ≤991 only), `is-top` (bar above cards; gap under it = `reviews/rail-mt` + `space/4`, the Customer stories gap: 41px at 1440) | `ui/rail` (one card per click, disabled at the ends, arrow keys) |
| **Allocation bars** | `c-alloc` 70/20/10 segments in `data/series-1…3` | — | — |
| **Logo marquee** | `c-press` > `__eyebrow`, `__marquee` > `__track` of `__logo` > `__img` (45% opacity) | — | `ui/marquee` (pauses on hover, stops on reduced motion) |
| **FAQ** | `c-faq` wrapper (`data-creb="faq"`) of `c-faq__item`: `__trigger` (t-h5 question + `__icon` plus), `__panel` > `__answer` rich text (max 55% wide ≥992, full width below); the `__icon` border turns ink on hover/focus (no fill), like `c-iconbtn` | component `CO / Content / FAQ item` (props Question, Answer); `data-creb-faq="multi"` to allow several open | `ui/faq` (one open, ARIA disclosure, height animation; trigger may be a link, the module adds role and keys) |
| **Review card** | `c-review` link card (stone, `radius/xl`): `__stars` (`text/star`), `__quote` serif `size/quote`, `__person` (`__avatar`, `__who`, `__arrow` ↗); rail bleeds to the right edge and aligns to the container | `is-more` (CO Theme Dark, ‘View all reviews’) | `ui/rail` |
| **Contact cards** | `c-contact__grid` 2 → 1 (≤991) of `c-contact__card` (CO Theme Dark: `__tel`, `__hours`, `__text is-foot`; `is-stone` Light: `__title`, `__text`, `__cta`) | — | — |
| **Stories hero** | `c-stories-hero` (CO Theme Light, stone) > `__inner`: `__collage` of four `__img is-1…4` on the `stories/u` grid, and centred `__copy` holding `t-overline u-color-accent`, `t-display u-color-primary u-mt-sm`, `t-subhead u-color-secondary u-mt-md u-max-lead`, `c-button-group is-center u-mt-md` | — | — |
| **Ratings strip** | `l-section is-lg is-joined u-surface-subtle` > `c-ratings__list` 3-up (rail ≤991) of `c-ratings__item` (`data-creb="rating"`): two `__laurel` around `__score` (`c-stars` > `c-stars__track` + `c-stars__fill` of `c-stars__icon is-lg`, `__meta`), `__brand` > `__brand-row` holding the real brand marks as single-colour SVGs in `text/rating-ink` (`c-ratings__logo is-wordmark` 28px tall for the Google and Trustpilot wordmarks; `c-ratings__logo` 24px for the Apple and Google Play marks; each `role="img"` with an `aria-label`), `__note` | — | `ui/star-rating` (fill width = rating / 5) |
| **Section head** | `c-section-head is-single` > `t-h2 u-color-primary` + `t-lead u-color-secondary u-max-text` (replaces `c-page-head`) | — | — |
| **Video story card** | `c-video-card` link (height `stories/video-h`, `radius/card`, muted surface, photo `__img` cover at 50% 18%, zooms 1.04 on hover) > white `__panel` (`radius/sm`): `__quote` serif 2-line clamp, `__meta` one-line ellipsis, `__row` (`__cta` "Watch story" + `__arrow`, `__date`). Grid `l-grid is-3` (3 → 2 ≤991 → 1 ≤767). Also used as the About page audience cards (panel: `t-overline u-color-accent`, `t-h4` h3, `t-body-sm`, `__row` > `__cta` + `__arrow`) | — | `ui/load-more` (3 at a time); opens the live testimonial |
| **Pull quote** | `c-pull-quote` (CO Theme Dark, surface/deep): `__text` blockquote serif `size/quote-lg`, `c-person is-center u-mt-md` (`c-avatar is-lg`, `c-person__who`: `t-ui u-color-primary` / `t-body-sm u-color-tertiary`) | — | — |
| **Review card (wall)** | `c-review-card` (stone, `radius/card`, `card/pad`): `c-stars` of `c-stars__icon`, `t-h6 u-color-primary u-mt-sm`, `__body` (`data-creb-clamp`, 5-line clamp) > `t-intro u-color-secondary`, `__toggle`, `c-person is-push` (`c-avatar`, `c-person__who`). Grid `l-grid is-3 is-start`; fine print `t-caption u-color-tertiary u-max-narrow u-mt-md` | — | `ui/read-more`, `ui/load-more` |
| **Join CTA** | (`c-join__text` sits the section-head title gap under `c-join__title`, set on the class: no `u-mt-*` on CTA text) `l-section is-md` > `c-join__card` (CO Theme Dark, stripes `__bg` under `mask/vignette`): `c-join__title t-display u-color-primary`, `c-button-group is-center u-mt-md` with `c-button is-bright` | — | — |
| **Release card** | `c-releases` grid on the collection list (2-up, gap `space/64` × `space/48`; 1-up ≤767; `is-3` 3-up, 1-up ≤991) of `a.c-release` (flex column, full height): `c-release__top` (category `t-body-sm u-weight-medium` left, date `t-body-sm u-color-tertiary` with `data-creb-date="month"` right, `space/16` under, 1px `border/strong`), `c-release__title t-h6` (`space/18` above), `c-release__excerpt t-body u-color-secondary` (`space/8`), `c-release__more` pinned to the bottom with a `c-arrow-link` span "Read the release". Hover: title accent, arrow nudges (components.css) | `c-releases is-3` | `ui/date-format`, `ui/related`, `ui/load-more` |
| **Contact card (light)** | `c-join__card is-light` (CO Theme base mode, `surface/subtle`, light stripes `c-join__bg`) > `c-join__title t-display`, `c-join__text t-lead` with `c-link`, `c-join__text t-body-sm u-color-tertiary` note | `is-light` | — |
| **Load more** | wrapper `data-creb="load-more"` (`data-creb-step`), items `data-creb-item`, `c-button-group is-center u-mt-md` > Outline button `data-creb-more` | — | `ui/load-more` |
| **Blog card** | image 16:10, topic chip, title, excerpt, date | `is-featured` | `ui/blog-filter` (chips + search + "Show more", 12 per page) |
| **Press row** | date, outlet, title, arrow | `is-featured` (dark card) | — |
| **Person card** | initials avatar / photo, name, role | — | — |
| **Static help article** | Help article layout with `c-help-article__body[data-creb-article]` (not rich text): `u-prose` blocks and figures stacked 28 apart; chapters `c-help-chapter` (id, `data-creb-toc-target`, 56 apart) open with a class-less h2 (`data-creb-toc-label`). Figures: `c-card is-subtle` panel > `c-rule-head` + content, then `c-figure-source t-fine u-color-tertiary c-inline-link-scope` under it. TOC `c-help-toc__box` (`data-creb-toc-box`) inside `c-help-share`, hidden ≤991; active link `text/accent`, medium, 2px accent bar. Join CTA and `c-legal` in their own `l-section is-sm is-edge-b` after the article | — | `ui/help-toc`, `ui/section-nav`, `ui/share`, `ui/faq`, `ui/meter` |
| **Trend chart** | `figure.c-trend[data-creb="trend"]` (grid 3fr / 1fr, one column ≤767): `c-trend__main` (title `t-body-sm u-weight-medium`, `c-trend__plot[data-creb-trend-plot]` with `role="img"` + full `aria-label`, `c-trend__legend` of `c-trend__key` with `c-swatch[data-creb-series]`), `c-trend__side` (`c-kpi` total, `c-trend__readout[data-creb-trend-readout]` live region with the default summary), `details.c-trend__data` > `summary` + `c-table` > `table[data-creb-trend-data]` (dates in `th`, one column per series, "–" = no value). Series 1 `data/series-1`, series 2 `text/accent`. Optional `data-creb-trend-unit="M"`, `data-creb-trend-mark-at` (row position) + `data-creb-trend-mark` (label). Figures only from filings | — | `ui/trend-chart` |
| **Office card** | photo, label, address, meeting link | — | — |
| **Form field** | label, input/select/textarea, help/error | `is-error`, disabled | `forms/*` (Klaviyo, phone input) |
| **CTA band** | `c-cta-band`: deep surface + CO Theme Dark, `radius/xl`, padding 56 / 32·24 ≤767; copy left, `__actions` right, stacks ≤991 | [Variant: call / guide]; phone card and hours to add with the real page | — |
| **Fine print** | `c-legal` (fit-content, max `min(820px, 88%)`, centred, `size/fine`, `text/fine`; ≤767 full width, text centred) | `data-creb-balance="off"` keeps natural breaks (homepage) | `ui/fine-fit` (shrink-wraps; balances unless off) |
| **Bond page hero** | `c-hero` (CO Theme Dark) > `c-hero__inner is-page` (one column) > `c-hero__copy`: `t-overline u-color-secondary`, `t-display u-color-primary u-mt-sm`, `t-lead u-color-secondary u-mt-md u-max-lead`, `c-button-group u-mt-lg` (Primary + Outline guide button with `data-creb-guide-open`), `c-hero__note is-page` (shown on every size); `c-hero__art` watermark image (46% wide, 70% ≤991, 0.2 opacity) | — | `ui/guide-popup` (guide buttons) |
| **Facts strip (3-up)** | `c-facts__grid is-3`: three cells, stays 3 columns at every size (keep labels to one or two short words on phones) | — | Values only from the fact registry |
| **Photo** | `c-photo` image: full width, `aspect-ratio` 3/2, cover, `radius/tile` | `is-hero` (16/10, in `c-hero__inner` as the second column), `l-split__copy` caps the copy column at `container/lead-md` (560); `is-end` (order 1 on desktop so the photo sits right of its copy in an `l-split`; first again ≤991 so phones show photo then copy) | — |
| **Quote (left)** | `c-pull-quote is-left` (grid: `c-pull-quote__mark` SVG 48×36 in `text/accent` + `__body`; `radius/xl`, padding 64/72/56, one column 32/24 ≤767): `c-pull-quote__text is-left` (max `container/wide`), `c-person is-quote` (`c-avatar is-quote` 96 / 64 ≤767 photo, `c-person__who`: `t-h5`, `t-body-sm`, `c-arrow-link`) | — | — |
| **Arrow link** | `c-arrow-link` (accent, `size/ui-sm`, medium, no underline) + `c-arrow-link__icon` (16) | — | — |
| **Team card** | `l-grid is-4 c-team` (gap 12; 2 columns, gap 10 ≤767) of `c-team__card` (stone, `radius/lg`, grid copy + `space/80` photo column; ≤767 photo on top, square): `c-team__copy` (`t-data` name, `t-body-sm` role, `c-team__org` hidden ≤767), `c-team__photo` (84:102, `radius/xs`); `c-team__card is-join` link (deep, CO Theme Dark, `c-arrow-link c-team__link` pinned to the bottom). Replaces `c-leader` monograms where approved photos exist | `is-join` | — |
| **Photo hero** | `c-hero is-photo` (CO Theme Dark): `c-hero__photo` (cover, behind), `c-hero__shade` (`surface/page` at 0.62), `c-hero__inner is-center` (one column, centred, bottom padding `hero/pb + space/48` (`hero/pb-tab + space/32` ≤991) so CTAs clear the facts card) > `c-hero__copy is-center` (max `container/narrow`): `t-display`, `t-lead u-max-lead`, `c-button-group is-center` | — | — |
| **Path cards** | `l-grid is-3 c-ways` of link `c-way` (`is-white` on stone, `is-deep` with CO Theme Dark for the recommended one): `c-way__icon` (40, `radius/sm`, deep with bright glyph; `is-bright` inverted) > `c-way__svg`, `t-eyebrow`, `t-h4`, `c-way__text`, `c-arrow-link` | `is-white`, `is-deep` | — |
| **Spacing rule** | Every content section uses `l-section is-sm` (64 / 40 ≤767 top and bottom, so 128 / 80 between blocks). **Edge rule:** where a section meets a different background (a colour band, the hero, the footer), that edge gets `is-edge-t` / `is-edge-b` = `section/y-md` (96 / 56), the band padding every artifact uses. Edges between same-background sections keep 1 ×. A facts strip takes the colour of the section after it (`c-facts is-subtle` before a beige band, plain `c-facts` before white) and `has-note` adds no bottom padding: the note sits 64 / 40 above the next block. Customer stories uses `c-reviews is-sm`. Checked by `scripts/qa_layout.py` before a page is reported | `is-edge-t`, `is-edge-b` | — |
| **Facts strip (stone)** | `c-facts is-subtle`: same strip, the band under the card is `surface/subtle` so it runs into the stone page; labels may carry a `c-ref` | — | — |
| **Endnote reference** | `c-ref` `[n]` superscript (`size/micro`) after a label or sentence; numbers match `c-endnotes` | — | — |
| **Section nav** | `c-subnav` (sticky top 0, `surface/subtle`, hairline under) > `l-container c-subnav__inner`: `__title` (hidden ≤991), `__links` of `__link` (`is-active` set by JS), `c-button is-sm c-subnav__cta` (hidden ≤767). ≤767 the links scroll sideways with an underline on the active one | — | `ui/section-nav` (`data-creb="section-nav"`, links `data-creb-section-link` → section ids; scroll-spy, `aria-current`) |
| **Document panels** | `c-doc` (stone, 40/24 padding) > `l-container c-doc__stack` (gap 20 / 12 ≤767) of `c-panel` sections (white, `radius/lg`, 48·56 / 28·20 ≤767, anchor offset in bond.css): `c-panel__head` (`c-index` numbered circle, `t-h4` title, optional `c-panel__warn`, `c-panel__meta` `t-label` right, hidden ≤767), content, `c-panel__block` sub-sections (48 top) | — | — |
| **Rule head** | `c-rule-head`: `t-ui u-weight-medium` title (+ `c-ref`) left, `t-label u-color-tertiary` meta right, `border/emphasis` underline. Heads every table, chart and list block inside panels | — | — |
| **Spec table** | `c-spec` > `c-rule-head` + `c-spec__row`s (term `t-body-sm u-color-tertiary` left, `c-spec__value t-data` right, hairline between) | `is-grid` two columns, gap `space/40`, rule head spans both (one column ≤767); `is-grid is-stack` term above a left-aligned value (+ `t-caption` note) | — |
| **Text link (download)** | `c-textlink` (accent, `size/ui`, 1px underline in border/default) > label + `c-textlink__icon` | — | — |
| **Bar comparison** | `c-bars` (`role="img"` + `aria-label` with all values) of `c-bars__row` (`__label` name + note, `__track` with gridlines, `__fill u-data-1…4` width from `data-creb-meter` 0–100, `__value t-data`) and `__axis` > `__ticks`. ≤767 the track drops under the label | — | `ui/meter` (sets `--creb-meter`; bond.css turns it into width) |
| **Data fills** | `u-data-1…4` = `data/series-1`, `series-2`, `series-3`, `copper` backgrounds; on `c-swatch`, `c-bars__fill`, `c-alloc__seg` | — | — |
| **Allocation (large)** | `c-card is-subtle` > `c-alloc is-lg` (28px) of `c-alloc__seg is-labelled u-data-n` (`data-creb-meter` = share, label inside) + `l-grid is-3 is-start` of `c-alloc-col` (rule on top: `c-card__meta t-body-sm u-weight-medium` + `c-swatch` label (3.32.0; was `t-overline`), `t-h4` share, `t-data` name, `t-body-sm` text) | — | `ui/meter` (flex-grow) |
| **Donut chart** | `c-card is-subtle` > title + `c-donut-row` (stacks ≤767): `c-donut` (160) > inline SVG `c-donut__svg` of `c-donut__seg` circles (`data-creb-series` 1–4, stroke colours in bond.css) + `c-donut__center` (`t-h4` share + `t-label`), `c-legend` of `c-legend__item` (`c-swatch`, `c-legend__name`, value) | — | — |
| **Logo wall** | `c-logo-wall` (stone, `radius/lg`, wraps) of `c-logo-wall__logo` (28px / 20 ≤767, single-colour SVG assets) | — | — |
| **Loan card** | `c-card is-subtle` > `c-loan__head` (`c-loan__img` 64×40, `t-data` place, `t-label` type) + `c-loan__stats` 4 columns (`t-label` + `t-ui-lg`) | — | — |
| **Capital stack** | `c-stack` (`role="img"`): `__bar` 56 tall with `__loan` (series-1, width from `data-creb-meter`), `__equity` (hatch in bond.css), `__max` dashed marker (`text/error`, position from `data-creb-meter`) + `__max-label`; `__axis`; `l-grid is-2 c-stack__legend` (stays 2-up on phones); `c-callout` (stone note) | — | `ui/meter` |
| **Numbered list** | `c-numbered` of `c-numbered__row` (40px index column `t-data u-color-tertiary`, `t-data` title + `t-body-sm` text) | — | — |
| **KPI row** | `l-grid is-4 u-mt-sm` of `c-kpi` (label top, `t-numeral` value, `border/emphasis` rule under) | — | Values only from the fact registry |
| **Leader card** | `c-card is-subtle c-leader` (row): `t-data` name, role, organisation; `c-monogram` initials square (64, `surface/muted`, serif). Replace with approved headshots in `c-avatar`-style images when supplied; never stock portraits | — | — |
| **Document list** | `c-doclist` of `c-doclist__row` (5 columns; `is-head` with `border/emphasis`): `c-doclist__name t-data` link, `c-doclist__desc`, two `c-doclist__meta` (hidden ≤991), `c-iconbtn` (32, outlined) with arrow or download icon. ≤767 name + description stacked with the button on the right | — | — |
| **Risk grid** | `c-risk` 2 → 1 (≤767) of `c-risk__item` (`t-ui u-weight-medium` + `t-body-sm`), `border/emphasis` top | — | — |
| **Endnotes** | `c-endnotes` > `t-ui` title + `ol.c-endnotes__list` of `c-endnotes__item t-caption` (bracketed counters `[1]…` in bond.css) + closing `t-caption` | — | — |
| **Footer** | `c-footer` (CO Theme Dark, bottom `space/48` / `footer/pb-bar` 120 ≤767 for the bar) from the Terms of Service v3 artifact: `__band` stripe image (`footer/band-h` max(40px, 4.17vw), cropped from the right) on top; `__top` (`footer/pt` 64 → 72 top padding) grid of CO mark (`footer/logo-w` 76 in a `footer/logo-col` 259 column; stacks ≤991) + `__cols` 5 × `footer/col-w` 170, `space/40` gap, right-aligned (3 cols ≤991, 2 ≤767) of `__heading` (16/1.2, text/fine) and `__list` (`space/5` gap) of `__link` (16/24); `__mid` (`footer/mid-mt` 56, `footer/mid-pb` 28 above, `border/emphasis` rule on top, `footer/mid-gap` 24 → 39) with social icons (24px, `footer/social-gap` 14) and badge images (`__app-img`, `footer/app-w` 104); `__note` (12/16.2, `space/32` above); `__legal` (`space/56` above, `space/24` padding, rule) with `__legal-title` (12px medium caps) and `__legal-p` (12/16.2, `space/16` apart); `__bottom` (`space/40` above and padding, rule) of `__fine` (`space/24` apart, `is-tight` 16) and `__legal-links` (underlined, `|` separators) | component `CO / Layout / Footer` | link underline on hover, disclosure link underline, last-child margins (components.css) |
| **Page hero (split)** | `c-page-hero` (`hero/split-pt` top) > `l-container c-page-hero__inner` grid 1fr / 1.08fr (one column ≤991): `__copy` (`t-overline u-color-accent`, `__title t-display` at `size/page-hero` on desktop (h2 size on phones) with two `c-hero__line`s, `__sub t-lead`, `c-signup`) and `c-video` | — | `data-creb-hero` (bottom bar) |
| **Sign-up form** | `c-signup` Webflow form (max `form/max`): `__row` (`__input` + `c-button is-secondary __submit`; stacks ≤767), `__or` divider (rules in hiw.css), `__sso` 2 → 1 (≤767) of `__sso-btn` (Google, Apple marks), `__terms` with `__terms-link` | — | `forms/signup-form` (`data-creb="signup"`): validates the email, blocks Webflow's own submit, hands off to `CONFIG.signup.url` through a real link click so attribution decorates it; email in the URL only if `CONFIG.signup.emailParam` is set |
| **Video poster** | `c-video` link (16:11, 4:3 ≤991, `radius/tile`): `__bg` photo, `__phone` cut-out over it, `__play` (glass `action/bright`, `video/play-w`) | — | none yet: `href` waits for the approved video |
| **Card rail (generic)** | `c-rail-bar is-top` (line + square prev/next, Customer stories gap below) **above** `l-rail` (`data-creb="rail"`, `id`): grid auto-columns `rail/card`, bleeds into the gutter, snap per card, no scrollbar (hiw.css). A section CTA goes under the cards, centred: `c-button-group is-center u-mt-md` | holds `c-earn` or `c-step` | `ui/rail` |
| **Earn card** | `c-earn` (white on stone, `step/h`, `radius/tile`): `__copy` (`t-label u-color-accent u-weight-medium` number, `t-h4`, `__text`) + `__media` > `__img` (decorative render in system fonts, `alt=""`) | — | — |
| **Feature card** | `c-feature` (CO Theme Dark mode on the class, `surface/deep`, `radius/xl`, `feature/py`·`feature/px`; columns `minmax(0,1fr) minmax(min-content,1fr)`: equal halves, and the copy column grows only as far as its two nowrap title lines need (`t-h3 u-mt-sm c-feature__title`, wraps normally ≤991)): `__media` > `__img`, `__copy` (eyebrow, `t-h3` with `__br`, body, `__list`, `c-button is-outline __cta`); one column ≤991 | — | — |
| **Ways to invest** | `c-ways__title t-h2 u-text-center` + `l-grid is-3 c-ways` (1 column ≤991) of `c-way` (stone, `radius/lg`): `t-h4`, `__text`, `c-text-link` pinned to the bottom | — | — |
| **Support card** | `c-support` (stone, `radius/xl`, 2 → 1 ≤991): `__media` (`__img` cover + `c-chat` overlay: `__head` with `__avatar` > `__mark`, `__status` + `__dot`, `__msg is-me` / `is-them`) and `__copy` (eyebrow, `t-h2`, `__text`, `__list` of `__link` cards (`__icon` > `__icon-svg`, `__label`, `__arrow`), `__actions`) | — | hover/focus in hiw.css |
| **Page hero (stone)** | `c-page-hero is-subtle` (surface/subtle, clipped, flex column with content at the bottom; top `header/h` + `section/y-md` (`header/h-mobile` ≤991), bottom `section/y-sm`) > `c-page-hero__bg` decorative stripes image (absolute cover, `alt=""`, opacity .9, radial mask that clears the centre) + `l-container` > `c-page-hero__copy` (`c-page-hero__title t-display`, `c-page-hero__sub t-lead u-color-secondary`). Header Overlay Light | — | `data-creb-hero` |
| **Page hero (stone, centred)** | `c-page-hero__copy is-center` (centred, max `container/narrow`). Help Center hub | `is-center` | — |
| **Breadcrumb** | `c-breadcrumb` nav (flex, gap `space/8`, `size/body-sm` medium, secondary) > `__link` (accent, no underline), `__sep` chevron (`space/14`, tertiary), `__current` (text block, `aria-current="page"`). Sits first in `c-page-hero__copy` | — | `ui/href-override` (topic crumb on articles: `data-creb-href-base` + bound slug) |
| **Help search** | `c-help-search` (`role="search"`, max `container/lead-md`, `space/32` top) > `__icon`, DOM `input.c-help-search__input` (56 high, `radius/sm`, `border/control`, focus ring), `ul.__results` (absolute, page surface, `radius/md`, card shadow) of `__result` rows (title + topic). Index: hidden `c-help-index` collection list of `[data-creb-item]` links | — | `ui/help-search` (combobox, arrow keys, Enter opens, Escape closes, empty state links Contact) |
| **Help tabs** | `c-subnav is-page` (white) with the section-nav links to the eight group ids | `is-page` | `ui/section-nav` |
| **Help popular card** | `c-video-card is-help` link > `__img` (CMS image), `__panel` > `t-h5` title, `c-video-card__text t-body u-color-secondary` (two-line clamp), `__row` (`__cta` "Read more" + `__arrow`, `__date is-split` "N min read"). Grid `l-grid is-3`. Card link = article page; `data-creb-href` = Card Link override | `__date is-split` | `ui/href-override` |
| **Help topic group / card** | `c-help-group` (grid 1fr / 2fr, gap `space/40`; `space/16` top and bottom so groups sit `space/32` apart, the same as topic rows; first group `space/40` top, last `space/40` bottom; one column ≤991) > `t-h3` + `c-help-topics` (2 columns, column gap 64, row gap `space/32`; one column ≤767) of `c-help-topic` link (top `border/divider`, `space/20` top, `t-h5`, `c-help-topic__text t-body u-color-secondary`, `c-arrow-link c-help-topic__cta` "View topic") | — | hover in help.css |
| **Help topic layout** | `c-help-layout` (3fr / 1fr, gap `space/96`; one column ≤991) > sections + `c-help-toc` (sticky, hidden ≤991: `__title t-ui u-weight-medium u-color-accent`, `__nav` with left divider). Each `c-help-section` (`space/56` bottom, id = slug, `data-creb-toc-target`) > `t-h3 c-help-section__title` + `c-faq` of article items (question, `c-help-answer` excerpt, `c-arrow-link c-help-more` "Read more") | — | `ui/help-toc` (builds the links) → `ui/section-nav` (active link), `ui/faq` |
| **Legal document layout** | Privacy policy and Terms of service (artifact layout, no TOC): `c-page-hero is-subtle` with `c-page-hero__copy is-center` (`t-display` title, `c-help-date` "Last updated"), then `l-container is-narrow` > `c-help-layout__main[data-creb-legal-main]` of `c-help-section` (id = slug) > `c-help-section__title t-h2` + `u-prose` body (72 between sections, 24 heading to text, help.css); after the introduction, `nav.c-help-section[data-creb-legal-toc]` holds the numbered Table of Contents (accent links). Legal directory: one section, `l-grid is-2 is-wide` of two columns (SEC filings, Terms and privacy), each `c-section-head is-single` + `c-releases is-stack` of `c-release` cards, closing `c-legal` note | — | — |
| **Timeline** | `ol.c-timeline` (4 columns, one ≤767) of `c-timeline__step` (`t-ui u-weight-medium` step + `t-body-sm u-color-tertiary` meta); rule and accent dot drawn in components.css, vertical on phones. Referral qualification | — | — |
| **Inline text link** | Any link inside running copy (`u-prose`, rich text, `c-inline-link-scope`, `c-inline-link`, `c-link`, footer legal links): 1px underline drawn as a background; hover turns the text `text/accent` and the line runs out to the right and redraws from the left (`story` duration); reduced motion keeps the colour change only | — | base.css |
| **Footer nav link** | `c-footer__link`: same language as inline links (hover `text/accent` + 1px line) but no line at rest; the line draws in from the left on hover and leaves to the right (`base` duration); reduced motion keeps the colour change only | — | components.css |
| **Referral page** | `c-page-hero is-dark` (CO Theme Dark on `surface/deep`, extra `space/96` bottom) under the Overlay header; steps section `l-section is-sm is-overlap` (top padding 0; qa_layout expects it) (pulls up `space/96` over the hero) of `c-card is-step` (centred, `shadow/card`); qualification `c-card is-deep` > `l-split` (copy · `c-timeline is-flush`); rewards `l-grid is-4` of `c-card is-rule` (top rule only, no fill) with `t-numeral-lg u-color-primary` | — | — |
| **Help article layout** | `c-help-article` (1fr / 2.6fr / 1fr, gap `space/48`; one column ≤991) used in the hero and the body: `c-help-article__main` in the centre column; `c-help-share` (sticky left rail, below the article with a top rule ≤991) > title, `c-help-share__list` of `c-iconbtn` (Facebook, X, LinkedIn, copy link: two-link chain icon, 24 grid, 2px stroke), `__status` live region. Body is rich text `c-help-article__body` (h2 serif `size/h4`, accent bullets, `.c-table` stone panel with caps accent headers) | — | `ui/share` (canonical URL, no UTM; copy announces "Link copied") |
| **Office card** | `c-office` (photo card, 3/2, 4/5 ≤767, `radius/tile`, padding `space/24` / 12 ≤767) > `c-office__img` (absolute cover) + `c-office__panel` (white, `radius/lg`, `space/24`): `t-body-sm u-color-accent u-weight-medium` city, `t-h6` name, `address.c-office__address t-body u-color-secondary`, `c-link` phone. Two-up in `l-grid is-2` | — | — |
| **Contact card** | `c-card` (white on stone) or `c-card is-subtle` (stone on white) > `t-h6` title, `t-body-sm u-color-secondary` text, `c-card__links` (column, `space/8` gap, pinned to the bottom, `space/20` above) of `c-link`s. Three-up in `l-grid is-3` | — | — |
| **Bottom bar (mobile)** | `c-bottom-bar` (≤767, fixed, white, `radius/lg` top, `shadow/bottom-bar`, safe-area padding): Secondary (ink) "Open account" + Outline "Book a call" buttons, equal width | component `CO / Layout / Bottom bar` | `ui/bottom-bar` (hidden while the hero or the footer is on screen) |
| **Bond guide popup** | `c-guide` (fixed overlay, `ink-alpha/50` scrim + `filter/backdrop` blur 6px, `display:none` in Webflow) > `__card` (2 columns 1.25fr / 1fr, 2 columns 1.45fr / 1fr so the title sits on two lines, max `modal/max` 880, media `modal/media` 440, body padding 48 / 40, `radius/xl`, `shadow/sheet`): `__close` (round 40, white), `__body` (56/48 padding; 28/22/32 ≤767) with `__form-wrap` (`t-eyebrow u-color-accent` + `__eyebrow` in Medium, `t-h3` title, `t-lead u-color-secondary` text, Webflow form `__form-block` > `__form` input group: `__input` + `c-button is-bright`, `__error`, two `t-caption u-color-tertiary __note`s) and `__done` (`__ok` tick, title, text, `c-button is-secondary` to offering documents); `__media` photo (min `modal/media` 500; on top at `modal/media-sm` 200 ≤767). ≤767 it is a bottom sheet with the input and button stacked | — | `ui/guide-popup` (`data-creb="guide-popup"`): auto-opens on the homepage only (`autoOpenPaths`), once per page view at 50% read, ≥768px; other pages open it only from `[data-creb-guide-open]`; media is the guide-book artwork `guide-popup-book.webp`; any `[data-creb-guide-open]` opens it on every size; Klaviyo Bond Guide list + PDF download + `bond_guide_download`; focus trap, Esc, overlay click, scroll lock (guide-popup.css) |

## 5. Responsive rules

- Sizes (type, space, button and FAQ metrics) are fluid tokens anchored on the artifact at 390 and 1440. **Never set a font size, padding or gap per breakpoint.** Breakpoints change layout only (columns, stacking, visibility).
- ≤991: nav becomes the drawer; split layouts stack (media below text); grids go to 2 columns.
- ≤767: 1 column; `radius/xl` → 20px; section CTAs move to the end of the section, after its cards (standing rule); bond snapshot keeps 2 columns at smaller type; stacked-card popups sit centred between title and eyebrow.
- Exception (homepage, v3.7.0): a few values exist only in a stacked layout (hero padding when the calculator stacks, product card padding, calculator spacing, rail card widths as a share of the container). They are tokens or percentages set at that layout switch, never a resize of the same element.
- ≤478: mobile bottom bar; disclaimers may wrap to 3 lines below 360px.
- No horizontal scroll at any width down to 280px; images use `aspect-ratio` + `object-fit: cover`.

## 6. Accessibility

AA contrast (§2.2 checks); visible `:focus-visible` (2px `focus/ring` outline + halo); 44×44 tap targets; skip link; landmark roles (header/nav/main/footer); accordion and menus use ARIA disclosure patterns; images have alt text (decorative = empty alt); motion respects reduced-motion; forms label every field and announce errors.

## 7. Performance

Fonts: woff2, `font-display: swap`, preload Season Sans Regular and the display serif. Images: WebP/AVIF, `srcset`, lazy below the fold, explicit width/height. One CSS file (head, render-blocking, < 60KB gz) and one deferred JS bundle (< 40KB gz). Third-party scripts stay as vendors ship them and load async.

## 8. Code and Webflow split

- **Webflow (native)**: variables, classes, components, layout, content, CMS, native interactions where they are sufficient.
- **Repo (`usmankdesign/creb-web`, ⚑ to be created)**: tag-level CSS the API can't set (body, headings, rich text, focus), tracking formula, complex behaviour (calculator, stacked cards, marquee, FAQ, filters, popups, attribution), served by jsDelivr at a pinned tag.
- **Stays inline in Webflow**: meta/verification tags, schema, GTM/GA4, Meta Pixel, Hotjar, ContentSquare, Optibase (+ anti-flicker style), Intercom — as vendors ship them.

## 9. Governance

New token or component only when an existing one can't express the need; add it here first, then in Webflow and the repo, in the same change. Version this document (semver: major = breaking token rename, minor = additions, patch = value fixes) and log changes in §12. Never edit tokens that live pages consume without checking where they are used.

## 10. Relationship to the legacy system

Nothing is migrated *into* the new system. The new system is built alongside, and pages move to it one at a time (see `docs/MIGRATION.md`). Legacy collections, classes and components are removed only after the last page using them is retired, and only after a dependency check (`query_styles`, component instance counts) shows nothing references them.

| Legacy (stays untouched until retired) | New (independent) |
|---|---|
| Base, Typography, Colors, Radius, CREB Color Primitives, CREB Color, CREB Space | CO Primitives, CO Theme, CO Typography, CO Spacing, CO Shape, CO Effects (`--_co-…`) |
| `creb-*`, `co-*`, `cn-*`, page-prefixed classes (4,823 styles) | `c-` `l-` `t-` `u-` classes |
| Top-Nav, Primary Navbar (+ noindex), Navbar New, Footer, Footer New, Page CTA, FAQs, bottom-bar … | `CO /` components |
| Inline nav and help-accordion code in site settings | `creb-web` repo modules |

## 11. Open decisions ⚑

1. Season Sans SemiBold (not licensed; 600 in artifacts maps to Medium 500).
2. Development environment and migration architecture (`docs/MIGRATION.md`).
3. Designs for Group A pages that have no artifact (see `docs/MIGRATION.md` §3).

## 12. Changelog

- 3.32.0 (28 Dec 2026, v0.47.0 + Webflow): **Guide panels** — the static Education guide's figures use existing data components, never plain text boxes:
  - **Key answer:** `c-card is-deep` (eyebrow, `t-h4` question, `t-body` answer, `t-body-sm u-color-tertiary` risk line). One per guide, first in the body.
  - **Process / comparison lanes:** `c-card` (`is-subtle`; `is-deep` for the Compound lane when two lanes are compared) > `c-rule-head` (lane name · context label) + `ol.c-timeline is-3`. Each `c-timeline__step`: `t-label u-color-accent` step label, `t-ui u-weight-medium u-color-primary` title, `t-body-sm u-color-tertiary` text. New combo `c-timeline is-3` (3 columns, one ≤767). Lanes stack in `l-grid` (one column). Never use check icons for steps in a sequence.
  - **Shares of a whole** (portfolio allocation, an illustrative split): the Allocation (large) panel: `c-rule-head` + `c-alloc is-lg` labelled segments (`data-creb-meter`) + `l-grid is-3 is-start` of `c-alloc-col` (label `c-card__meta t-body-sm u-weight-medium u-color-primary` led by `c-swatch`, as on the Bond Overview holdings cards; `t-data` name or `t-h4` figure; `t-body-sm` text). `t-overline` is not used (QA rule 4). Allocation figures and their "As of" date come from the approved Bond Overview panel; illustrative splits say so in the rule-head label and in a caption.
  - Repo CSS keeps the article body's list rhythm out of timelines.
- 3.31.0 (28 Dec 2026, v0.46.1 + Webflow): **Static Education guide** (first use `/understanding-your-investment`, John's investor explainer). A static page, not a CMS post: the Education article layout (`c-page-hero is-subtle` > `c-post-hero`, breadcrumb Education > title, `c-help-date` reads "Investor guide · N min read"; `c-post-layout` with the article column and the aside: "In this guide" TOC, `c-post-cta` "Book a call", share rail) and a plain `c-help-article__body[data-creb="article-toc"]` (not rich text) so it can hold system panels: `c-card is-subtle` callouts (eyebrow or `t-h5` title + `t-body`), `l-grid is-2` comparisons of `c-card is-subtle` + `c-checklist is-stack`, `c-spec` rows (with `c-swatch u-data-*` for portfolio categories), `c-card is-subtle` + `c-rule-head` figures, and `l-grid is-3` of `c-card is-interactive` (title `t-h6`, `t-body-sm`, `c-arrow-link`) for further reading. Panels sit `space/24` from the text around them (repo CSS). Page fine print `c-legal` closes the article column. No main-nav item; linked from FAQ heads: the lead and one `c-arrow-link u-mt-md` share a plain div in `c-faq-section__head` (link under the lead, button stays right; stacked on phones) (Home "Understand your investment", How it works "Learn how we generate your income" → `#how-we-generate-income`, Bond Overview "Explore our investment approach") and from the Education hub. Placement rule: evergreen product explainers that need compliance review are static Education guides; Help Center holds short task answers; dated topic content stays CMS posts.
- 3.30.0 (26 Dec 2026, consistency pass):
  - **Section heads:** the heading's top and the right-hand lead's top align on every page. The title column's own gap separates eyebrow and heading; never add `u-mt-*` inside `c-section-head__title` (repo CSS now zeroes it). New variant `c-section-head is-single is-center` for a centred single heading.
  - **One green:** `c-button is-bright` is retired visually; it now renders as the primary button (`action/primary`, primary hover). New CTAs use `c-button` (primary), `is-secondary` (ink) or `is-outline`. The old bright green (`action/bright`) is for status only, never for buttons.
  - **Light island:** `u-theme-light` (CO Theme base mode) lets a beige `c-card is-subtle` sit on a dark section with light-theme text.
  - **Hero:** centred heroes use `c-hero__inner is-center` + `c-hero__copy is-center` + `c-button-group is-center` (as on /ira); Bond Overview now uses it.
  - **QA (`scripts/qa_layout.py`):** fails a page when anything in a section-head title has a top margin, a heading and its side lead differ by more than 4px in ink top at 1440, or a button uses an off-system colour (popups and drawer included).
- 3.29.1 (26 Dec 2026): `c-checklist` columns are `repeat(2, minmax(0, max-content))`, so a 2x2 list wraps long items instead of overflowing on phones (site-wide fix). Deep green sections: `l-section … u-theme-dark u-surface-deep` (dark text tokens on `surface/deep`, evergreen 900); cards inside keep the dark theme's page surface. First use: Bond Overview "Your money at work".
- 3.29.0 (26 Dec 2026, homepage "Two ways to invest"): `c-plan`, a product card layout inside `c-card is-interactive` (`is-deep` for the Cash Account, `is-subtle` for the IRA). Parts: `t-eyebrow u-color-accent` product name (3.29.2: replaces `c-plan__head`/`c-plan__mark`, withdrawn), `t-h3 u-mt-sm` title, `t-body` text, `c-plan__list` (hairline top and bottom, `space/16` padding, rows `space/12` apart) of `c-plan__item` (label + `c-plan__icon` 24px, text/secondary), `c-plan__foot` (pushed to the card bottom) with `c-plan__rate` (`t-numeral-lg u-color-accent` + `t-body-sm`) and a decorative `c-iconbtn` arrow. The whole card is the link. Tokens only, no repo CSS.
- 3.28.1 (26 Dec 2026): `c-holdings__foot` withdrawn. Fine print under a section's content is always `c-legal t-fine u-color-fine` (centred, measure-capped), never a one-off wrapper; a section's text action goes in its head (lead) or as `c-arrow-link` in the copy, never beside fine print. `scripts/qa_layout.py` now fails a page that has section-level fine print without `c-legal`, or a `c-arrow-link` whose type differs from the page's first one.
- 3.28.0 (26 Dec 2026, Bond Overview v2 refinements): `c-photo-frame__card` returns as a shipped element: a `c-mock is-pad` panel inside `c-photo-frame`, absolute at `space/24` from left, right and bottom (`space/12` ≤767, no max-width there), `shadow/sheet`; the framed photo crops 4:5 on phones so the photo shows above the panel. First use: the "Why fixed income?" checklist (`c-mock__bar-head` + `c-checklist is-stack`). A section-head lead may carry an action: `div.c-section-head__lead.t-intro.is-offset` > `p.c-section-head__sub` + `c-arrow-link u-mt-md`. Hero leads that should run two lines use `u-max-text` (container/text) instead of `u-max-lead`.
- 3.27.0 (26 Dec 2026, Bond Overview v2 "What we invest in"): `c-photo-frame__card` from 3.26.0 is withdrawn (never shipped). New card variant `c-card is-media`: padding 0, photo on top (`c-card__media` > `c-card__img`, 16:9, cover), with `c-card__content` (`space/24`, `space/20` ≤767) holding the title, a `c-card__meta` label led by a `c-swatch u-data-*`, and body text. `c-card__stat` is a white chip over the photo's top-left (`space/16` inset, `radius/sm`, `shadow/card`, `t-data` figure with its series swatch). The section pairs a `c-card` allocation panel (`c-rule-head` + `c-alloc is-lg` with `is-labelled` segments) with `l-grid is-3 c-holdings` of media cards. `c-holdings` goes to one column of horizontal cards (photo 42%) at ≤991 and stacked cards at ≤767; `c-holdings__foot` puts the fine print and the arrow link on one row (stacked at ≤991). Tokens only.
- 3.26.0 (26 Dec 2026, Bond Overview v2 prototype): new element `c-photo-frame__card` (a `c-mock is-pad` app panel floating over the bottom-left of a `c-photo-frame`, inset `space/24`, max `mock/max`, `shadow/sheet`; ≤767 inset `space/12`, full width, and the framed photo crops 4:5 so the photo stays visible above the card). Used for the "What we invest in" allocation panel (`c-mock__bar-head`, `c-alloc` with `u-data-*` segments, `c-alloc-legend` with `c-swatch` + percentage). Otherwise v2 reuses existing components (the v1 Bond page hero with `c-hero__art`, `c-facts`, the v1 track record (`c-rule-head` + `l-grid is-4` of `c-kpi`), `c-subnav`, `c-card` with `c-way__icon`, `l-split`, `c-alloc`, `c-spec is-grid`, `c-checklist`, `c-card is-deep`, `c-card is-interactive`, `c-faq`, `c-join__card`, `c-legal`).
- 3.25.1 (24 Dec 2026, Webflow only): new `c-chip is-tag is-lg` (grey tag, `space/8` × `space/16`, same text size) for the end-of-article topic links; card tags keep `c-chip is-tag`.
- 3.25.0 (24 Dec 2026, v0.43.0 + Webflow): Education responsive pass. Three-card rows (hub rows, trending, stages, related) swipe as rails on tablets too (`c-blog-grid c-help-popular` medium: 44% columns) so no row ends with an orphan card; featured posts and the topic slider panel stay two-column on tablets and stack on phones. Article rich text: `ui/rich-text-clean` also unwraps dead `#` links and moves migrated tables into the CO `.c-table` panel (old inline colours removed); h3/h4 to content `space/12`, h4 in text font medium, ordered-list markers accent, figures `space/24` apart. End-of-article topics use `c-chip is-link` (tap size); Related content heading `t-h3`. View all gets a 40px touch area. All post bylines read "CREB".
- 3.24.1 (24 Dec 2026, v0.42.3): Education list sections (hub rows, featured, trending, CTA; topic featured and list) sit `3/4 × section/y-sm` apart on same-background edges, so rows are `section/y-md` apart; colour-band edges unchanged. *View all* sits on the heading baseline. `qa_layout.py` knows this rhythm.
- 3.24.0 (24 Dec 2026, v0.42.0): new module `ui/rich-text-clean` removes blank spacer paragraphs (`&zwj;`, `&nbsp;`) from article rich text; article h2 to content `space/24`.
- 3.23.0 (24 Dec 2026, v0.41.0 + Webflow): new token `container/article` (760px) caps the Education article column. Article hero breadcrumb aligns with the image top. Reading time after a date gets `space/6`. Card grid rows `space/64` apart. Hub and topic titles use `size/h2`. Author pictures on every post use the CO mark avatar (asset `co-author-avatar.png`).
- 3.22.0 (24 Dec 2026, v0.40.0 + Webflow): Education refinements. Reading time carries a clock icon (`[data-creb-read]`). Card titles `leading/subhead` + `tracking/serif-sm`; feature, slider and article hero titles `leading/h4` + `tracking/h4`; hero title `t-h2`, sub `t-body`. All blog images `radius/md`. Article body fills its column; h2 `space/32` above, `space/16` below. List headings `t-h3` (QA exception for `edu_row_*`, `edu_trending`, `edu_topic_list`). View all = `c-demo__back is-next`. Topic slider uses the homepage rail arrows. Share widget = help share rail ("Share this article"); aside labels uppercase. New module `ui/menu-dismiss`. No new tokens.
- 3.21.1 (24 Dec 2026, v0.39.1, docs only): Education CMS built in Webflow staging. Blog Topics gains *Posts* (multi-reference to Blog Posts) because collection-list filters cannot be saved on the Blog Topics template; topic pages read the current topic's *Posts*. Reading time now stores the full label ("8 min read"). Eyebrows on article and topic pages use `t-eyebrow u-color-accent` (one eyebrow style).
- 3.21.0 (24 Dec 2026, v0.39.0 + Webflow): **Education** pages (§4): hub, topic and article templates built on the new classes `c-edu-head*`, `c-menu*`, `c-blog-card*`, `c-blog-grid`, `c-post-feature*` (`is-panel`), `c-post-slider*`, `c-count`, `c-edu-cta`, `c-post-hero*`, `c-post-layout*`, `c-post-aside`, `c-post-toc`, `c-post-cta`, `c-post-share`, `c-post-bio`, `c-post-topics`, chip combos `is-tag` / `is-link` / `is-filter`, `c-chips is-center`. New module `ui/article-toc`; `ui/help-toc` labels heading targets by their text; `ui/blog-filter` fills `[data-creb-count]`. `c-release__title t-h6` uses `leading/subhead` (two-line titles). No new tokens.
- 3.20.7 (23 Dec 2026, v0.38.5 + Webflow): Benefit stack supports 5–6 cards (`nth-child(5|6)` offsets). How it works: five stacked cards with the approved copy; `c-benefit__cols` sizes columns to their count (auto-flow) and stacks on phones. How it works hero: signup form removed; one `c-button` "Open an account" in `c-hero__ctas is-page` + `c-hero__note is-page` (both stay visible below desktop).
- 3.20.8 (24 Dec 2026, Webflow only): **Help article disclaimer** `c-help-disclaimer t-caption u-color-tertiary` after the article body (`space/48` above, `space/40` ≤767, max `container/text`), bound to the new Help Articles field *Disclaimer* (plain text, approved sentences only: rate, withdrawals, investment risk, tax, legal, SEC); the italic disclaimer lines moved out of the rich text. Empty field renders nothing. **Logo bar** `c-press__marquee is-spaced` (`space/40`, `space/28` ≤767) on the demo-style logo bars (How it works, See a demo). **Contact page**: *How can we help?* = `c-help-group` (heading + Help Center link left, `c-help-topics` of four `c-help-topic` links right); *Get in touch* = `l-section is-sm u-surface-subtle` + `l-split` (eyebrow, h2, lead, `t-h3` phone `c-link`, hours, `c-button` Book a 15-minute call; `c-photo is-end`).
- 3.20.6 (23 Dec 2026, Webflow only): How it works: "How your bonds earn 8.50%" rebuilt on the homepage stacked-cards pattern (`c-benefits` + four `c-benefit` cards: photo, stone + `c-notice`, photo split cols, light + `c-notice`); partner logo bar uses `c-press is-demo` (eyebrow title, faded marquee inside the container) like See a Demo.
- 3.20.5 (23 Dec 2026, v0.38.4 + Webflow): Help search result hover = title `action/primary` + underline, no fill. `c-subnav__link` desktop size `size/ui-md` (16px). Resources menu: col 1 Education, Support, See a demo, Reviews; col 2 Press, Careers as titles only. Drawer order matches.
- 3.20.4 (23 Dec 2026, v0.38.3): `c-help-search__head` (results heading line: `size/body-sm`, `weight/medium`, `text/tertiary`). Open state: `data-creb-search-open` on the hero section and `<html>` unclips the hero and lowers the sticky section nav under the list.
- 3.20.3 (23 Dec 2026, Webflow only): Drawer sub-screens: `c-drawer__subtitle` `size/menu` + `weight/medium`, `c-drawer__subdesc` `size/ui-sm`, `c-drawer__group`, `c-drawer__label` and `c-drawer__title` `weight/medium`.
- 3.20.2 (23 Dec 2026, v0.38.2): Tour phone layout (`.c-tour.is-scroll`, below 768px in interactive phone view): fixed bar and step card, phone at full width in a scrolling stage, highlight auto-scrolled into view; voice-over and progress ring fixed above the card. Text fields in the tour use `size/ui-md` (16px) below 992px to stop iOS zoom. No new tokens.
- 3.20.1 (23 Dec 2026, v0.38.1): `c-demo-card__title` (combo on `t-h4 u-color-primary`, font-size `size/title-sm`) for the See a Demo card titles. `c-vlib__head` on phones: font-size midway between `size/h2` and `size/h3`. `c-launch` on phones: 44px round ring, no label. No new tokens.
- 3.20.0 (23 Dec 2026, v0.38.0): Header actions are now Log in (text link, `c-header__login`), See a demo (outline button, new `c-header__demo`, hidden below desktop) and Open account (`c-header__cta`). Drawer mirrors it: Open an account (`c-drawer__cta`), See a demo (outline, new `c-drawer__demo`), Log in (text, `c-drawer__login`). Resources menu and drawer screen list See a demo. Stacked `c-demo-card is-row` (medium and down) shows its copy above the image. No new tokens.
- 3.19.0 (23 Dec 2026, v0.37.0): New token `mask/fade-x` (horizontal edge fade); `c-press is-demo` marquee fades at both ends. Marquee repeats a short logo set until it covers the bar, so it never runs empty. `c-play` (`__svg`, `__ring`, `__disc`, `__icon`): video play button, Ramp pattern; hover in `demo.css`.
- 3.18.0 (23 Dec 2026, v0.36.0): See a demo pages from the Ramp pattern (`/see-a-demo`, `/see-a-demo/library`, `/explore-platform`). Components: `c-demo` (`__back`, `__title`, `__grid`), `c-demo-card` (`is-call`, `is-row`; `__copy`, `__body`, `__text`, `__media`, `__photo`), `c-demo-thumb` (`__img`), `c-press is-demo` (press strip sized for the demo pages), `c-support__list is-demo` / `is-vcta` (support rows on the demo cards), `c-demo.c-vlib` + `c-vlib__head`, `c-vhead` (`__inner`, `__logo`, `__logo-img`: logo left, one CTA right), `c-vfeature` (`__copy`, `__title`, `__text`, `__actions`), `c-vthumb` (`__img`), `c-vgrid` (`__item`), `c-vitem` (`__meta`, `__title`, `__text`), `c-vcta` (`__copy`, `__text`, `__media`, `__img`, dark green via `u-theme-dark`), `c-timemeta` + `c-clock` (clock icon before a duration), `c-tour-mount` (`__logo`: the `data-creb="tour"` mount on /explore-platform), `c-gate` (`__trust`, `__title`, `__text`, `__block` (Webflow Form block, form "Platform tour"), `__form`, `__input`, `__error`, `__btn`, `__fine`: the tour's email screen, `data-tour-gate`, hidden until the module shows it). Runtime-built (repo CSS only): `c-vmodal` (video pop-up), `c-video-player`, and the tour UI (`c-tour*`, `c-tip`, `c-panel-tour`, `c-flow`, `c-launch`, `c-tabs`, `c-icon-seg`, `c-bar-link`, `c-voice-btn`, `c-chapters`). Modules `demo/video-library`, `demo/tour`; util `video` (Wistia). No new tokens.
- 3.17.0 (21 Dec 2026, v0.21.0): every rail puts its arrow bar above the cards (Customer stories pattern, new combo `c-rail-bar is-top`) and its CTA under the cards, centred; rail arrows hover with an ink border, no fill; `tracking/text` loosened to `calc(.36px - .02em)`.
- 3.16.0 (21 Dec 2026, v0.20.0): token `size/page-hero` for split page hero titles (fits the copy column at every desktop width). How it works moves to `/how-it-works` with the Light header. Guide popup submit spacing by margin, not flex gap.
- 3.15.1 (21 Dec 2026, v0.19.1): square icon buttons (`c-faq__icon`, `c-iconbtn`) hover with an ink border only; FAQ answers max 40% wide on desktop; guide popup auto-opens on the homepage only, shows the guide-book artwork, and its submit button sits with an even inset.
- 3.15.0 (21 Dec 2026, v0.19.0): How it works page components: `c-page-hero`, `c-signup`, `c-video`, `l-rail`, `c-earn`, `c-feature`, `c-way(s)`, `c-support`, `c-chat`; utilities `u-text-center`, `u-show-mobile`. Tokens `hero/split-pt`, `form/max`, `rail/card`, `video/play-w`, `feature/py`, `feature/px`, `chat/w`. Module `forms/signup-form`.
- 3.14.1 (21 Dec 2026, v0.18.1): `tracking/text` tightened to `calc(.32px - .025em)` site-wide. Medium weight for header utility links (Investor Relations, Newsroom) and the language button, and for team role lines on the bond page.
- 3.14.0 (21 Dec 2026, v0.18.0): footer rebuilt from the Terms of Service v3 artifact (stripe band, CO mark, five 170px columns, badges as images, note, disclosures block with caps title, bottom block); `footer/pt` 64–72, `footer/mid-mt` 56, `footer/mid-pb` 28, `footer/mid-gap` 24–39, `footer/social-gap` 14, `footer/logo-w` 76; new `footer/logo-col`, `footer/col-w`, `footer/app-w`, `footer/band-h`, `button/h-xs` 34. Eyebrows and FAQ questions medium. Square icon buttons (`c-faq__icon`, `c-iconbtn`, like `c-rail-bar__btn`) share one look (`faq/icon`, `border/control`, `radius/xs`) and one hover (ink fill, white icon). Bond subnav CTA: black, 34px, 13px. Bond FAQ keeps its bottom padding (no `is-flush-b` when the footer follows). Home steps section gets an eyebrow.
- 3.13.0 (21 Dec 2026, v0.17.0): Bond overview page (`/bonds-overview`, Group A) built from the master system. New type role `t-data` (serif `size/data`), utilities `u-weight-medium` and `u-data-1…4`, and the components above from Bond page hero to Endnotes (`c-ref`, `c-subnav`, `c-doc`, `c-panel`, `c-rule-head`, `c-spec`, `c-textlink`, `c-bars`, `c-alloc is-lg`, `c-donut`, `c-legend`, `c-logo-wall`, `c-loan`, `c-stack`, `c-callout`, `c-numbered`, `c-kpi`, `c-leader`, `c-monogram`, `c-doclist`, `c-iconbtn`, `c-risk`, `c-endnotes`). Reused: `c-hero`, `c-facts` (+ `is-subtle`), `c-card is-subtle`, `c-button`, `c-button-group`, `l-grid`, FAQ, header, footer, bottom bar, guide popup. Modules `ui/meter` and `ui/section-nav`; `styles/bond.css`. No new tokens.
- 3.12.0 (20 Dec 2026, v0.16.0): Class architecture cleanup. Added the "How classes are chosen" rule (§3). New shared classes: `t-h6`, `t-overline`, `u-mt-xs/sm/md/lg`, `u-max-text/narrow/lead`, `l-section is-md / is-lg / is-flush-b / is-joined`, `l-grid is-3 is-start` (+ list reset on `l-grid`), `c-button-group` (`is-center`), `c-stars` family, `c-person` (`is-center`, `is-push`), `c-person__who`, `c-avatar` (`is-lg`). Testimonials and Home text now use `t-*` + `u-color-*`; 54 page-specific classes deleted (testimonials 37, home 17); component classes that keep structure (`c-product__title`, `c-how-card__text`, `c-contact__text`, `c-legal` …) no longer carry typography. Fixed cross-kind bindings: `c-product__cta` margin was bound to `nav/pad-x` (it moved when the header gutter changed), `c-legal` margin to `radius/xl`, `c-section-head__title.is-spaced` padding to `size/eyebrow`, `c-hero__ctas` margin to `button/h-sm`. Values snapped to the scale (≤4px): hero title→eyebrow 18→14, review title top 16→14, hero/CTA groups 28→24, `c-step__text` loses its 95% measure, `text/date` → `text/tertiary`.

- 3.11.2 (20 Dec 2026): nav logo back to 32 / 40 (≥1280); the smaller logo was meant for the footer: `footer/logo-w` 288 → 220px.
- 3.11.1 (20 Dec 2026): smaller desktop nav logo, `nav/logo-h` 32 / 40 (≥1280) → 30px (reverted in 3.11.2).
- 3.11.0 (20 Dec 2026): site chrome margins from Homepage v3.2. New `chrome/max` 1600px, `chrome/gutter` 32px, `chrome/gutter-sm` 20px. Header (`nav/pad-x`) and Footer (`l-container is-chrome`) share one rule: 32px from the edge inside a 1600px frame (so 192px each side at 1920), 32px on tablet, 20px ≤767. Replaces the header's 32/76/60/40/20 steps and the footer's 1440 container.
- 3.10.1 (20 Dec 2026): footer a little tighter: `footer/pt` 56–96 → 48–72px, bottom padding 56 → 40px (120px ≤767 unchanged, it clears the bottom bar). Header Light variant: top bar white.
- 3.10.0 (20 Dec 2026): Compound Season Sans Medium. New `weight/medium` 500 and the rule for where it goes (§2.3). Header gets a **Light** variant (CO Theme Light; top bar white, bar on `surface/subtle`, logo inked with `filter: brightness(0)`, borderless Log in); the original is now the **Dark** variant; hovers in components.css read theme roles so both work. Bond guide popup built on the system (§4) with new sizes `modal/max`, `modal/media`, `modal/media-sm`.
- 3.9.0 (20 Dec 2026): Testimonials consolidated onto the shared system. The 55 page-only `stories/*` sizes and `container/stories-inner` were removed; the page now uses the shared type scale, `space/*`, `stack/*`, `grid/gap`, `container/*` and 11 reusable tokens (`section/y-md`, `hero/page-pt`, `hero/page-pb`, `collage/unit`, `container/wide`, `icon/laurel`, `card/video-h`, `card/pad`, `card/pad-lg`, `avatar/md`, `size/quote-lg`). The `l-container is-stories` combo is gone (plain `l-container`).
- 3.8.0 (20 Dec 2026): Testimonials page (customer stories). 68 new tokens: primitives `evergreen-alpha/18`, `evergreen-alpha/30`, `slate/530`; theme roles `text/rating-ink`, `text/star-empty`, `border/rating`, `text/note`, `text/date`, `action/bright`, `action/bright-hover`; `radius/card` 12px; effects `duration/zoom`, `mask/vignette`; 54 fluid `stories/*` and `container/stories-inner` sizes taken from the artifact's own clamps (existing tokens reused where they match at every width). New components §4: Stories hero, Ratings strip, Page head, Video story card, Pull quote, Review card (wall), Join CTA, Load more; `c-button is-bright`.
- 3.7.1 (20 Dec 2026): `section-head/mb` 32–48px and `faq/head-mb` 16–32px (390 → 1440): tighter head-to-content gap on every section.
- 3.7.0 (20 Dec 2026): Homepage. 211 new tokens: primitives for the artifact's greys, alphas, gold, mint and stripe green; theme roles (`surface/glass*`, `surface/notice*`, `surface/pill`, `surface/range-fill`, `surface/benefit`, `text/hero-sub`, `text/muted`, `text/stat`, `text/meta`, `text/star`, `text/rating`, `text/calc-fine`, `border/hairline`, `border/mock`, `border/rail`, `border/glass`, `border/benefit`, `data/series-1…3`, `data/copper`, `data/stripe`, `data/pill-icon`); fixed sizes (`space/1, 3, 5, 7, 9, 15, 22`, `icon/*`, `size/tag, meta, meta-lg, caption-lg, amount`, `radius/2xs, 3xs, sm, mock, mock-row`); effects (`shadow/card, notice, ring-sm, chart-dot, tab, text-photo`, `gradient/photo-shade`, `filter/glass`); and 116 fluid component tokens sampled from the artifact at 360–1920 (`section/y-lg`, `leading/h2-fluid`, `hero/*`, `calc/*`, `facts/*`, `product/*`, `snapshot/*`, `press/*`, `benefit(s)/*`, `notice/*`, `how/*`, `mock/*`, `step/*`, `review(s)/*`, `faq/head-*`, `contact/*`, `size/figure, title-lg, title-sm, title-xs, data, quote, contact, …`). `t-h2` line height and `c-section-head__title` gap are now fluid (1.05 → 1.08 and 16 → 18, as in the artifact).

- 3.6.0 (20 Dec 2026): Header rebuilt to match the live site's nav 1:1 (structure, links, mega panels, language menu, drawer sub-screens) on CO tokens. New collection CO Nav: stepped values on the live site's breakpoints (992–1279 / ≥1280 / ≤991 / ≤767 / ≤479) and nav constants; Webflow applies the ≤991/≤767/≤479 modes, the ≥1280 step comes from repo CSS (no 1280 breakpoint on the dev site). Removed `size/nav`, `header/bar`, `logo/w`, `nav/link-x`, `nav/cta-x`, `drawer/w`, `drawer/link-y`; new effects `duration/nav-line`, `duration/nav-screen`, `shadow/nav-panel`, `shadow/nav-menu`. The header is now in normal flow (as on the live site), not absolute over the hero.
- 3.5.0 (20 Dec 2026): Header, Nav drawer, Footer and Bottom bar built as CO / Layout components from measured artifact values; new tokens `size/nav, ui-md, ui-sm, menu, micro`, `header/bar`, `logo/w`, `nav/link-x`, `nav/cta-x`, `footer/*`, `drawer/*`, `radius/badge`, theme `text/utility`, `border/emphasis`, effects `duration/drawer`, `shadow/drawer`, `shadow/bottom-bar`. Rule: every page uses this system; page artifacts are matched in layout and content, sizes come from the shared fluid tokens.
- 3.4.0 (20 Dec 2026): fluid-first. Every size token is one expression, exact on the artifact at 390 and 1440 and following its rule outside; stepped `-mobile`, `-md`, `-sm` size tokens and `button/h-compact` removed; new `button/px`, `button/gap`, `faq/py`, `faq/gap`, `faq/icon`, `faq/answer-pr`; breakpoints now carry layout only.
- 3.3.0 (20 Dec 2026): tokens refit to measured artifact values (see FIDELITY.md); new `t-intro`, `t-subhead`; fidelity contract (identical at 1920/1440/1280/1024/768/390/360).
- 3.2.0 (20 Dec 2026): system named CO: collections and CSS names `DS` → `CO` (`--_ds-` → `--_co-`), component folders `CO / …`; class prefixes unchanged (see §3 Naming).
- 3.1.0 (20 Dec 2026): first components built in Webflow (Button, Text link, Section head, Card, Stats strip, FAQ, CTA band); Button, Section head, Stat and FAQ item are Webflow components with props; on-dark variants dropped in favour of the Dark theme mode; `t-` classes reset margins.
- 3.0.0 (20 Dec 2026): variables reorganised into scoped collections with modes (Theme Light/Dark, Shape Desktop/Mobile); CSS names now `--_co-<collection>---<token>`; `u-theme-inverse` renamed `u-theme-dark`; `radius/xl-mobile` replaced by the Shape Mobile mode. Season Sans at 400 only.
- 2.1.0 (18 Dec 2026): Sanomat Web confirmed as the display serif (licensed); serif numeral rule.

- 2.0.0-draft (18 Dec 2026, later): independent namespace (`ds/` variables, `c- l- t- u-` classes), no reuse of legacy variables, classes or components.
- 2.0.0-draft (18 Dec 2026): unified spec from Group A measurements; Season Sans; CREB Type and CREB Effects collections; action green #37845e (AA-corrected from #38855f); one section rhythm; container rule; component inventory; migration map.

### IRA additions (2026-12-21)
| Piece | Classes | Notes |
|---|---|---|
| Inset feature card | `c-feature is-bleed` > `c-feature__media is-bleed` (img `c-feature__img is-bleed`) + `c-feature__copy is-pad` | Image inset 16px (12px phone) with radius/lg corners, same as the support card; cover fit; stacks at medium. |
| Photo tag | `c-photo-tag` | "Illustrative imagery" label, bottom-right of a positioned media box. Dark mode. |
| Photo frame + overlay | `c-photo-frame` > `c-photo` + `c-photo-frame__over` | Bottom gradient overlay for a caption and app badges (reuses `c-footer__apps`). Dark mode. |
| Step figures | `c-numbered__row has-fig` + `c-numbered__fig` | Third column with value and caption, right-aligned. |
| Support, copy first | `c-support__copy is-start` | Copy left, media right. |
| Chips | `ul.c-chips` > `li.c-chip` (+ `svg.c-chip__icon`) | Pill tags on a light surface. |
| Offer inside a band | `c-feature is-bleed is-follow` | Offer card sits inside the section above it (IRA: beige path-cards band). 80px / 56px top gap. |
| Header, Overlay variant | Header component variant "Overlay" | Use on photo heroes (`c-hero is-photo`). Main nav goes transparent over the photo; the utility top bar stays solid beige (surface/subtle, light mode); `c-hero.is-photo` pads its top by `header/h` (124) and `header/h-mobile` (72) at tablet and below. Every other page keeps the solid header. |

- 3.18.0 (21 Dec 2026, v0.22.0): Spacing edge rule (`is-edge-t` / `is-edge-b`) and facts-strip colour rule; Release card, light Contact card, Header Overlay variant (transparent nav, beige top bar, `c-hero.is-photo` pads by `header/h`); `c-feature is-bleed` image inset 16 / 12 with `radius/lg`; `is-follow` puts an offer card inside the band above; Newsroom and press release template.
- 3.19.0 (21 Dec 2026): Contact Us page. Stone page hero (`c-page-hero is-subtle` + `__bg`), Office card (`c-office`), Contact card links (`c-card__links`); `l-section is-sm is-edge-t is-edge-b` chain for white sections between stone neighbours.
- 3.21.0 (21 Dec 2026, v0.23.0): Help Center (`/help`, `/help-topic/{slug}`, `/help/{slug}`). New components above (breadcrumb, help search, tabs, popular card, topic group/card, topic layout + TOC, article layout + share). Reused: stone page hero, section nav, video card, FAQ, arrow link, icon button, edge sections. New modules `ui/help-search`, `ui/help-toc`, `ui/share`, `ui/href-override`; `styles/help.css`. No new tokens. All text CTAs (`c-link`, `c-text-link`) are `weight/medium`; card copy on Contact is `t-body`.
- 3.20.0 (21 Dec 2026): Edge padding is now `section/y-md` (96 / 56), not 2 × `section/y-sm`, matching the artifacts; applies on every page that uses `is-edge-t` / `is-edge-b`. Header **Overlay Light** variant: transparent top bar and nav over a light hero, light-mode (dark) text; use it with `c-page-hero is-subtle`. Header **Overlay** stays for dark photo heroes. (0.31.0: Overlay Light has a solid `surface/subtle` bar; Overlay has a black top bar like Dark.)

## Type roles that must not vary (rule, 21 Dec 2026)

- **Eyebrow**: every small label above a hero, section, card or panel title is `t-eyebrow u-color-accent` (sentence case, medium, accent; dark sections recolour it through the theme). `t-overline` (all caps) is retired as an eyebrow; it stays only for the sign-up "or" divider. Add `u-text-center` when the heading is centred. Never `t-ui`, `t-label` or an uncoloured `t-eyebrow` as an eyebrow.
- **Mobile one-line titles**: at ≤767 `c-product__title` is capped to (content width ÷ 11.4) so the homepage "What is CREB" title sits on one line; `c-snapshot__title` uses `size/title-sm` × 1.2 on mobile.
- **Section heading**: every section-level `h2` is `t-h2` (component classes may sit beside it, e.g. `c-product__title t-h2`). Card and group titles are `h3` with `t-h3`–`t-h6`; the closing CTA title is `t-display`.
- `scripts/qa_layout.py` fails a page that breaks either rule.
