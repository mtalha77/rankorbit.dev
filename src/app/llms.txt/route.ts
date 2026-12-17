import { SEO_ROUTES } from "@/lib/seo/routes";
import { BRAND, absoluteUrl } from "@/lib/seo/site";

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

  lines.push("", `Contact: ${BRAND.email}`, "");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
