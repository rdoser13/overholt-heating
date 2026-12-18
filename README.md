# Overholt Heating & Air Conditioning - website redesign

- **What:** redesign of overholtheating.com (WordPress) as a static Astro site, built by `/local-website-builder`.
- **Mode / scope:** REDESIGN, homepage only for now (Ryan, 2026-12-18). Full build waits for Ryan's direction.
- **Business:** residential HVAC + plumbing, service-area business, Willoughby, OH (Lake County). Since 1968.
- **Staging URL:** https://overholt-heating-staging.rdoser13.workers.dev (noindexed, not on their domain)
- **Repo:** https://github.com/rdoser13/overholt-heating (PUBLIC, at Ryan's request 2026-12-18; scraped stock images excluded via .gitignore)
- **Status (2026-12-18):** Checkpoint 1 approved (title #1). Homepage + 404 built and deployed to staging, Direction A (their van-wrap brand done right). Gates: done-check 60/60 PASS, Codex FIX items applied, manager-critic SHIP. Local SEO plan in `research/local-seo-plan.md`.

## Where things are
- `intake.md` Ryan's input and the inferred mode/scope
- `research/` scrape, online presence, integrations, DataForSEO JSON, Local SEO diagnostic, URL map
- `foundation/` company, customer, offer, voice
- `brand/` brand guide, logos, curated images + manifest
- `website/` Astro project. Deploy: `cd website && npm run deploy:staging`. PRODUCT.md + `.impeccable/` design notes live here.
- `context/` staging screenshots

## Open items
- Owner to confirm: current prices ($129 service charge, free diagnostic with repair), service-area city list, SAB setup on GBP (mailbox suite shown publicly), the two extra phone numbers, Comfort Club price, vector logo files.
- Web3Forms access key + lead email (form is disabled until then).
- Go-live blockers: Brad's OK to quote named reviews (Confirm #12) and the service-area cities (#4), domain + DNS (Ryan's OK; keep Google Workspace MX), switch `site` in `website/astro.config.mjs`, remove the noindex header in `website/public/_headers`, re-add GA4 + Google Ads tags, re-embed the Synchrony form on /financing/ in the full build.
- The van image may be a wrap mockup, not a photo of a real van. Ask Brad for real van, team and install photos.
