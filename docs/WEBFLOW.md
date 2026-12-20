# Webflow implementation guide

How the design system in `DESIGN-SYSTEM.md` is built in Webflow. Environment and cutover: `MIGRATION.md`.

## 1. Variables

**Built on CREB II (site `6b2790e4b0b917cbaa455535`, crebonds.webflow.io) on 2026-12-20.**

All 156 variables live in the site's **default collection** ("Base collection") with two modes, **Base mode** and **Inverse** (`mode-0ef8f0fe-f1fc-876c-2888-4b66cc156900`). Every variable is named `ds/<token>`, so its CSS name is exactly `--ds--…`, the same name the repo's `tokens.css` uses as a fallback. A separate collection would not work: Webflow prefixes its CSS names (`--_ds-1-·-primitives---ds--ink--950`).

| Group (tokens.json) | Count | Notes |
|---|---|---|
| Primitives | 42 colours | static values |
| Color | 23 colours | each aliases a primitive; 19 have an Inverse value |
| Type | 43 | families, weights, leading (Number), sizes and tracking (Size; `custom_value` for clamp/max) |
| Space | 41 | spacing, section rhythm, containers, gutter, stacks, header, button |
| Effects | 7 radii | durations, shadows and easings stay in repo CSS (no Webflow type) |

Build order: primitives → semantic (alias) → Inverse values → type → space → radii. Legacy variables and classes are never edited.

**Leftovers to delete by hand** (the API cannot delete collections): empty collections `DS 1 · Primitives`, `DS 2 · Color`, `DS 3 · Type`, `DS 4 · Space`, `DS 5 · Effects`, `ds-test`. Variables panel › collection menu › Delete.

**Webflow quirks found**: `row-gap`/`column-gap` cannot bind a variable; use `grid-row-gap`/`grid-column-gap` (Webflow emits them as `row-gap`/`column-gap`). Size variables reject `ms`.

## 2. Global styles

- Body tag style: family/text, size/body, leading/body, text/primary, surface/page (API can set Body; headings and rich text come from repo `base.css`).
- Fonts (done 2026-12-20): `Sanomat Web` 400 and `Compound Season Sans` 400, both woff2, `font-display: swap`. ⚑ Season Sans Medium 500 / SemiBold 600 still to upload; the family name must stay exactly `Compound Season Sans`.
- Site custom code: `webflow/dev-site-code.html` (noindex, creb.min.css, creb-page.min.js @v0.3.0).

## 3. Classes

Namespaces `c- l- t- u-`, variables `ds/…`; modifiers as combo `is-*` (see spec §3). Build order: layout → type → colour utilities → components. Every property binds a variable; no raw values except where the spec says (shadows, easings).

## 4. Components

Build as Webflow components with props: Top bar, Header [Theme], Footer, Button (via classes, not component), Section head, Hero [Media, KPI], Stats strip, Card, Stacked cards, Calculator, FAQ, Review card, Video story card, Blog card, Press row, Person card, Office card, CTA band, Fine print, Bottom bar, Bond guide popup.

Behaviour is attached with `data-creb` / `data-*` custom attributes (Element settings › Custom attributes), never by class.

## 5. Pages

Phase A only: the Group A pages and CMS templates listed in `MIGRATION.md` §3. Group B is out of scope until explicitly authorized.

Each page: build from components → compare side by side with its artifact at 1440 and 390 → fix through tokens/components (never page overrides) → QA checklist (§6).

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
