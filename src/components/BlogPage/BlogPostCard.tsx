import Image from "next/image";
import Link from "next/link";
import type { PublicBlogCard } from "@/lib/blog/map-public";

type BlogPostCardProps = {
  post: PublicBlogCard;
};

/** Image guide card — Rank Orbit chip + title over a bottom gradient. */
export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link
      href={post.href}
      className="ro-skeleton group relative flex aspect-[16/10] w-full flex-col overflow-hidden rounded-2xl"
    >
      <Image
        src={post.imageSrc}
        alt={post.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 28vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5"
      />

      <span className="relative z-10 mt-3 ml-3 inline-flex w-fit rounded-full border border-white/25 bg-black/35 px-3 py-1.5 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:mt-3.5 sm:ml-3.5">
        {post.meta}
      </span>

      <div className="relative z-10 mt-auto px-3 pb-2.5 pt-1.5 sm:px-3.5 sm:pb-3">
        <h3 className="font-sans text-base font-bold leading-snug tracking-[0.02em] text-white sm:text-lg">
          {post.title}
        </h3>
        <span className="mt-1 inline-flex items-center gap-1.5 font-sans text-sm font-semibold tracking-[-0.01em] text-[#05FF85]">
          Read article
          <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}
