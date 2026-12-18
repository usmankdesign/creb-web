# creb-web

Design tokens and custom CSS/JS for the **redesigned compoundrealestatebonds.com**, built in Webflow on the CREB design system v2.

- **Design system spec (source of truth):** [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md)
- **Deployment workflow:** [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)
- **Webflow implementation guide:** [`docs/WEBFLOW.md`](docs/WEBFLOW.md)
- **Migration architecture and Phase A plan:** [`docs/MIGRATION.md`](docs/MIGRATION.md)
- **Agent / contributor rules:** [`CLAUDE.md`](CLAUDE.md)

The live site still runs on [`usmankdesign/creb-site-code`](https://github.com/usmankdesign/creb-site-code) until cutover. This repo serves only the redesign; the two are never mixed.

## How it reaches the site

```
tokens/tokens.json ─┐
src/               ─┴─ npm run build ─▶ dist/ ─▶ git tag vX.Y.Z + push ─▶ jsDelivr ─▶ Webflow (pinned tag) ─▶ visitor
```

After full migration Webflow loads two files site-wide (during Phase A, redesigned pages load `creb.min.css` + `creb-page.min.js` at page level instead; see docs/MIGRATION.md):

```html
<!-- Site settings › Custom code › Head -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/usmankdesign/creb-web@vX.Y.Z/dist/creb.min.css">
<!-- Site settings › Custom code › Footer -->
<script src="https://cdn.jsdelivr.net/gh/usmankdesign/creb-web@vX.Y.Z/dist/creb.min.js" defer></script>
```

## Structure

```
tokens/tokens.json        design tokens (mirrors Webflow variables 1:1)
scripts/build-tokens.mjs  tokens.json → src/styles/tokens.css
src/
├── main.js               entry: registers modules, each isolated in try/catch
├── main.css              entry: tokens → base → motion → feature styles
├── config.js             rates, Klaviyo IDs, attribution keys, breakpoints
├── utils/                dom, storage, klaviyo
├── styles/               tokens (generated), base (tag styles), motion, features
└── modules/
    ├── tracking/         attribution (unchanged from creb-site-code)
    ├── forms/            phone input, Klaviyo, bond guide (unchanged)
    ├── ui/               reveal, faq, marquee, fine-fit, bottom-bar, blog-filter, cookie banner, copyright year
    └── calculators/      hero-calculator
test/                     unit (maths, tokens) + smoke (jsdom, every module)
webflow/                  reference copies of the Webflow custom code fields
dist/                     built output — committed (jsDelivr serves it)
```

## Module status

| Module | Hook | Status |
|---|---|---|
| attribution | app links | ✅ carried over, tested |
| phone-input / klaviyo-forms / bond-guide-form | forms | ✅ carried over, tested |
| cookie-banner / copyright-year | `#cookie-popup`, `.copyright-year` | ✅ carried over, tested |
| reveal | `[data-creb-reveal]` | ✅ new, tested (jsdom + Chrome) |
| faq | `[data-creb="faq"]` | ✅ new, ARIA disclosure, tested |
| marquee | `[data-creb="marquee"]` | ✅ new, tested |
| fine-fit | `[data-creb="fine-fit"]` | ✅ new, tested |
| bottom-bar | `[data-creb="bottom-bar"]` | ✅ new, tested |
| blog-filter | `[data-creb="blog-filter"]` | ✅ new, tested |
| hero-calculator | `[data-creb="hero-calc"]` | ✅ new, maths matches artifact (+$850 on $10,000) |
| header (mega menu, drawer, language menu) | Header component | ⏳ port from Webflow site code during the Webflow build |
| stacked-cards, glass popups | `[data-creb-stack]` | ⏳ with the homepage build |
| help-groups (mobile accordion) | Help templates | ⏳ port from Webflow site code |

## Commands

```bash
npm ci            # first time
npm run build     # tokens → JS → CSS
npm test          # unit + smoke
npm run check     # build + test
```

## Fonts

Licensed fonts (Compound Season Sans, Sanomat Web) are **never committed here**: this repo is public. They are uploaded in Webflow › Site settings › Fonts, which generates the `@font-face` rules. Tokens reference them by family name.
