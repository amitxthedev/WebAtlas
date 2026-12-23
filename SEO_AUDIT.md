# SEO Audit — WebAtlas (webatlas.top)

Date: 2026-12-23 (codebase audit)
Scope: Existing React/Vite SPA + Express API + MySQL. No assumptions about Google Search Console data (access not verified).

## What was inspected
- `index.html` (static head tags)
- `src/components/SEO.jsx` (runtime meta/canonical/OG/JSON-LD)
- `src/App.jsx` routes and page-level SEO usage
- `scripts/generate-sitemap.mjs`, `scripts/prerender-seo.mjs`, `scripts/prerender-extra.mjs`
- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`
- `server/src/app.js` + API routes (crawlable data source)
- Vite build config / package scripts

## Key findings (verified)

### Critical / high impact
1. **SPA crawl risk if deployed without prerender**
   - Evidence: app is client-rendered (`src/main.jsx`, React Router). `build` only runs Vite; `build:seo` runs `vite build && node scripts/prerender-seo.mjs`.
   - Impact: search engines may see weak/empty content on non-prerendered deployments.
   - Fix: deploy main site using `npm run build:seo` (or equivalent CI step). Keep prerender in release pipeline.
   - Status: prerender script exists and generates route HTML + meta + JSON-LD + body snapshot.

2. **Static index.html had “Showcase” branding / hardcoded canonical**
   - Evidence: `index.html` title/OG/Twitter/canonical were hardcoded to WebAtlas Showcase / webatlas.top.
   - Impact: mixed branding and wrong signals for main site.
   - Fix implemented: updated `index.html` to main WebAtlas brand/title/description/theme-color.
   - Status: fixed in code.

3. **Sitemap freshness depends on generation source**
   - Evidence: `scripts/generate-sitemap.mjs` uses `WEBATLAS_API`/`SITE_URL`; defaults to webatlas.top. `public/sitemap.xml` currently contains many URLs but `lastmod` values are 2026-12-21.
   - Impact: stale sitemap reduces crawl freshness signals.
   - Fix: regenerate sitemap during deploy (`npm run seo:sitemap`) against production API, then prerender/build.
   - Status: script exists; needs deploy-process wiring/regular run.

4. **Canonical/robots are handled at runtime, but static HTML matters**
   - Evidence: `SEO.jsx` sets canonical/robots/meta at runtime. Prerender script also sets them statically per route.
   - Impact: without prerender, bots may rely on initial HTML.
   - Fix: always prerender indexable routes.

### Medium impact
5. **Titles/descriptions quality is inconsistent by page type**
   - Evidence: many pages set `<SEO ...>` (good). Some pages use generic titles or old copy.
   - Impact: weaker CTR and relevance for non-brand queries.
   - Fix: page-by-page title/meta pass for category/resource/collection/blog pages with real intent-matched copy.

6. **Structured data is present but limited**
   - Evidence: Home has WebSite JSON-LD; prerender adds WebSite/Organization/Breadcrumb/FAQ/ItemList/SoftwareApplication in some cases.
   - Impact: missed rich-result eligibility (where valid).
   - Fix: add BreadcrumbList on category/resource/collection pages consistently; add CollectionPage/ItemList where truthful. No fake ratings/reviews.

7. **Internal linking exists but can be stronger for programmatic SEO**
   - Evidence: categories/collections/related resources exist.
   - Impact: weaker topic clusters.
   - Fix: add “related categories”, “alternatives to X” (only when real alternatives exist), “best free X tools” collection pages based on real DB data.

8. **Image SEO/perf**
   - Evidence: remote images used (favicons/previews/Unsplash etc.); some `alt` present but not consistent everywhere.
   - Impact: image search/UX/perf.
   - Fix: ensure meaningful alt for content images; decorative images `alt=""`; width/height where possible; lazy-load non-critical images.

### Lower / operational
9. **robots.txt is fine (allows crawl, blocks /admin, has sitemap)** but should be environment-correct for domain.
10. **No verified Search Console / Analytics data in repo**. Cannot claim indexation/rankings/clicks.
11. **Core Web Vitals not measured here** (no field data access). Needs PageSpeed Insights/CrUX/GSC.
12. **Backlinks/off-page** cannot be measured without tools/access.

## Fixes implemented in code (this pass)
- Fixed `index.html` static SEO/head for main brand (removed “Showcase” title/OG/Twitter mismatch; corrected theme-color).
- Fixed `SEO.jsx` default title fallback for main brand.
- Confirmed sitemap/prerender scripts exist and are usable for webatlas.top.

## Priority implementation plan
1. Deploy main site with `npm run build:seo` (prerender) + fresh sitemap from production API.
2. Verify Google Search Console ownership + submit sitemap + inspect key URLs.
3. Improve category/resource templates: unique titles/meta/H1/intro, breadcrumbs, related links, schema.
4. Build real programmatic landing pages from DB (category, collection, resource, “best free X”, “alternatives to Y” only when data-backed).
5. Improve internal linking and content depth on top category pages.
6. Measure CWV (PSI/CrUX) and optimize LCP/INP/CLS.

## What requires external access / manual action
- Google Search Console property access and sitemap submission.
- Google Analytics/GA4 access (if desired).
- Backlink/ranking data (Ahrefs/Semrush/GSC) — not available in repo.
- Real keyword volume/difficulty from Keyword Planner/Trends (cannot be fabricated).
