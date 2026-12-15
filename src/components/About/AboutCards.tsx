import { ABOUT_CARDS } from "@/components/About/about-content";
import { AboutStatCard } from "@/components/About/AboutStatCard";

/** Four equal About stat cards — desktop row, mobile stack. */
export function AboutCards() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4 lg:gap-3.5 xl:gap-4">
      {ABOUT_CARDS.map((card) => (
        <AboutStatCard key={card.id} card={card} />
      ))}
    </div>
  );
}
