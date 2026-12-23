import Image from "next/image";
import type { FeaturedOutlet } from "@/components/FeaturedIn/featured-in-data";

type FeaturedInCardProps = {
  outlet: FeaturedOutlet;
};

/** Equal-size press card — white surface, prominent logo, clickable article link. */
export function FeaturedInCard({ outlet }: FeaturedInCardProps) {
  return (
    <a
      href={outlet.href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      aria-label={`Read our press release on ${outlet.name} (opens in a new tab)`}
      className="group flex h-full min-h-[188px] cursor-pointer flex-col rounded-[18px] border border-[#0C1013]/10 bg-white p-4 shadow-[0_10px_28px_-22px_rgba(12,16,19,0.35)] transition duration-300 hover:-translate-y-0.5 hover:border-[#0C1013]/22 hover:shadow-[0_18px_40px_-24px_rgba(12,16,19,0.4)] sm:min-h-[200px] sm:rounded-[20px] sm:p-5"
    >
      <div className="flex items-start">
        <span className="relative flex h-[4.25rem] w-full max-w-[11.5rem] items-center sm:h-[4.75rem] sm:max-w-[12.5rem]">
          <Image
            src={outlet.logoSrc}
            alt={`${outlet.name} logo`}
            fill
            sizes="220px"
            className="object-contain object-left opacity-100 transition duration-300 group-hover:scale-[1.03]"
            unoptimized
          />
        </span>
      </div>

      <div className="mt-auto pt-5">
        <p className="line-clamp-2 font-sans text-[14px] font-semibold leading-snug tracking-[-0.01em] text-[#0C1013] sm:text-[15px]">
          {outlet.name}
        </p>
        <p className="mt-1 font-sans text-[12px] font-medium text-[#757472] transition group-hover:text-[#0C1013] sm:text-[13px]">
          Read article
          <span
            aria-hidden
            className="ml-1 inline-block transition group-hover:translate-x-0.5"
          >
            →
          </span>
        </p>
      </div>
    </a>
  );
}
