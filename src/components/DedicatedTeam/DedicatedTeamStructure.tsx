import { TeamComposition } from "@/components/Team/TeamComposition";
import { sectionPaddingX } from "@/lib/design";

/**
 * Dedicated page team block — same composition as the landing THE TEAM section.
 */
export function DedicatedTeamStructure() {
  return (
    <section
      id="team-structure"
      aria-labelledby="team-heading"
      className="w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <TeamComposition />
      </div>
    </section>
  );
}
