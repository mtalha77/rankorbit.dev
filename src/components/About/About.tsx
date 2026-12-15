import { AboutCards } from "@/components/About/AboutCards";
import { AboutHeader } from "@/components/About/AboutHeader";
import { sectionPaddingX } from "@/lib/design";

type AboutProps = {
  /** Override default “About us” heading (e.g. “Who we are” on /about). */
  heading?: string;
  description?: string;
  sectionId?: string;
  headingId?: string;
};

/**
 * Homepage About Us — static layout pass matching Figma Rank-Dev.
 * Also reused on /about with identity-focused heading copy.
 */
export function About({
  heading,
  description,
  sectionId = "about",
  headingId = "about-heading",
}: AboutProps) {
  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className="w-full max-w-[100vw] overflow-x-clip bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24 lg:py-[7.5rem]"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col gap-12 md:gap-14 lg:gap-16 ${sectionPaddingX.portfolio}`}
      >
        <AboutHeader
          heading={heading}
          description={description}
          headingId={headingId}
        />
        <AboutCards />
      </div>
    </section>
  );
}
