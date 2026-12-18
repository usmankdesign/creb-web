# Deployment workflow

GitHub does **not** deploy into Webflow automatically. The chain is: build → tag → jsDelivr serves the tagged files → Webflow references the tag → Usman publishes Webflow.

## Release

```bash
npm run check                         # build + unit + smoke tests
# bump version in package.json, add CHANGELOG entry, update @vX.Y.Z in webflow/*.html
git add -A && git commit -m "vX.Y.Z: <what changed>"
git tag vX.Y.Z
git push origin main --tags
```

Verify (jsDelivr can take ~1 minute for a new tag):

```bash
curl -sI https://cdn.jsdelivr.net/gh/usmankdesign/creb-web@vX.Y.Z/dist/creb.min.css | head -1
curl -sI https://cdn.jsdelivr.net/gh/usmankdesign/creb-web@vX.Y.Z/dist/creb.min.js  | head -1
```

## Webflow

1. Site settings › Custom code: replace the `@vX.Y.Z` in the head `<link>` and footer `<script>` (copies in `webflow/head-code.html`, `webflow/footer-code.html`).
2. Publish **to the webflow.io staging domain only**. Check the pages.
3. Publishing to compoundrealestatebonds.com is Usman's decision, every time.

## Environments

| Environment | Where | Code |
|---|---|---|
| Live (until cutover) | compoundrealestatebonds.com | `creb-site-code@v1.0.x` |
| Redesign staging | ⚑ CREB v2 site `*.webflow.io` (or draft pages in the current site) | `creb-web@v0.x` |
| Local preview | artifacts / `file://` | `dist/` |

## Rollback

Point Webflow back to the previous tag and republish. Never delete or move a tag: jsDelivr caches tagged files permanently.

## Purging a branch reference

Webflow always pins a tag, never `@main`, so purges are not needed. If a preview uses `@main`, purge with `https://purge.jsdelivr.net/gh/usmankdesign/creb-web@main/dist/creb.min.js`.
