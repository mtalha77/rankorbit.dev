import { estimateReadingTime } from "@/lib/blog/reading-time";
import type { Blog, BlogListItem } from "@/lib/blog/types";

export type PublicBlogCard = {
  slug: string;
  title: string;
  summary: string;
  meta: string;
  href: string;
  imageSrc: string;
  date: string;
  featured?: boolean;
};

export type PublicBlogDetail = PublicBlogCard & {
  contentHtml: string;
  readingTime: string;
  category: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export function toPublicCard(
  blog: BlogListItem,
  options?: { featured?: boolean },
): PublicBlogCard {
  return {
    slug: blog.slug,
    title: blog.title,
    summary: blog.excerpt,
    meta: blog.category || "Journal",
    href: `/blog/${blog.slug}`,
    imageSrc: blog.coverImage || "/dedicated/heroes/hero-dedicated-team.jpg",
    date: formatDate(blog.createdAt),
    featured: options?.featured,
  };
}

export function toPublicDetail(blog: Blog): PublicBlogDetail {
  return {
    ...toPublicCard(blog),
    contentHtml: blog.content,
    readingTime: estimateReadingTime(blog.content),
    category: blog.category,
    tags: blog.tags,
    seoTitle: blog.seoTitle || blog.title,
    seoDescription: blog.seoDescription || blog.excerpt,
    updatedAt: formatDate(blog.updatedAt),
  };
}
