# Fidelity: Webflow pages must match the artifacts

The approved artifacts (claude.ai "CREB homepage revamp" and its About, Contact, Customers, Press and Blog pages) are the visual source of truth. Every CO component and every rebuilt page is checked against them by measurement, not by eye.

## Contract (fluid-first, v0.9.0)

- **Exact at the anchors.** Every size token (type, spacing, button and FAQ metrics) equals the artifact's computed value at **1440px** (desktop design width) and **390px** (mobile design width), within 0.1px.
- **Fluid between them.** From 1440 down to 390 every size scales on one straight line, so a page never jumps at a breakpoint. The artifact itself steps at ten widths (359, 560, 640, 760, 767, 860, 900, 1000, 1023, 1100); between the anchors the Webflow build is deliberately smoother than the artifact, by design.
- **Identical outside them.** Below 390 (down to 360) and above 1440 (up to 1920) each token follows the artifact's own rule (its vw slope and its cap), within 0.1px.
- **Breakpoints are for layout only.** Columns stacking (991 / 767 / 479) stay as Webflow breakpoints. No class has a per-breakpoint font size, padding or gap any more.
- **Three intentional differences**, all later decisions the artifact predates:
  1. Display serif is **Sanomat Web** (the artifact still renders Compound Arizona). Same sizes, leading and tracking.
  2. Season Sans at **400 only** (the artifact uses 500 for buttons, eyebrows and FAQ questions).
  3. Action green is the AA-corrected `#37845e` (artifact `#38855f`).

## All pages

Every page (homepage, About, Contact, Customers, Press, Blog and future ones) is built from this one CO system. A page's artifact is matched for layout, content, order, components and colour; its type and spacing come from the shared fluid tokens (the homepage roles), even where an older page artifact used a slightly different size (for example the About artifact's mobile H2 is 28.4px, the system's is 33.5px). A page may add a token only when no existing role fits, and only after measuring it.

Layout breakpoints are Webflow's (991 / 767 / 479). Where the artifact switches layout at another width (the footer goes to three columns at 1100px in the artifact, at 991px in Webflow), the layout matches on both sides of the range but switches at Webflow's breakpoint.

## How each token is built

`fit_fluid.py` turns two anchors plus the artifact's slope outside them into one CSS expression:

- Plain case: `clamp(<390 value>, <a>px + <b>vw, <1440 value>)`.
- When the artifact keeps scaling outside the anchors (display, H2, gutter, section spacing): `min(<cap>, calc(<a>px + <b>vw + k0 * min(0px, 100vw - 390px) + k2 * max(0px, 100vw - 1440px)))`. The two extra terms are zero between 390 and 1440 and reproduce the artifact's own slope outside.

## How it is checked

1. `scripts/fidelity/sample_roles.py <artifact.html> <out.json>` renders the artifact in headless Chrome at 320–1920 and records each design role (selectors at the top of the file).
2. `scripts/fidelity/fit_fluid.py <roles.json> <fit.json>` fits the expressions and reports any width where they miss the artifact by more than 0.05px.
3. The expressions are rendered in a real browser at 360, 390, 1440, 1460, 1520, 1600, 1760 and 1920 and compared with the artifact (20 Dec: 31 roles, worst 0.08px).
4. The Webflow Designer canvas is read back to confirm Webflow evaluates the same values (20 Dec, canvas 1059px: H2 42.98, eyebrow 14.64, button 47.27h, matching the expressions).
5. Differences are fixed in tokens or classes, never with page-level overrides.

Data: `docs/fidelity/roles-homepage.json` (sampled values), `docs/fidelity/fluid-fit.json` (expressions and anchors), `docs/fidelity/homepage-revamp.json` (component measurements).

## Fluid tokens (20 Dec 2026)

| Token | 390 | 1440 | Outside |
|---|---|---|---|
| size/display | 36.47 | 61.92 | 9.35vw below; 4.3vw to 68 above |
| size/h2 | 33.54 | 48.36 | 8.6vw below; to 56 above |
| size/h3 / h4 / h5 | 22 / 21 / 20 | 38.04 / 29.96 / 26.08 | caps 40 / 30 / 28 |
| size/numeral | 26.19 | 40 | 6.72vw below |
| size/lead / subhead | 15.09 / 15.75 | 18 / 19 | |
| size/body / intro | 14 | 16 | |
| size/eyebrow / button | 14 / 15 | 15 / 16 | |
| size/ui-lg / label / caption / fine | 15.5 / 12 / 12.5 / 11 | 17 / 13 / 13.5 / 11.5 | |
| gutter | 20 | 32.48 | to 40 above |
| section/y | 38.4 | 64.8 | to 67.2 above |
| section-head/mb | 46 | 74.88 | to 78 above |
| button/h · px · gap | 46 · 16 · 6 | 48 · 20 · 14 | |
| faq/py · gap · icon · answer-pr | 18 · 16 · 36 · 0 | 20 · 24 · 40 · 64 | |

