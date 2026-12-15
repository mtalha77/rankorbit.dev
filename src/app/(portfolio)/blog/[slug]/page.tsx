import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetail } from "@/components/BlogPage/BlogDetail";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { Footer } from "@/components/Footer/Footer";
import { toPublicDetail } from "@/lib/blog/map-public";
import { getBlogBySlug, listPublishedBlogs } from "@/lib/blog/repository";
import { isMongoConfigured } from "@/lib/mongodb";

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
    return { title: "Article | Rank Orbit" };
  }
  try {
    const blog = await getBlogBySlug(slug, { publishedOnly: true });
    if (!blog) {
      return { title: "Article | Rank Orbit" };
    }
    return {
      title: blog.seoTitle || `${blog.title} | Rank Orbit Blog`,
      description: blog.seoDescription || blog.excerpt,
      openGraph: {
        title: blog.seoTitle || blog.title,
        description: blog.seoDescription || blog.excerpt,
        images: blog.coverImage ? [{ url: blog.coverImage }] : undefined,
        type: "article",
      },
    };
  } catch {
    return { title: "Article | Rank Orbit" };
  }
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;

  if (!isMongoConfigured()) notFound();

  try {
    const blog = await getBlogBySlug(slug, { publishedOnly: true });
    if (!blog) notFound();

    const post = toPublicDetail(blog);

    return (
      <>
        <BlogDetail post={post} />
        <FinalCTA />
        <Footer />
      </>
    );
  } catch (error) {
    console.error("[blog/slug] Failed to load post:", error);
    notFound();
  }
}
