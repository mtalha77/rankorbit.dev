import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BlogDetail } from "@/components/BlogPage/BlogDetail";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { Footer } from "@/components/Footer/Footer";
import { toPublicDetail } from "@/lib/blog/map-public";
import {
  getBlogBySlug,
  getCurrentSlugForPreviousSlug,
  listPublishedBlogs,
} from "@/lib/blog/repository";
import { isMongoConfigured } from "@/lib/mongodb";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { canonical } from "@/lib/seo/metadata";
import { BRAND, SHARE_IMAGE } from "@/lib/seo/site";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { AUTHOR } from "@/lib/seo/site";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";
export const maxDuration = 15;

export async function generateStaticParams() {
  if (!isMongoConfigured()) return [];
  try {
    const blogs = await listPublishedBlogs();
    return blogs.map((blog) => ({ slug: blog.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isMongoConfigured()) {
    return { title: "Article | Rank Orbit Dev" };
  }
  try {
    const blog = await getBlogBySlug(slug, { publishedOnly: true });
    if (!blog) {
      return { title: "Article | Rank Orbit Dev" };
    }
    return {
      title: blog.seoTitle || `${blog.title} | Rank Orbit Dev`,
      description: blog.seoDescription || blog.excerpt,
      alternates: canonical(`/blog/${blog.slug}`),
      openGraph: {
        title: blog.seoTitle || blog.title,
        description: blog.seoDescription || blog.excerpt,
        images: [blog.coverImage ? { url: blog.coverImage } : SHARE_IMAGE],
        type: "article",
        siteName: BRAND.name,
        locale: "en_US",
      },
      twitter: {
        card: "summary_large_image",
        title: blog.seoTitle || blog.title,
        description: blog.seoDescription || blog.excerpt,
        images: [blog.coverImage || SHARE_IMAGE.url],
      },
    };
  } catch {
    return { title: "Article | Rank Orbit Dev" };
  }
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;

  if (!isMongoConfigured()) notFound();

  let blog: Awaited<ReturnType<typeof getBlogBySlug>> = null;
  try {
    blog = await getBlogBySlug(slug, { publishedOnly: true });
  } catch (error) {
    console.error("[blog/slug] Failed to load post:", error);
  }
  if (!blog) {
    // Old URL of a renamed post: send people and Google to the new one.
    const movedTo = await getCurrentSlugForPreviousSlug(slug).catch(() => null);
    if (movedTo) permanentRedirect(`/blog/${movedTo}`);
    notFound();
  }

  const post = toPublicDetail(blog);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            path: `/blog/${blog.slug}`,
            headline: blog.title,
            description: blog.seoDescription || blog.excerpt,
            image: blog.coverImage || undefined,
            datePublished: blog.createdAt,
            dateModified: blog.updatedAt,
            author: { name: AUTHOR.name, url: AUTHOR.url, image: AUTHOR.image },
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: blog.title, path: `/blog/${blog.slug}` },
          ]),
        ]}
      />
      <BlogDetail post={post} />
      <FinalCTA />
      <Footer />
    </>
  );
}
