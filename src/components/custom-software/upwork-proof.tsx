import Image from "next/image";

/**
 * Upwork agency proof, linked to the public agency profile.
 * - "Top Rated Plus" is the badge shown on the agency profile (checked 23 Dec 2026).
 * - "Top 1% in the United States by revenue" is a third-party ranking (UpHunt, December 2026:
 *   #210 of 29,599 US agencies). It moves monthly, so re-check it and update the date here.
 */
export const UPWORK_AGENCY_URL = "https://www.upwork.com/agencies/rankorbitdev/";
export const UPWORK_RANK_LINE = "Top 1% of Upwork agencies in the United States by revenue";
export const UPWORK_RANK_SOURCE = "UpHunt ranking, December 2026";

export function UpworkProof({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <a
      href={UPWORK_AGENCY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex max-w-lg items-center gap-3 text-left ${className}`}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
        <Image src="/upwork_logo.png" alt="Upwork" width={200} height={200} className="size-full object-contain" />
      </span>
      <span>
        <span className={`block text-[15px] leading-snug font-semibold sm:text-[16px] ${onDark ? "text-white" : "text-[#0C1013]"}`}>
          {UPWORK_RANK_LINE}
        </span>
        <span className={`block text-[13px] leading-snug sm:text-[14px] ${onDark ? "text-white/70" : "text-[#555555]"}`}>
          Top Rated Plus agency. {UPWORK_RANK_SOURCE}.{" "}
          <span className={`font-semibold underline underline-offset-4 ${onDark ? "text-[#05FF85]" : "text-[#049B56]"}`}>
            View our Upwork profile
          </span>
        </span>
      </span>
    </a>
  );
}
