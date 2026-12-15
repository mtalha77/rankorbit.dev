"use client";

import { HangingQuickQuestions } from "@/components/DedicatedTeam/HangingQuickQuestions";
import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";

/** Quick Questions — hanging pinned cards on a curve. */
export function SubQuickAnswer() {
  const { slug, quickAnswer: data } = useServiceSectionData();

  return (
    <HangingQuickQuestions
      title={data.title}
      subtitle={data.description}
      titleId={`${slug}-quick-answer-heading`}
      items={data.items}
      stackedTitle
    />
  );
}
