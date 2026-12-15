import { BlogIndex } from "@/components/BlogPage/BlogIndex";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import type { PublicBlogCard } from "@/lib/blog/map-public";

type BlogPageProps = {
  posts: PublicBlogCard[];
};

/** /blog — search hero, article grid, Featured/Latest sidebar. */
export function BlogPage({ posts }: BlogPageProps) {
  return (
    <>
      <BlogIndex posts={posts} />
      <FinalCTA />
    </>
  );
}
