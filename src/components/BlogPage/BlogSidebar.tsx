import Image from "next/image";
import Link from "next/link";
import { BLOG_PAGE } from "@/components/BlogPage/content";
import type { PublicBlogCard } from "@/lib/blog/map-public";

type BlogSidebarProps = {
  featured: readonly PublicBlogCard[];
  latest: readonly PublicBlogCard[];
};

function SidebarHeading({ children }: { children: string }) {
  return (
    <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#94928E] dark:text-zinc-500">
      {children}
    </p>
  );
}

function SidebarItem({ post }: { post: PublicBlogCard }) {
  return (
    <Link href={post.href} className="group flex items-start gap-3.5">
      <span className="relative size-[4.25rem] shrink-0 overflow-hidden rounded-xl sm:size-[4.5rem]">
        <Image
          src={post.imageSrc}
          alt={post.title}
          fill
          sizes="72px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="min-w-0 pt-0.5">
        <span className="block font-sans text-xs tracking-[-0.01em] text-[#94928E] dark:text-zinc-500 sm:text-sm">
          {post.meta} · {post.date}
        </span>
        <span className="mt-1 block font-sans text-sm font-semibold leading-snug tracking-[-0.01em] text-[#0C1013] transition-colors group-hover:text-[#049B56] dark:text-white dark:group-hover:text-[#05FF85] sm:text-base">
          {post.title}
        </span>
      </span>
    </Link>
  );
}

/** Featured + Latest lists for the blog index sidebar. */
export function BlogSidebar({ featured, latest }: BlogSidebarProps) {
  const { sidebar } = BLOG_PAGE;

  return (
    <aside className="flex flex-col gap-10 rounded-2xl border border-zinc-200/90 bg-[#F7F6F2] p-6 dark:border-white/10 dark:bg-[#141414] sm:p-7 lg:gap-11">
      <div>
        <SidebarHeading>{sidebar.featuredTitle}</SidebarHeading>
        <ul className="flex flex-col gap-5">
          {featured.map((post) => (
            <li key={`featured-${post.href}`}>
              <SidebarItem post={post} />
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-zinc-200/90 pt-8 dark:border-white/10">
        <SidebarHeading>{sidebar.latestTitle}</SidebarHeading>
        <ul className="flex flex-col gap-5">
          {latest.map((post) => (
            <li key={`latest-${post.href}`}>
              <SidebarItem post={post} />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
