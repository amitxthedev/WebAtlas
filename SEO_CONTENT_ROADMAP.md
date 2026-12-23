# SEO Content Roadmap — WebAtlas

**Date:** 2026-12-23  
**Principle:** Quality over quantity. No thin/duplicate/auto-spam pages. No fabricated stats/reviews.

## Priority 1 (do first, data-backed)
1. **Category landing pages (existing routes)**
   - Pages: `/categories/ai-tools`, `/categories/developer-tools`, `/categories/design-resources`, `/categories/productivity`, `/categories/learning-resources` (and other real categories).
   - Primary intents: “free/best [category] tools/resources/websites”.
   - Requirements: unique H1 + intro (what this category includes, who it’s for), real resource list, FAQ (3–5 real questions), related categories/collections internal links, Breadcrumb/ItemList/FAQ schema.
   - Unique value: curated real resources from WebAtlas DB.

2. **Collection pages (existing routes)**
   - Use for specific intents: “best free tools for students/developers/freelancers”, “free design inspiration sites”, etc.
   - Requirements: clear theme, manual/curated selection, unique description, related collections.

3. **Resource detail pages (existing routes)**
   - Improve template: “what it is”, “who it’s for”, pricing, tags, similar resources, category breadcrumb.
   - Avoid fake reviews/ratings.

## Priority 2 (after GSC data)
4. **Blog/guide pages (existing blog system)**
   - Topics: “where to find free resources”, “best free AI tools for X” (only with real listed resources), “how to choose …”.
   - Each post must link to real WebAtlas resources/categories/collections.

5. **Use-case collections** (only where enough real resources)
   - e.g. resume building, PDF tools, image editing, coding practice.

## Priority 3 (only when data-backed)
6. **Alternatives pages** (`/alternatives/[slug]` or equivalent)
   - Create only when: known entity + >=3 real alternatives in DB + unique comparison value.
   - No mass generation.

## Do not build
- Pages per keyword permutation.
- Auto-published AI listicles with no curation.
- “Best X” pages with no resources.
- Fake review/rating/comparison claims.

## Content template (category page)
- Title: `Best Free {Category} | WebAtlas`
- H1: `{Category}`
- Intro: 2–4 sentences, real value proposition.
- Resource list: real cards from DB.
- FAQ: 3–5 real questions.
- Internal links: related categories, collections, top resources.
- Schema: BreadcrumbList, ItemList, FAQPage.
