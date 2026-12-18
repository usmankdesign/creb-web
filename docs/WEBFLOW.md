# Webflow implementation guide

How the design system in `DESIGN-SYSTEM.md` is built in Webflow. Site: CREB (`69f689c731bd4a7b8ba2411c`) or ⚑ its duplicate "CREB v2".

## 1. Variables

Collections (create or refine, in this order — aliases need their targets first):

1. **CREB Color Primitives** — refine existing values to `tokens.json` (add slate, stone, evergreen 850/800, green 700/650/600/400/100, data, alpha steps). Existing names that differ are renamed, not duplicated.
2. **CREB Color** (Base + Inverse) — semantic aliases per `tokens.json`; add `text/fine`, `surface/deep`, `border/divider` where missing.
3. **CREB Type** (new) — families, weights, leading (Number), sizes and tracking (Size, `custom_value` for clamp/max expressions).
4. **CREB Space** — refine to `tokens.json` (section/y, hero/top, container/max, gutter, stack, header, button).
5. **CREB Effects** (new) — radius, duration (Size). Shadows and easings stay in classes/repo CSS (Webflow has no variable type for them).

CSS names follow Webflow's rule (`--group--name`), the same names `tokens.css` emits as fallbacks.

Legacy collections (Base, Typography, Colors, Radius) are retired only after `query_styles` shows no class still binds them.

## 2. Global styles

- Body tag style: family/text, size/body, leading/body, text/primary, surface/page (API can set Body; headings and rich text come from repo `base.css`).
- Fonts: upload Compound Season Sans (+ Medium/SemiBold when supplied) and the display serif in Site settings › Fonts.

## 3. Classes

Namespace `creb-`; modifiers as combo `is-*` (see spec §3). Build order: layout → type → colour utilities → components. Every property binds a variable; no raw values except where the spec says (shadows, easings).

## 4. Components

Build as Webflow components with props: Top bar, Header [Theme], Footer, Button (via classes, not component), Section head, Hero [Media, KPI], Stats strip, Card, Stacked cards, Calculator, FAQ, Review card, Video story card, Blog card, Press row, Person card, Office card, CTA band, Fine print, Bottom bar, Bond guide popup.

Behaviour is attached with `data-creb` custom attributes (Element settings › Custom attributes), never by class.

## 5. Pages

Wave 1 (Group A): Home, About, Contact, Customers, Press, Blog.
Wave 2 (Group B, re-skinned): Bond Overview, How It Works, IRA, Help Center + Help Topic/Article templates (CMS), Legal Directory, Referral, Terms, Privacy.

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
