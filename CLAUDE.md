# creb-web — rules for agents and contributors

Custom code and tokens for the redesigned compoundrealestatebonds.com (Webflow). Owner: Usman (Outcraft), designer and front-end engineer. Explain changes in plain language.

## Before any change

1. Read `docs/DESIGN-SYSTEM.md`. It is the source of truth; code and Webflow implement it.
2. New pages, sections or components reuse existing tokens and components. Add a token or component only when nothing existing can express the need, and add it to the spec first.

## Workflow

1. `git fetch origin main && git rebase origin/main`
2. `npm ci` (first time in a session)
3. Edit `tokens/` and `src/` only. Never hand-edit `dist/` or `src/styles/tokens.css` (generated).
4. `npm run check` must pass. After any Webflow page change, publish to staging and run `python3 scripts/qa_layout.py <slugs>`; a page is not reported done until it passes.
5. Version: patch for fixes, minor for new modules/tokens, major for renamed or removed tokens. Update `package.json`, `CHANGELOG.md`, and the `@vX.Y.Z` in both `webflow/*.html` files.
6. Commit tokens, src, dist, docs, CHANGELOG, package.json, webflow together, with a message that says what changed and why.
7. `git tag vX.Y.Z && git push origin main --tags`
8. Verify both jsDelivr URLs for the new tag return the new build (`curl -sI`).
9. Give Usman the two updated Webflow lines. **He pastes them and publishes. Never publish the Webflow site; never publish to the custom domain.**

## Rules

- **Tags are immutable.** Never move, delete or reuse a tag. A fix gets a new tag. Rollback = point Webflow at the previous tag.
- **Modules guard themselves**: find elements by `data-creb` attributes, exit quietly when absent. Never select by styling classes (designers rename classes).
- **Tokens only**: no hard-coded colours, sizes, radii or durations in CSS. Shared values (rates, IDs, breakpoints) live in `src/config.js`.
- **Never change localStorage keys** (`cookieAccepted`, UTM/click-ID keys, `_creb_attr_ts`). Attribution (`modules/tracking/attribution.js`) feeds ROAS reporting into app.compoundbanc.com: change it only with a test that proves link decoration still works.
- **No licensed fonts or private data in this repo** (it is public).
- **Stays inline in Webflow**: meta/verification tags, JSON-LD, GTM/GA4, Meta Pixel, Hotjar, ContentSquare, Optibase (+ its anti-flicker style), Intercom.
- CSS loads in the head (render-blocking); JS in the footer with `defer`. Budget: CSS < 60KB gz, JS < 40KB gz.
- ES2018 output (esbuild target). Respect `prefers-reduced-motion` in every animation.
- Financial figures shown by code (rates, minimums) come from `config.js`, which mirrors the approved fact registry. Never invent a figure.
