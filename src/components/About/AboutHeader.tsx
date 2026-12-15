import {
  ABOUT_DESCRIPTION,
  ABOUT_HEADING,
} from "@/components/About/about-content";

type AboutHeaderProps = {
  heading?: string;
  description?: string;
  headingId?: string;
};

/** Title + intro copy — left/right split matching Figma About Us. */
export function AboutHeader({
  heading = ABOUT_HEADING,
  description = ABOUT_DESCRIPTION,
  headingId = "about-heading",
}: AboutHeaderProps) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-20 lg:gap-28">
      <h2
        id={headingId}
        className="shrink-0 font-sans text-[3rem] font-bold leading-none tracking-[0.02em] text-[#22211F] dark:text-white sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.25rem]"
      >
        {heading}
      </h2>
      <p className="w-full max-w-[38rem] font-sans text-lg font-normal leading-[1.65] tracking-[-0.01em] text-[#0C1013] dark:text-zinc-400 md:w-[46%] md:max-w-[42rem] md:pt-4 md:text-xl md:leading-[1.65] lg:text-[1.375rem] lg:leading-[1.6]">
        {description}
      </p>
    </div>
  );
}
