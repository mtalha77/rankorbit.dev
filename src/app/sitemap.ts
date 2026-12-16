import type { MetadataRoute } from "next";
import { listPublishedBlogs } from "@/lib/blog/repository";
import { isMongoConfigured } from "@/lib/mongodb";
import { PROJECTS } from "@/lib/projects";
import { SEO_ROUTES } from "@/lib/seo/routes";
import { absoluteUrl } from "@/lib/seo/site";

/** Rebuilt at most once an hour so new blog posts appear without a deploy. */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = SEO_ROUTES.filter(
    (route) => route.index && route.inSitemap,
  ).map((route) => ({
    url: absoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const project of PROJECTS) {
    entries.push({
      url: absoluteUrl(`/projects/${project.slug}`),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  if (isMongoConfigured()) {
    try {
      const posts = await listPublishedBlogs();
      if (posts.length > 0) {
        entries.push({ url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.6 });
        for (const post of posts) {
          entries.push({
            url: absoluteUrl(`/blog/${post.slug}`),
            lastModified: new Date(post.updatedAt),
            changeFrequency: "monthly",
            priority: 0.6,
          });
        }
      }
    } catch {
      // Database unavailable: publish the static sitemap rather than fail.
    }
  }

  return entries;
}
