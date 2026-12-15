"use client";

import { HangingQuickQuestions } from "@/components/DedicatedTeam/HangingQuickQuestions";
import { MVP_QUICK_ANSWER } from "@/components/MvpDevelopment/content";

/** Quick Questions — hanging pinned cards on a curve. */
export function MvpQuickAnswer() {
  return (
    <HangingQuickQuestions
      title={MVP_QUICK_ANSWER.title}
      subtitle={MVP_QUICK_ANSWER.description}
      titleId="mvp-quick-answer-heading"
      items={MVP_QUICK_ANSWER.items}
      stackedTitle
    />
  );
}
