import {
  TEAM_DESCRIPTION,
  TEAM_HEADING_ACCENT,
  TEAM_HEADING_LEAD,
  TEAM_MEMBERS,
} from "@/components/Team/team-content";
import { TeamMemberCard } from "@/components/Team/TeamMemberCard";

const [member1, member2, member3, member4, member5, member6] = TEAM_MEMBERS;

/**
 * THE / TEAM wordmark — Glass Lift on hover (rises + color shift).
 * No horizontal slide/scale so letters stay on-page.
 */
function TeamWordmark({
  className = "",
  fontSize,
  /** Mobile: lock the desktop hover colors */
  bright = false,
}: {
  className?: string;
  fontSize?: string;
  bright?: boolean;
}) {
  return (
    <p
      aria-hidden
      className={`group/wm relative w-fit cursor-default font-sans font-bold uppercase leading-[0.8] tracking-[-0.04em] transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 ${className}`}
      style={fontSize ? { fontSize } : undefined}
    >
      <span
        className={`relative block w-fit whitespace-nowrap transition-colors duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          bright
            ? "text-[#0C1013] dark:text-zinc-300"
            : "text-[#C8C6C1] group-hover/wm:text-[#0C1013] dark:text-zinc-600 dark:group-hover/wm:text-zinc-300"
        }`}
      >
        {TEAM_HEADING_LEAD}
      </span>
      {/* ~1em ≈ start of E in “THE” — light green at rest, true accent on hover */}
      <span
        className={`relative mt-[-0.04em] block w-fit whitespace-nowrap transition-colors duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          bright
            ? "text-[#05FF85]"
            : "text-[#9AF5C4] group-hover/wm:text-[#05FF85]"
        }`}
        style={{ paddingLeft: "1em" }}
      >
        {TEAM_HEADING_ACCENT}
      </span>
    </p>
  );
}

/**
 * Single Figma-style composition: wordmark + staggered portraits.
 * Stacked grid below xl; absolute stage from xl+.
 */
export function TeamComposition({
  description = TEAM_DESCRIPTION,
}: {
  description?: string;
} = {}) {
  return (
    <div className="relative w-full">
      <h2 id="team-heading" className="sr-only">
        {TEAM_HEADING_LEAD} {TEAM_HEADING_ACCENT}
      </h2>

      {/* Below xl — 2×3 staggered grid (Akhtar 2nd, Ahsan 3rd) */}
      <div className="relative xl:hidden">
        <p className="mb-6 max-w-[22rem] font-sans text-[0.9375rem] font-normal leading-[1.55] tracking-[-0.01em] text-[#5C5A57] dark:text-zinc-400 sm:mb-8 sm:ml-auto sm:max-w-[24rem] sm:text-base md:max-w-[28rem]">
          {description}
        </p>

        <div className="max-w-full overflow-x-clip">
          <TeamWordmark bright fontSize="clamp(4.75rem, 28vw, 9.5rem)" />
        </div>

        <ul className="relative z-10 mt-6 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-8 sm:gap-x-5 sm:gap-y-6 md:gap-x-6 md:gap-y-8">
          <li>
            <TeamMemberCard member={member1} />
          </li>
          <li className="pt-10 sm:pt-14">
            <TeamMemberCard member={member3} />
          </li>
          <li>
            <TeamMemberCard member={member5} />
          </li>
          <li className="pt-8 sm:pt-12">
            <TeamMemberCard member={member2} />
          </li>
          <li>
            <TeamMemberCard member={member4} />
          </li>
          <li className="pt-8 sm:pt-12">
            <TeamMemberCard member={member6} />
          </li>
        </ul>
      </div>

      {/* xl+ desktop stage — portraits sit below the wordmark + description */}
      <div
        className="relative hidden min-h-[62rem] w-full xl:block xl:min-h-[68rem]"
        style={{ containerType: "inline-size" }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-[22%] bottom-[4%] flex flex-col justify-between"
          aria-hidden
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="h-px w-full bg-[#D8D5CE] dark:bg-white/10"
            />
          ))}
        </div>

        <TeamWordmark className="absolute top-[-10%] left-0 z-[5] [font-size:32cqw] xl:[font-size:33cqw] 2xl:[font-size:34cqw]" />

        <p className="absolute top-[11%] left-[54%] z-30 max-w-[20rem] -translate-y-1/2 font-sans text-[1rem] font-normal leading-[1.55] tracking-[-0.01em] text-[#5C5A57] dark:text-zinc-400 xl:left-[56%] xl:max-w-[22rem] xl:text-[1.0625rem] 2xl:left-[51%] 2xl:max-w-[26rem] 2xl:text-[1.125rem]">
          {description}
        </p>

        <div className="absolute top-[33%] left-[3%] z-10 w-[13.5%] max-w-[12.5rem]">
          <TeamMemberCard member={member1} />
        </div>
        <div className="absolute top-[48%] left-[34%] z-20 w-[14%] max-w-[13rem]">
          <TeamMemberCard member={member3} />
        </div>
        <div className="absolute top-[54%] left-[68%] z-10 w-[13.5%] max-w-[12.5rem] xl:left-[69%] 2xl:left-[70%]">
          <TeamMemberCard member={member5} />
        </div>

        <div className="absolute top-[56%] left-[16%] z-10 w-[13.5%] max-w-[12.5rem]">
          <TeamMemberCard member={member2} />
        </div>
        <div className="absolute top-[66%] left-[51%] z-20 w-[14%] max-w-[13rem] 2xl:left-[52%]">
          <TeamMemberCard member={member4} />
        </div>
        <div className="absolute top-[72%] left-[85%] z-10 w-[13.5%] max-w-[12.5rem] xl:left-[87%] 2xl:left-auto 2xl:right-[1.5%]">
          <TeamMemberCard member={member6} />
        </div>
      </div>
    </div>
  );
}
