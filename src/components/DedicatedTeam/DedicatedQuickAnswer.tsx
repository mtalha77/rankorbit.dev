"use client";

import { HangingQuickQuestions } from "@/components/DedicatedTeam/HangingQuickQuestions";
import { DEDICATED_QUICK_ANSWER } from "@/components/DedicatedTeam/content";

/** Quick Questions — hanging pinned cards on a curve. */
export function DedicatedQuickAnswer() {
  return (
    <HangingQuickQuestions
      title={DEDICATED_QUICK_ANSWER.title}
      subtitle={DEDICATED_QUICK_ANSWER.description}
      titleId="dedicated-quick-answer-heading"
      items={DEDICATED_QUICK_ANSWER.items}
      stackedTitle
    />
  );
}
