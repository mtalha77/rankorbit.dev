import type { TechnologyService } from "@/components/TechnologyServices/technology-services-content";
import { TechnologyServiceIcon } from "@/components/TechnologyServices/TechnologyServiceIcons";
import { radius } from "@/lib/design";

/** Same mint → forest fill as About accent cards on the site. */
const HOVER_GRADIENT =
  "linear-gradient(to bottom left, #D0FAE4 0%, #8AF0AF 32%, #3DBF80 58%, #0E6B4F 82%, #026046 100%)";

type TechnologyServiceCardProps = {
  service: TechnologyService;
  /** 0-based card index in the services grid */
  index?: number;
};

export function TechnologyServiceCard({
  service,
  index = 0,
}: TechnologyServiceCardProps) {
  // Cards 2–6 (indices 1–5): nudge heading slightly lower
  const lowerHeading = index >= 1 && index <= 5;

  return (
    <article
      className={`group relative flex h-full min-h-[17.5rem] min-w-0 flex-col overflow-hidden border border-zinc-200 bg-white p-5 text-[#22211F] shadow-[0px_0px_15px_rgba(0,0,0,0.06)] ring-1 ring-zinc-200/80 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0px_12px_28px_rgba(0,0,0,0.12)] hover:ring-transparent sm:min-h-[21rem] sm:p-6 md:min-h-[22.5rem] lg:min-h-[24rem] dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:shadow-none dark:ring-white/5 dark:hover:border-transparent dark:hover:shadow-[0px_12px_28px_rgba(0,0,0,0.45)] dark:hover:ring-transparent ${radius.card16Class} ${
        service.selected
          ? "border-[#3B82F6] ring-[#3B82F6]/30 dark:border-[#3B82F6] dark:ring-[#3B82F6]/40"
          : ""
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundImage: HOVER_GRADIENT }}
      />

      <div className="relative z-10 size-14 shrink-0 overflow-hidden rounded-[10px] sm:size-16 sm:rounded-xl">
        <TechnologyServiceIcon id={service.icon} />
      </div>

      <div className="relative z-10 mt-auto flex w-full flex-col pt-20 sm:pt-24 md:pt-28">
        <h3
          className={`flex min-h-0 items-center font-sans text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-[#22211F] transition-colors duration-300 group-hover:text-white sm:min-h-[4.5rem] sm:text-2xl md:min-h-[4.75rem] md:text-[1.65rem] dark:text-white ${
            lowerHeading ? "pt-2 sm:pt-2.5" : ""
          }`}
        >
          {service.title}
        </h3>

        <p className="mt-3 min-h-0 font-sans text-[1rem] leading-[1.65] tracking-[-0.01em] text-[#757472] transition-colors duration-300 group-hover:text-white/90 sm:mt-3.5 sm:min-h-[7rem] sm:text-lg md:text-[1.1875rem] dark:text-zinc-400">
          {service.description}
        </p>
      </div>
    </article>
  );
}
