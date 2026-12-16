# SEO architecture

How rankorbit.dev tells Google and AI systems what it is, and how every
change is checked before it reaches the live site.

## 1. Layers

| Layer | File(s) | What it controls |
| --- | --- | --- |
| Entity facts | `src/lib/seo/site.ts`, `src/lib/organization.ts` | Brand name, parent company, contact, `knowsAbout`, canonical origin |
| Route registry | `src/lib/seo/routes.ts` | Every public URL: index status, sitemap inclusion, priority, one primary keyword |
| Page metadata | `src/lib/seo/metadata.ts` | Title, description, canonical, robots, Open Graph, Twitter card |
| Structured data | `src/lib/seo/schema.ts`, `src/components/JsonLd` | Organization + WebSite graph, Service, BlogPosting, BreadcrumbList, FAQPage |
| Crawl files | `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/route.ts` | Generated from the registry; blog posts added from MongoDB automatically |
| Checks | `scripts/seo/check.mjs`, `scripts/seo/visual-diff.mjs`, `.github/workflows/seo-checks.yml` | Blocks SEO regressions and any visual change |

## 2. Entity graph (what Google and AI tools read)

- One `Organization` node (`https://rankorbit.dev/#organization`) named
  "Rank Orbit Dev", with `parentOrganization` Rank Orbit (rankorbit.com),
  `knowsAbout`, `sameAs` profiles and contact details.
- One `WebSite` node published by that organization.
- Every other schema (Service, BlogPosting, BreadcrumbList) references the
  organization by `@id`, so all pages describe the same entity.
- Removed: `LocalBusiness` with self-published `AggregateRating`/`Review`
  (no address, not eligible for review rich results, manual-action risk).

## 3. URL rules

- Lowercase, hyphenated, no trailing slash, no query parameters in canonicals.
- One canonical URL per page; canonicals are absolute (via `metadataBase`).
- Booking and thank-you steps are `noindex, follow` and never in the sitemap.
- Paid-ads landing pages stay indexable but out of the sitemap until reviewed
  for overlap with service pages.
- `/blog` joins the sitemap automatically once a post is published.

## 4. Topic architecture (hub and spoke)

| Hub (commercial page) | Spokes (case studies, posts) |
| --- | --- |
| Healthcare SaaS (`/industries/healthcare-software-development`, planned) | Teledental, Caro Health, Araya, Brello, Meddox; telehealth and healthcare SaaS posts |
| AI products (`/ai-agent-development`, `/ai-development`, planned) | Carl, Task, 1BagNomad, VillageRithm; AI agent cost and evaluation posts |
| Marketplaces (planned) | Maverick Motors, Tableli, WeBookGuides; marketplace MVP posts |
| `/custom-software-development` | Callvera, Lazi Labs; build vs buy, cost guides |
| `/mvp-development` | MVP cost, scoping and vendor-selection posts |
| `/dedicated-development-team`, `/models` | Team model and pricing posts |

Every spoke links to its hub in the first third of the page; every hub links
to its 3 strongest spokes.

## 5. Change pipeline

1. Claude works on a branch named `seo/<topic>`.
2. Vercel builds a preview from the branch.
3. `seo:check` crawls the preview sitemap: status codes, titles,
   descriptions, single H1, canonicals, noindex, JSON-LD validity, duplicate
   titles/descriptions, internal links, alt text.
4. `seo:visual` screenshots 15 key pages on production and on the preview at
   desktop and mobile widths; more than 0.5% pixel change fails.
5. Claude posts the summary, preview link and screenshots in chat.
6. Talha replies "approve"; only then is the branch merged.
7. Any merge can be rolled back in one step in Vercel.

## 6. CI setup (one time)

- GitHub repository secret `VERCEL_BYPASS`: the Vercel "Protection Bypass for
  Automation" secret, so checks can read protected previews.
- The workflow runs on Vercel's `deployment_status` events for previews.
