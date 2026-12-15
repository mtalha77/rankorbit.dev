import { TeamComposition } from "@/components/Team/TeamComposition";
import { sectionPaddingX } from "@/lib/design";

type TeamProps = {
  /**
   * `overlap` pulls up under the previous homepage section.
   * `standalone` uses normal section padding (e.g. /about).
   */
  spacing?: "overlap" | "standalone";
  /** Optional copy override (e.g. /about page). */
  description?: string;
};

/**
 * Homepage THE TEAM — Figma Rank-Dev (343-6021):
 * oversized THE/TEAM wordmark with description + staggered portraits.
 * Static UI only.
 */
export function Team({ spacing = "overlap", description }: TeamProps) {
  const spacingClass =
    spacing === "standalone"
      ? "pt-16 pb-16 sm:pt-20 sm:pb-20 md:pt-24 md:pb-24"
      : "-mt-6 pt-0 pb-8 sm:-mt-8 sm:pb-10 md:-mt-10 md:pb-12 lg:-mt-14 lg:pb-14";

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className={`w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] dark:bg-[#0a0a0a] ${spacingClass}`}
    >
      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <TeamComposition description={description} />
      </div>
    </section>
  );
}
