import Image from "next/image";
import Link from "next/link";
import { BLOG_PAGE } from "@/components/BlogPage/content";
import type { PublicBlogDetail } from "@/lib/blog/map-public";
import { sectionPaddingX } from "@/lib/design";
import { AUTHOR } from "@/lib/seo/site";
import { LiquidHeart } from "@/components/motion/LiquidHeart";
import { Magnetic } from "@/components/motion/Magnetic";

type BlogDetailProps = {
  post: PublicBlogDetail;
};

function AuthorAvatar({ size }: { size: "sm" | "md" }) {
  const box = size === "sm" ? "size-10 text-sm" : "size-14 text-base";
  if (AUTHOR.image) {
    return (
      <Image
        src={AUTHOR.image}
        alt={AUTHOR.name}
        width={size === "sm" ? 40 : 56}
        height={size === "sm" ? 40 : 56}
        className={`${box} shrink-0 rounded-full object-cover`}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={`${box} flex shrink-0 items-center justify-center rounded-full bg-[#05FF85] font-sans font-bold text-[#0a0a0a]`}
    >
      {AUTHOR.initials}
    </span>
  );
}

/** Per-slug article detail: text left, cover right, then rich body. */
export function BlogDetail({ post }: BlogDetailProps) {
  const { detail } = BLOG_PAGE;

  return (
    <article className="relative w-full max-w-[100vw] bg-[#F7F6F2] dark:bg-[#0d0d0d]">
      <header className="relative w-full overflow-hidden bg-[#0a0a0a] pt-[5.75rem] pb-10 sm:pt-[6.25rem] sm:pb-12 md:pt-[7rem] md:pb-14">
        <div
          className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
        >
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
            <div className="min-w-0 text-left">
              <div className="mb-4 flex flex-wrap items-center gap-3 font-sans text-sm text-white/70">
                <span>{post.category}</span>
                <span aria-hidden>·</span>
                <span>{post.date}</span>
                <span aria-hidden>·</span>
                <span>{post.readingTime}</span>
              </div>
              <h1 className="font-sans text-[clamp(1.85rem,4.2vw,3.15rem)] font-bold leading-[1.12] tracking-[0.02em] text-white">
                {post.title}
              </h1>
              <p className="mt-5 max-w-xl font-sans text-base leading-[1.65] tracking-[-0.01em] text-white/75 sm:text-lg">
                {post.summary}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <AuthorAvatar size="sm" />
                <div className="font-sans text-sm leading-tight">
                  <p className="text-white">
                    By{" "}
                    <a
                      href={AUTHOR.url}
                      rel="author noopener noreferrer"
                      target="_blank"
                      className="font-semibold text-white transition hover:text-[#05FF85]"
                    >
                      {AUTHOR.name}
                    </a>
                  </p>
                  <p className="mt-1 text-white/60">
                    Rank Orbit Dev
                    {post.updatedAt && post.updatedAt !== post.date ? ` · Updated ${post.updatedAt}` : ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative min-w-0">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src={post.imageSrc}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`mx-auto w-full max-w-[100rem] py-12 sm:py-14 md:py-16 ${sectionPaddingX.portfolio}`}
      >
        <div className="mx-auto max-w-3xl">
          <div
            className="blog-prose font-sans text-base leading-[1.75] tracking-[-0.01em] text-[#555555] dark:text-zinc-300 sm:text-lg [&_a]:text-[#049B56] [&_a]:underline [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-[0.02em] [&_h2]:text-[#0C1013] dark:[&_h2]:text-white sm:[&_h2]:text-2xl [&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0C1013] dark:[&_h3]:text-white [&_li]:my-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-4 [&_strong]:text-[#0C1013] dark:[&_strong]:text-white [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <div className="mt-12 flex justify-center">
            <LiquidHeart storageKey={`ro-blog-liked:${post.slug}`} label="Found this useful?" />
          </div>

          <aside
            aria-label="About the author"
            className="mt-12 flex gap-4 rounded-2xl border border-zinc-200/90 bg-white p-5 sm:gap-5 sm:p-6 dark:border-white/10 dark:bg-white/5"
          >
            <AuthorAvatar size="md" />
            <div className="min-w-0 font-sans">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#555] uppercase dark:text-zinc-400">
                Written by
              </p>
              <p className="mt-1 text-lg font-bold text-[#0C1013] dark:text-white">{AUTHOR.name}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#555] dark:text-zinc-300">{AUTHOR.bio}</p>
              <a
                href={AUTHOR.url}
                rel="author noopener noreferrer"
                target="_blank"
                className="mt-3 inline-flex text-[15px] font-medium text-[#049B56] underline underline-offset-4 transition hover:text-[#0C1013] dark:text-[#05FF85] dark:hover:text-white"
              >
                Connect on LinkedIn
              </a>
            </div>
          </aside>

          {post.tags.length > 0 ? (
            <div className="mt-10 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-[#555] dark:border-white/20 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-12 flex flex-col gap-3 border-t border-zinc-200/90 pt-8 sm:mt-14 sm:flex-row sm:items-center sm:gap-4 dark:border-white/10">
            <Link
              href={detail.backHref}
              className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 bg-transparent px-7 text-[15px] font-medium text-[#22211F] transition hover:border-[#049B56]/45 dark:border-white/25 dark:text-white dark:hover:border-[#05FF85]/50 sm:h-14 sm:text-[16px]"
            >
              {detail.backLabel}
            </Link>
            <Magnetic>
              <Link
                href={detail.ctaHref}
                className="cssbuttons-io inline-flex h-12 items-center justify-center px-7 text-[15px] font-semibold sm:h-14 sm:text-[16px]"
              >
                <span>{detail.ctaLabel}</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </article>
  );
}