Header and footer (sampled with `scripts/fidelity/sample_boxes.py`, 20 Dec): `logo/w` 129.6 · 137 · 145.8 (390 · 1440 · 1920); `size/nav` 14 → 15 and `nav/link-x` 7 → 12 and `nav/cta-x` 16 → 20 (1024 → 1440, the range the desktop nav exists in); `footer/pt` 56 → 96; `footer/head-gap` 18 → 30; `footer/mid-mt` 56 → 110; `footer/mid-pb` 32 → 48; `footer/mid-gap` 24 → 48. Canvas readback at 1059px matched every expression.

**Header = live site, not artifact (v0.11.0).** On request, the header matches the current compoundrealestatebonds.com nav at every breakpoint rather than the artifact's header. It keeps the live site's stepped breakpoints (CO Nav collection) instead of fluid scaling. Checked in a real browser against `live/live_nav.json` at 1920 · 1440 · 1280 · 1279 · 1024 · 992 · 991 · 768 · 767 · 480 · 479 · 390 · 360: heights, paddings, gaps, font sizes, radii and logo size match. The one gap is up to 1.7px of auto margin at ≤991, from text width. Open states match too: the Bond Overview panel is 880×321 at (272, 116) at 1440 and is clamped to 16px from the viewport edge at 1024 (left 128), and the drawer is 294 wide at 390. On purpose it differs from live in three ways. Fonts are Season Sans 400 and Sanomat (live: Inter 500 and Sanomat Web). The colours are CO's: the CTA is CO `action/primary` #37845e with white text, where live uses #2bb86a with ink text, and the accent is CO green. The Investor Relations and Newsroom items keep live's links.

Intentional differences in header/footer: weights stay 400 (artifact uses 500/600 on the CTA, app badges and badge captions, and 700 on "Forward Looking Statements" and the copyright line); the language menu now matches live (English / Español).

Still stepped on purpose (layout, not size): `container/lead` (440 desktop, 560 tablet/mobile), `section-head/gap` (6vw, only used when two columns exist), card / stats / CTA band padding (to be measured with those components).

## Testimonials (20 Dec 2026, v0.13.0)

Built from the approved artifact "CREB Testimonials v1.0 (test)". The artifact states its sizes as clamps, so those expressions became tokens directly (an existing token was reused only when it equals the clamp at 360, 390, 768, 1024, 1440, 1460 and 1920 within 0.15px). Checked in a real browser, section by section and element by element: within 3px of the artifact at 390, 1440 and 1920 (section tops, card sizes, type sizes, radii). At 768 and 1024 the artifact switches at its own breakpoints (1100, 1000, 900, 760, 640); ours switch at 991 / 767, so those widths differ by design. Intentional differences: Sanomat Web and Season Sans 400 (the artifact uses its preview fonts, so some lines wrap differently and a few blocks are a line taller or shorter); the live-site header in normal flow instead of the artifact's light overlay header (hero padding reduced by the header height); star fills follow the rating (4.7 shows 94%) where the artifact shows five full stars. Interactions checked: load more (3 at a time, focus to the new item), read more (only when the text overflows, re-checked when hidden cards appear), star fill.

### Consolidation (v0.14.0)

The first build matched the artifact's clamps exactly and so added 55 page-only sizes, against the rule above that the system is reused first. v0.14.0 maps every one of them onto shared tokens (type scale, `space/*`, `stack/*`, `container/*`) plus 11 reusable ones. Accepted deviations from the artifact after that: at 1440 the ratings strip sits about 40px lower (shared `section/y-lg`); at 1920 the content follows the system container (`container/max`) and the hero title grows with `size/display`, so it wraps to three lines; at 390 sections are within 10–50px cumulative. Header: the page now uses the Header **Light** variant, which is what the artifact shows (light bar on the stone hero); the nav items stay the live site's. Weights: buttons, the "Watch story" / "Read more" / "See more" links and nav panel titles are Season Sans Medium, as in the artifact.

### Bond guide popup (v0.14.0)

From the same artifact (opens after half the page). Layout and copy match; values are system tokens (radius/xl 28, shadow/sheet, ink-alpha/50 scrim, button heights from `button/h`). Behaviour follows the live popup rather than the prototype where they differ: on phones it does not auto-open (it opens from `[data-creb-guide-open]`), and the submit really subscribes to the Klaviyo Bond Guide list and downloads the PDF. The artifact asks for email only; the live popup also asks for a name.

## Homepage (20 Dec 2026, v0.12.0)

Built from the approved artifact "CREB homepage revamp" (version 1797543466-1051). Every size was sampled in a real browser at 360, 390, 768, 1024, 1440, 1460 and 1920 and turned into a token (existing one reused when it matched at 360/390/1440/1920 within 0.15px). Checked element by element (113 pairs: position within the section, size, type, colour): within 3px of the artifact at 360, 390, 1440 and 1920. At 768 and 1024 the artifact switches layouts at its own breakpoints (1023, 1100); ours switch at 991 / 767 as the contract says, so those widths differ by design. Intentional differences: Sanomat Web for the display face, Season Sans 400 only, CO action green `#37845e`, the header in normal flow (hero padding reduced by the header height), the slide control omitted (one slide). Interactions checked: calculator, rails (prev/next, disabled ends), FAQ, notification reveal, marquee, fine print fit.

## Earlier findings (v0.8.0, superseded by the fluid tokens where sizes are concerned)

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
