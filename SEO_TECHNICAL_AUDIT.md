# SEO Technical Audit — WebAtlas (https://webatlas.top)

**Date:** 2026-12-23  
**Scope:** Repo audit (React/Vite SPA + Express API + MySQL) + live public checks on webatlas.top/showcase.webatlas.top.  
**No GSC/GA4/paid SEO tool access.** No fabricated rankings, traffic, backlinks, or indexation claims.

## Verified environment
- Main site: `https://webatlas.top` serves prerendered dist (verified 200). Title/canonical present in live HTML.
- Showcase: `https://showcase.webatlas.top` (separate app/db) — 200.
- API: `/api` same-origin in production.
- Sitemap: `https://webatlas.top/sitemap.xml` (805 URLs when regenerated from live API).

## What is good (verified)
- **Prerendered SEO build exists** (`npm run build:seo` = sitemap + Vite build + prerender). This mitigates SPA crawlability.
- **Route-level SEO component** (`src/components/SEO.jsx`) sets title/description/canonical/robots/OG/Twitter/JSON-LD.
- **Prerender script** (`scripts/prerender-seo.mjs`) injects static meta/canonical/OG/JSON-LD and body snapshot for key routes.
- **Sitemap generator** (`scripts/generate-sitemap.mjs`) includes static pages + categories + collections + resources + blog posts from API.
- **robots.txt** allows crawling, blocks `/admin`, references sitemap.
- **Canonical URLs** used on pages (`/resource/:id`, `/categories/:id`, `/collections/:id`, etc.).
- **Structured data present** in places: WebSite/Organization (home), BreadcrumbList/FAQ/ItemList (category/collection), WebPage/Breadcrumb (resource).
- **Noindex applied** to utility search page (`/search`) to reduce crawl bloat.
- **HTTPS** live on both domains.

## Issues found (and status)

| Severity | Issue | Evidence | Fix / status |
|---|---|---|---|
| High | SPA would be weak if deployed without prerender | `build` was Vite-only; content is client-rendered | `build:seo` exists and was used for webatlas.top deploy. Keep CI/deploy on build:seo. |
| High | Static `index.html` had Showcase branding mismatch | title/OG/canonical said “WebAtlas Showcase” | Fixed in code + deployed. |
| High | Sitemap freshness depends on generation | sitemap `lastmod` can go stale | `build:seo` now generates sitemap before build/prerender. |
| Medium | Category/resource pages needed stronger intent copy/internal links | category page was thin | Improved category page structure/internal links + FAQ/schema (code). |
| Medium | Collection detail page had inconsistent/dashed UI remnants | old dashed styles in collection detail | Cleaned to consistent cards/layout. |
| Medium | Search page indexable could create low-value URL variants | `/search?q=` | Set `noindex` on search page. |
| Medium | Thin/duplicate meta risk across programmatic pages | templates rely on resource descriptions | Use unique titles/descriptions from real data; avoid mass-generated doorway pages. |
| Medium | Internal linking can be deeper (related categories/collections/alternatives) | limited cross-links | Added category cross-links and home intent blocks; more needed (data-backed). |
| Medium | Image SEO/perf inconsistent | remote images, missing dimensions/alt in places | Needs pass (alt/width/height/lazy). |
| Low | Core Web Vitals unknown | no PSI/CrUX/GSC access | Measure in PageSpeed Insights / GSC CWV. |
| Low | Structured data validation not externally confirmed | no Rich Results test run in CI | Validate with Google Rich Results Test manually. |
| Low | Security headers/caching not audited in repo | nginx/server config off-repo | Check on VPS (CSP, cache, compression). |
| Unknown | Indexation status/crawl errors | no GSC | Requires GSC. |
| Unknown | Real keyword performance | no GSC/GA | Requires GSC/GA4. |

## Technical checklist
- XML sitemap: **Yes** (`public/sitemap.xml`, generator script).
- robots.txt: **Yes**.
- Canonical tags: **Yes** (SEO component + prerender).
- Meta title/description: **Yes** (template + per-page).
- OG/Twitter: **Yes**.
- Structured data: **Partial/Good** (WebSite/Organization/Breadcrumb/ItemList/FAQ/WebPage). No fake ratings.
- 404 handling: **Yes** (app route / NotFoundPage). Server should return real 404 for unknown routes where possible.
- Mobile responsive: **Yes (Tailwind responsive layouts)**; needs manual device QA.
- JS rendering: **Mitigated by prerender**.
- Pagination: N/A (filtered lists) — monitor if large lists added.
- Hreflang: N/A (single language).
- Duplicate/thin pages: controlled by not generating doorway pages; monitor collections/categories with no resources.

## Priority fixes (next)
1. Keep deploy pipeline on `build:seo` for webatlas.top.
2. Verify GSC + submit sitemap + inspect key URLs.
3. Add/expand real content on top category pages (unique intro, criteria, FAQs, related links).
4. Add “alternatives/similar” blocks only when data-backed.
5. Run PSI and fix CWV (image dimensions, font loading, JS chunking).
6. Validate structured data with Rich Results Test.
