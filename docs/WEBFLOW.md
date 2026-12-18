# Webflow implementation guide

How the design system in `DESIGN-SYSTEM.md` is built in Webflow. Environment and cutover: `MIGRATION.md`.

## 1. Variables

Five **new** collections, created from `tokens/tokens.json` in this order (aliases need their targets first). Every variable is named `ds/<token>`, so its CSS name is `--ds--…`. Legacy collections are never edited.

1. **DS 1 · Primitives** — colours.
2. **DS 2 · Color** — modes Base + Inverse; every value aliases a primitive.
3. **DS 3 · Type** — families, weights, leading (Number), sizes and tracking (Size, `custom_value` for clamp/max).
4. **DS 4 · Space** — spacing, section rhythm, containers, gutter, stacks, header and button sizes.
5. **DS 5 · Effects** — radius and durations. Shadows and easings stay in classes and repo CSS (Webflow has no variable type for them).

## 2. Global styles

- Body tag style: family/text, size/body, leading/body, text/primary, surface/page (API can set Body; headings and rich text come from repo `base.css`).
- Fonts: upload Compound Season Sans (+ Medium/SemiBold when supplied) and the display serif in Site settings › Fonts.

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
