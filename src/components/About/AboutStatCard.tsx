import type { AboutCard } from "@/components/About/about-content";

/** Diagonal mint → forest fill used on accent About cards (Figma). */
const ACCENT_GRADIENT =
  "linear-gradient(to bottom left, #D0FAE4 0%, #8AF0AF 32%, #3DBF80 58%, #0E6B4F 82%, #026046 100%)";

/** Shared type — numbers unchanged; labels/body match size + weight across cards. */
const VALUE_CLASS =
  "font-sans text-[3.5rem] font-bold leading-none tracking-[-0.05em] sm:text-[4rem] lg:text-[4.75rem]";
const LABEL_CLASS =
  "font-sans text-lg font-medium leading-snug tracking-[-0.01em] sm:text-xl";
const DESC_CLASS =
  "max-w-[19rem] font-sans text-lg font-medium leading-snug tracking-[-0.01em] sm:text-xl";
const DESC_SURFACE = "text-[#52525C] dark:text-zinc-300";
const DESC_ACCENT = "text-white/90";
const STACK_GAP = "flex flex-col gap-3 sm:gap-3.5";

const TAG_PILL_CLASS =
  "shrink-0 rounded-full bg-[#EEEEEE] px-4 py-2 font-sans text-sm font-medium leading-none tracking-[-0.01em] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 sm:px-5 sm:py-2.5 sm:text-[0.9375rem] lg:px-6 lg:py-3 lg:text-base";

type AboutStatCardProps = {
  card: AboutCard;
};

/** First-card tag cells — seamless marquee (cells only). */
function TagMarqueeRow({
  tags,
  reverse = false,
  durationSec = 22,
}: {
  tags: readonly string[];
  reverse?: boolean;
  durationSec?: number;
}) {
  if (tags.length === 0) return null;

  // Repeat enough times so one half is always wider than the card.
  const copies = Math.max(4, Math.ceil(8 / tags.length));
  const half = Array.from({ length: copies }, () => tags).flat();
  const loop = [...half, ...half];
  const animationName = reverse ? "marquee-reverse" : "marquee";

  return (
    <div className="overflow-hidden">
      <ul
        className="flex w-max items-center gap-2.5 sm:gap-3 lg:gap-3.5 motion-reduce:animate-none"
        style={{
          animation: `${animationName} ${durationSec}s linear infinite`,
        }}
        aria-hidden
      >
        {loop.map((tag, index) => (
          <li key={`${tag}-${index}`} className={TAG_PILL_CLASS}>
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutStatCard({ card }: AboutStatCardProps) {
  const isAccent = card.variant === "accent";
  const hasTags = Boolean(card.tags);
  const valueLower = !card.tags && !card.label;
  const descTone = isAccent ? DESC_ACCENT : DESC_SURFACE;

  return (
    <article
      className={`relative flex min-h-[18rem] flex-col overflow-hidden rounded-[18px] sm:min-h-[20rem] md:min-h-[22rem] lg:min-h-[24rem] lg:rounded-[20px] ${
        isAccent
          ? "text-white"
          : "bg-white text-[#22211F] dark:bg-zinc-900 dark:text-white"
      } ${hasTags ? "pb-6 sm:pb-7 md:pb-8 lg:pb-9" : "p-6 sm:p-7 md:p-8 lg:p-9"}`}
      style={isAccent ? { backgroundImage: ACCENT_GRADIENT } : undefined}
    >
      {hasTags ? (
        <>
          <div className="relative overflow-hidden pt-6 sm:pt-7 md:pt-8 lg:pt-9">
            <div className="flex flex-col gap-3 sm:gap-3.5 lg:gap-4">
              <TagMarqueeRow
                tags={card.tags!.slice(0, 2)}
                durationSec={32}
              />
              <TagMarqueeRow
                tags={card.tags!.slice(2)}
                reverse
                durationSec={40}
              />
            </div>
            {/* Screen-reader labels (marquees are aria-hidden) */}
            <ul className="sr-only">
              {card.tags!.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white from-25% via-white/85 to-transparent dark:from-zinc-900 dark:via-zinc-900/85 sm:w-16 lg:w-[4.5rem]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white from-25% via-white/85 to-transparent dark:from-zinc-900 dark:via-zinc-900/85 sm:w-16 lg:w-[4.5rem]"
            />
          </div>
          <div
            className={`mt-auto px-6 pt-10 sm:px-7 sm:pt-12 md:px-8 lg:px-9 ${STACK_GAP}`}
          >
            <p className={VALUE_CLASS}>{card.value}</p>
            {card.label ? (
              <p className={`${LABEL_CLASS} text-[#22211F] dark:text-white`}>
                {card.label}
              </p>
            ) : null}
            <p className={`${DESC_CLASS} ${DESC_SURFACE}`}>{card.description}</p>
          </div>
        </>
      ) : valueLower ? (
        <>
          <div className={`mt-auto ${STACK_GAP}`}>
            <p className={VALUE_CLASS}>{card.value}</p>
            <p className={`${DESC_CLASS} ${descTone}`}>{card.description}</p>
          </div>
        </>
      ) : (
        <>
          <div className={STACK_GAP}>
            {card.label ? (
              <p className={`${LABEL_CLASS} ${DESC_ACCENT}`}>{card.label}</p>
            ) : null}
            <p className={VALUE_CLASS}>{card.value}</p>
          </div>
          <p className={`mt-auto ${DESC_CLASS} ${descTone}`}>{card.description}</p>
        </>
      )}
    </article>
  );
}
