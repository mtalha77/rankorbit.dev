import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { BlogPage } from "@/components/BlogPage/BlogPage";
import { Footer } from "@/components/Footer/Footer";
import { toPublicCard } from "@/lib/blog/map-public";
import { listPublishedBlogs } from "@/lib/blog/repository";
import { isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";
export const maxDuration = 15;

export const metadata: Metadata = {
  alternates: canonical("/blog"),
  title: "Software Product Blog for Founders | Rank Orbit Dev",
  description:
    "Notes from the Rank Orbit Dev studio on building healthcare, AI and marketplace products, hiring engineers and shipping software that lasts.",
};

export default async function BlogRoutePage() {
  let posts: ReturnType<typeof toPublicCard>[] = [];

  if (isMongoConfigured()) {
    try {
      const blogs = await listPublishedBlogs();
      posts = blogs.map((blog) => toPublicCard(blog));
    } catch (error) {
      console.error("[blog] Failed to load posts:", error);
    }
  } else {
    console.error(
      "[blog] MONGODB_URI missing/invalid — showing empty blog list.",
    );
  }

  return (
    <>
      <BlogPage posts={posts} />
      <Footer />
    </>
  );
}
