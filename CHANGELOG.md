# Changelog

All notable changes to creb-web. Semver: major = renamed/removed tokens, minor = new tokens or modules, patch = fixes.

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
