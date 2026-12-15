"use client";

import type { IndustryRow } from "@/components/Industries/industries-content";
import { IndustryItem } from "@/components/Industries/IndustryItem";

type IndustryListProps = {
  industries: readonly IndustryRow[];
  activeIndex: number;
  side: "left" | "right";
};

/**
 * Pinned side labels — overlaid in one slot; active unblurs, others stay blurred/hidden.
 */
export function IndustryList({
  industries,
  activeIndex,
  side,
}: IndustryListProps) {
  return (
    <div className="relative z-20 flex min-h-[8rem] w-full min-w-0 items-center self-stretch overflow-hidden">
      {industries.map((industry, index) => (
        <IndustryItem
          key={industry.id}
          industry={industry}
          active={index === activeIndex}
          side={side}
          pinned
        />
      ))}
    </div>
  );
}
