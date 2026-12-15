"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { BlogHero } from "@/components/BlogPage/BlogHero";
import { BlogPostCard } from "@/components/BlogPage/BlogPostCard";
import { BlogSidebar } from "@/components/BlogPage/BlogSidebar";
import { BLOG_PAGE } from "@/components/BlogPage/content";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import type { PublicBlogCard } from "@/lib/blog/map-public";
import { easeOutExpo, sectionPaddingX } from "@/lib/design";

function matchesQuery(post: PublicBlogCard, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    post.title.toLowerCase().includes(q) ||
    post.summary.toLowerCase().includes(q) ||
    post.meta.toLowerCase().includes(q)
  );
}

/** Stable daily rotation for Featured — same 3 posts until the UTC day changes. */
function pickDailyFeatured(
  posts: readonly PublicBlogCard[],
  count = 3,
): PublicBlogCard[] {
  if (posts.length <= count) return [...posts];

  const dayKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD UTC
  let seed = 0;
  for (let i = 0; i < dayKey.length; i += 1) {
    seed = (seed * 31 + dayKey.charCodeAt(i)) >>> 0;
  }

  const ranked = posts.map((post, index) => {
    let h = seed ^ index * 2654435761;
    for (let i = 0; i < post.slug.length; i += 1) {
      h = (Math.imul(h ^ post.slug.charCodeAt(i), 16777619) >>> 0);
    }
    return { post, score: h };
  });

  ranked.sort((a, b) => a.score - b.score);
  return ranked.slice(0, count).map((item) => item.post);
}

type BlogIndexProps = {
  posts: PublicBlogCard[];
};

/** Blog index — studio hero + article grid + Featured / Latest sidebar. */
export function BlogIndex({ posts }: BlogIndexProps) {
  const [query, setQuery] = useState("");
  const [applied, setApplied] = useState("");
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () => posts.filter((post) => matchesQuery(post, applied)),
    [posts, applied],
  );

  const featured = useMemo(() => pickDailyFeatured(posts, 3), [posts]);
  const latest = useMemo(() => posts.slice(0, 4), [posts]);

  return (
    <>
      <BlogHero
        query={query}
        onQueryChange={setQuery}
        onSearch={() => setApplied(query)}
      />

      <section
        id="blog-posts"
        aria-labelledby="blog-posts-heading"
        className="relative w-full max-w-[100vw] scroll-mt-28 overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
      >
        <div
          className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
        >
          <ScrollReveal>
            <DedicatedSectionHeading
              badge={BLOG_PAGE.feed.badge}
              title={BLOG_PAGE.feed.title}
              description={BLOG_PAGE.feed.description}
              titleId="blog-posts-heading"
              stackedTitle
            />
          </ScrollReveal>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_19.5rem] xl:gap-14">
            <div className="min-w-0">
              {filtered.length === 0 ? (
                <p className="font-sans text-base tracking-[-0.01em] text-[#757472] dark:text-zinc-400">
                  {posts.length === 0
                    ? "No published articles yet."
                    : `No articles match “${applied}”. Try another search.`}
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
                  {filtered.map((post, index) => (
                    <motion.li
                      key={post.href}
                      initial={
                        reduceMotion ? false : { opacity: 0, y: 20 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.55,
                        ease: easeOutExpo,
                        delay: Math.min(index * 0.06, 0.24),
                      }}
                    >
                      <BlogPostCard post={post} />
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: easeOutExpo, delay: 0.1 }}
              className="min-w-0"
            >
              <BlogSidebar featured={featured} latest={latest} />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
