# Fidelity: Webflow pages must match the artifacts

The approved artifacts (claude.ai "CREB homepage revamp" and its About, Contact, Customers, Press and Blog pages) are the visual source of truth. Every CO component and every rebuilt page is checked against them by measurement, not by eye.

## Contract

- **Identical at the test widths**: 1920, 1440, 1280, 1024, 768, 390, 360. "Identical" means the same computed font size, line height, letter spacing, colour, padding, margin, gap, border, radius and box size (±0.5px for sub-pixel rounding).
- **Between breakpoints**: within 2px. The artifact CSS uses ten breakpoints (359, 560, 640, 760, 767, 860, 900, 1000, 1023, 1100); Webflow has 991 / 767 / 479. In the narrow windows where they differ (for example 992–1023px), sizes can be off by up to 2px. This is a platform limit, not a design change.
- **Two intentional differences**, both later decisions that the artifact predates:
  1. Display serif is **Sanomat Web** (the artifact still renders Compound Arizona). Same sizes, leading and tracking.
  2. Season Sans is used at **400 only** (the artifact uses 500 for buttons and eyebrows).
  The action green is the AA-corrected `#37845e` (artifact `#38855f`, 1 step brighter; not visible).

## How it is checked

1. `scripts/fidelity/measure_artifact.py <artifact.html> <out.json> 1440,1059,768,393` renders the artifact in headless Chrome and records computed styles per component (selectors at the top of the file).
2. `scripts/fidelity/sweep_type.py <artifact.html>` sweeps 18 widths to recover how type and gutters scale (clamp, step or vw rule).
3. The same properties are read from the Webflow Designer canvas (or the webflow.io preview) at the same widths and compared field by field.
4. Differences are fixed in tokens or classes, never with page-level overrides.

Measurements: `docs/fidelity/homepage-revamp.json`.

## Findings that changed the system (20 Dec 2026)

| Area | Artifact (measured) | Change |
|---|---|---|
| Gutter | 20px → `8px + 1.7vw` → 40px | `gutter` refitted (was correct at 1440 only) |
| H1 / display | `clamp(44px, 4.3vw, 68px)`; mobile `min(44px, 9.35vw)` | `size/display`, new `size/display-mobile` |
| H2 | desktop formula unchanged; mobile `min(36px, 8.6vw)`; leading 1.08 | new `size/h2-mobile`, `leading/h2` 1.08 |
| Body | 16px, 14px on mobile (stepped, not fluid) | `size/body` 16px, new `size/body-mobile` |
| Eyebrow | 15 / 14.5 tablet / 14 mobile, leading 1.3, 18px to the heading | stepped tokens, `leading/eyebrow` 1.3, `space/18` |
| Button | 48h (46 ≤991), 16px (15 mobile), padding 20 (16 mobile), leading 1, nav size 44h / 15px | `size/button`, `leading/button`, `button/h-compact`, `button/h-sm` 44 |
| Section head | title column + 440px lead (560 tablet), gap 6vw, below 5.2vw (min 46) | `container/lead(-md)`, `section-head/gap`, `section-head/mb`; lead uses new `t-intro` (16/1.6, 14 mobile) in ink |
| FAQ | Season Sans 18/1.35 question (16 mobile), padding 20 (18), ink top rule, `#dcdad5` dividers, 40px icon box (36) with `#d6d3cd` border, answer 16/1.55 slate 600 | new `t-subhead`, `border/rule`, `border/control`, `space/36` |
| Tiles | radius 24 | new `radius/tile` (cards default) |
