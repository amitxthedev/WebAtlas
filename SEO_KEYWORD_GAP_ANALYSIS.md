# SEO Keyword Gap Analysis — WebAtlas

**Date:** 2026-12-23  
**Inputs:** `SEO_KEYWORD_SEEDS_1066_ORIGINAL.csv` (preserved), `SEO_KEYWORD_MASTER_DATABASE.csv` (2,466 deduped seeds), codebase routes/pages.  
**Important:** No GSC/Keyword Planner/GA access. No fabricated volume/difficulty/CPC/ranking data. All keywords are **unverified seeds** until checked in real tools.

## What was done
- Preserved original 1,066 seeds.
- Built a master keyword database with **2,466 unique seed keywords** (deduped).
- Clustered by intent/topic/audience and mapped to existing page types.

## Current page coverage (real routes)
- Strong/indexable templates exist for: `/`, `/lists`, `/categories`, `/categories/:id`, `/collections`, `/collections/:id`, `/resource/:id`, `/blog`, `/blog/:slug`, `/new`, `/trending`, `/explore`, `/daily-discovery`.
- Utility/noindex or low-SEO pages: `/search` (set noindex), account/saved/admin.

## Main gaps
1. **Non-brand “free tools/websites” head terms** (high competition): need strong category/collection landing pages with real listings + useful copy.
   - Examples: free ai tools, free developer tools, free design resources, useful websites, best free websites.
2. **Alternatives intent** (high value, high competition): no dedicated alternatives landing system yet.
   - Gap keywords: alternatives to notion/canva/figma/chatgpt etc.
   - Only build when WebAtlas has real alternative relationships/data.
3. **Audience/use-case long-tail** (good opportunity): “best free X for students/developers/freelancers”, “free tools for resume/photo editing/etc.”
   - Can be served by curated collections or category pages if real resources exist.
4. **Question/problem intent**: “where to find free resources”, “how to find useful websites”.
   - Needs blog/guide pages backed by real WebAtlas resources.
5. **Comparison/review intent**: “X vs Y”, “is X free”.
   - Risky unless factual; avoid unless resource data supports it.

## Cannibalization / quality risks
- Many long-tail variants map to the same intent. **Do not create a page per keyword**.
- Category pages may overlap with collections (“free AI tools” vs “AI tools collection”). Use canonical intent mapping:
  - Category page = broad directory intent.
  - Collection page = curated specific use-case intent.
  - Blog post = explanatory/guide intent.

## Priority clusters (P1)
- free AI tools / AI websites
- free developer tools / developer resources
- free design resources / design tools
- useful websites / free websites online
- productivity tools
- student/free learning resources
- alternatives (data-backed only)

## P2
- marketing/no-code/open-source/communities
- freelancer/business resources
- question-based guides

## P3
- very narrow long tails (use only as on-page copy where relevant; no dedicated pages).

## Next steps (requires real data)
- Connect GSC and map actual queries to pages.
- Use Keyword Planner/Trends to validate volume/intent.
- Build/expand only pages with real resource coverage and distinct intent.
