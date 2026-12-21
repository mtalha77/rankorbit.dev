import { SEO_ROUTES } from "@/lib/seo/routes";
import { BRAND, absoluteUrl } from "@/lib/seo/site";
import { PROJECTS } from "@/lib/projects";
import { getCaseStudy } from "@/lib/case-studies";

/**
 * /llms.txt: a plain-text map of the site for AI crawlers. Optional and not a
 * Google ranking factor; generated from the route registry so it never drifts.
 */
export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${BRAND.name}`,
    "",
    `> ${BRAND.description}`,
    "",
    `Parent company: ${BRAND.parent.name} (${BRAND.parent.url}), a digital marketing agency. ${BRAND.name} handles software and product engineering only.`,
    "",
    "## Key pages",
    "",
  ];

  for (const route of SEO_ROUTES) {
    if (!route.index || !route.inSitemap || !route.summary) continue;
    lines.push(`- [${route.path}](${absoluteUrl(route.path)}): ${route.summary}`);
  }

  lines.push("", "## Case studies", "");
  for (const p of PROJECTS) {
    if (!getCaseStudy(p.slug)) continue;
    lines.push(`- [${p.title}](${absoluteUrl(`/projects/${p.slug}`)}): ${p.description}`);
  }

  lines.push("", `Contact: ${BRAND.email}`, "");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
