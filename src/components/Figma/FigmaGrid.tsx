import { FigmaCard } from "@/components/Figma/FigmaCard";
import type { FigmaItem } from "@/lib/figma";

type FigmaGridProps = {
  items: readonly FigmaItem[];
  /** How many leading cards get high fetch priority. */
  priorityCount?: number;
};

/** Responsive 1 → 3 column grid of Figma cards. */
export function FigmaGrid({ items, priorityCount = 3 }: FigmaGridProps) {
  return (
    <ul className="grid list-none grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:gap-8">
      {items.map((item, index) => (
        <li
          key={item.id}
          className="min-w-0 sm:max-lg:[&:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&:last-child:nth-child(odd)]:mx-auto sm:max-lg:[&:last-child:nth-child(odd)]:w-full sm:max-lg:[&:last-child:nth-child(odd)]:max-w-[calc((100%-1.5rem)/2)]"
        >
          <FigmaCard item={item} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
