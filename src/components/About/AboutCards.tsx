import { ABOUT_CARDS } from "@/components/About/about-content";
import { AboutStatCard } from "@/components/About/AboutStatCard";

/** Three About stat cards: desktop row, mobile stack. On tablets the last card spans the row. */
export function AboutCards() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 sm:[&>*:last-child]:col-span-2 lg:grid-cols-3 lg:gap-3.5 lg:[&>*:last-child]:col-span-1 xl:gap-4">
      {ABOUT_CARDS.map((card) => (
        <AboutStatCard key={card.id} card={card} />
      ))}
    </div>
  );
}
