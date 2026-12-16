# rankorbit.dev: rules for automated and human changes

Rank Orbit Dev is a software and product engineering studio (custom software,
SaaS, MVPs, AI products, marketplaces; healthcare SaaS first). The parent
company, Rank Orbit (rankorbit.com), is a digital marketing agency. Never mix
the two: this site never offers SEO, ads or marketing services.

## Approval
- Nothing merges to `main` without Talha's explicit "approve" in Claude chat.
- Every change ships as a branch + pull request with a Vercel preview, the SEO
  check output and before/after screenshots.

## Never change without a separate, explicit request
- CSS, Tailwind classes, layout, spacing, colors, fonts, animations.
- Header, footer, navigation structure, images, hero sections.
- Prices, claims, client names, numbers or testimonials not already approved.
- Anything on rankorbit.com.
- Deleting pages or sections.

## Allowed in SEO batches (after approval)
- Titles, meta descriptions, canonicals, robots meta, Open Graph.
- JSON-LD via `src/lib/seo/schema.ts` (no AggregateRating/Review markup).
- Sitemap, robots, llms.txt (all generated from `src/lib/seo/routes.ts`).
- Alt text, internal links inside existing paragraphs, FAQ answer text.
- New pages and blog posts built only from existing templates/components.

## SEO architecture
- Site facts: `src/lib/seo/site.ts` (brand, parent company, contact via `src/lib/organization.ts`).
- Route registry: `src/lib/seo/routes.ts`. Every public page is listed with
  its index/sitemap status and ONE primary keyword. Add new pages here.
- Metadata helpers: `src/lib/seo/metadata.ts` (`pageMetadata`, `canonical`, `NOINDEX`).
- Schema builders: `src/lib/seo/schema.ts`.
- Generated files: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/route.ts`.
- Do not add `public/sitemap.xml` or `public/robots.txt`; they override the generated ones.

## Content rules
- One search question per page, answered in the first 60 words.
- Keywords used naturally; no stuffing, no exact-match heading repetition.
- Blog posts are published under Talha Arif or M Talha, verified by Talha.
- Never highlight "offshore", outsourcing or cost-arbitrage language.
- Healthcare: say "built for HIPAA requirements" only where true; never "HIPAA certified".

## Checks (must pass before asking for approval)
- `npx tsc --noEmit` and `npx eslint <changed files>`
- `npm run seo:check -- --base <preview-url> --expect-host https://rankorbit.dev`
- `npm run seo:visual -- --before https://rankorbit.dev --after <preview-url>`
