# SEO Keyword Cluster Map — WebAtlas

**Date:** 2026-12-23  
**Source:** `SEO_KEYWORD_MASTER_DATABASE.csv` (2,466 unverified seeds). No fake metrics.

## Cluster map (primary)

| Cluster | Intent | Target page type | Primary URL pattern | Priority | Notes |
|---|---|---|---|---|---|
| ai-tools | Commercial / informational | Category + curated collections | `/categories/ai-tools`, `/collections/*ai*` | P1 | Strong demand; needs real curated resources and clear free/freemium labels |
| developer-tools | Commercial / informational | Category | `/categories/developer-tools` | P1 | Existing category; expand intro/internal links |
| design-resources | Commercial / informational | Category + collections | `/categories/design-resources` | P1 | Existing category |
| productivity | Commercial / informational | Category + collections | `/categories/productivity` | P1 | Map “websites to improve productivity” here + blog guide |
| learning-resources | Informational | Category + collections/blog | `/categories/learning-resources` | P1 | Student/learning intent |
| free-software | Commercial / informational | Collections/category hub | `/collections`, `/lists` | P1 | Broad; support with specific subclusters |
| useful-websites | Informational | Home + collections/blog | `/`, `/collections` | P1 | Avoid generic thin pages |
| alternatives | Commercial investigation | Resource pages / future data-backed alternatives pages | `/resource/:id` (related) | P1 | **Only when real alternatives exist** |
| use-case | Commercial / informational | Collections or category pages | `/collections/:id` | P1 | e.g. resume, photo editing, PDF, coding practice |
| student-resources | Informational | Collection/category | `/collections` / category | P1 | Student intent |
| freelancer-resources | Informational / commercial | Collection/category | `/collections` | P2 | |
| marketing-tools | Commercial / informational | Category | `/categories/*marketing*` if exists | P2 | Only if category/resources exist |
| no-code-tools | Commercial / informational | Category | `/categories/*no-code*` if exists | P2 | |
| open-source | Informational / commercial | Category/collection | `/categories/*open-source*` | P2 | |
| communities | Informational | Communities/category pages | `/communities` | P2 | |
| business-tools | Commercial | Category/collection | `/collections` | P2 | |
| audience-goal | Informational | Blog/collection | `/blog/:slug` or collection | P2 | Needs real curated content |
| question/problem | Informational | Blog guides | `/blog/:slug` | P2 | Answer with real WebAtlas resources |

## Mapping rules
- One primary page per intent cluster; variants become secondary keywords/on-page copy.
- No new indexable page unless: real data/resources exist, unique intro/value, distinct intent.
- Use `noindex` for utility pages (search, account, admin).
- Canonical always points to clean URL.

## Keyword-to-page examples
- "free ai tools for students" -> `/categories/ai-tools` (copy/FAQ) + maybe a curated collection if data exists.
- "best free tools for resume building" -> collection page only if real resources curated.
- "alternatives to notion" -> only if real Notion alternatives in DB; otherwise no page.
- "where to find free resources" -> blog guide linking to categories/collections/resources.
