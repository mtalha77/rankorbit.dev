"use client";

import { motion } from "framer-motion";
import type { FaqItem } from "@/components/FAQs/faq-data";
import { customSoftwareColors } from "@/lib/design";

type FAQItemProps = {
  item: FaqItem;
  open: boolean;
  onToggle: () => void;
};

const POP_EASE = [0.22, 1, 0.36, 1] as const;

/** Bold the lead before the first colon on each line (e.g. Discovery: …). */
function AnswerBody({ answer }: { answer: string }) {
  const lines = answer.split("\n");

  return (
    <>
      {lines.map((line, index) => {
        const colon = line.indexOf(":");
        const hasLead = colon > 0 && colon <= 24;
        const lead = hasLead ? line.slice(0, colon + 1) : null;
        const rest = hasLead ? line.slice(colon + 1) : line;

        return (
          <span key={`${index}-${line.slice(0, 12)}`}>
            {index > 0 ? "\n" : null}
            {lead ? (
              <strong className="font-semibold text-[#0C1013] dark:text-white">
                {lead}
              </strong>
            ) : null}
            {rest}
          </span>
        );
      })}
    </>
  );
}

/** Interactive FAQ row — answer pops open on click. */
export function FAQItem({ item, open, onToggle }: FAQItemProps) {
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-button-${item.id}`;

  return (
    <motion.article
      className="w-full overflow-hidden rounded-2xl bg-white px-5 py-5 shadow-[0_12px_36px_-18px_rgba(12,16,19,0.22)] dark:bg-[#141414] dark:shadow-[0_12px_36px_-18px_rgba(0,0,0,0.55)] sm:rounded-[1.25rem] sm:px-7 sm:py-6 md:px-8"
      initial={false}
      animate={{
        scale: open ? 1.015 : 1,
        y: open ? -2 : 0,
      }}
      transition={{ duration: 0.35, ease: POP_EASE }}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-start justify-between gap-4 text-left sm:gap-6"
      >
        <h3 className="min-w-0 flex-1 pr-2 font-sans text-base font-bold leading-snug tracking-[-0.02em] text-[#0C1013] dark:text-white sm:text-lg md:text-[1.25rem] md:leading-[1.35]">
          {item.question}
        </h3>

        <span
          aria-hidden
          className="relative mt-0.5 flex size-7 shrink-0 items-center justify-center sm:mt-1 sm:size-8"
          style={{ color: customSoftwareColors.accent }}
        >
          {/* Horizontal bar always visible */}
          <motion.span
            className="absolute h-[2.5px] w-[1.1rem] rounded-full bg-current sm:w-5"
            initial={false}
          />
          {/* Vertical bar rotates away when open → plus becomes minus */}
          <motion.span
            className="absolute h-[2.5px] w-[1.1rem] rounded-full bg-current sm:w-5"
            initial={false}
            animate={{ rotate: open ? 0 : 90, opacity: open ? 0 : 1 }}
            transition={{ duration: 0.3, ease: POP_EASE }}
          />
        </span>
      </button>

      {/*
        The answer stays in the page at all times (collapsed when closed) so
        search engines can read every answer. Same motion as before.
      */}
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        inert={!open}
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: { height: "auto", opacity: 1, scale: 1, y: 0 },
          closed: { height: 0, opacity: 0, scale: 0.97, y: -4 },
        }}
        transition={{
          height: { duration: 0.4, ease: POP_EASE },
          opacity: { duration: 0.3, ease: POP_EASE },
          scale: { type: "spring", stiffness: 320, damping: 22 },
          y: { type: "spring", stiffness: 320, damping: 22 },
        }}
        className="origin-top overflow-hidden"
      >
        <p className="mt-4 max-w-[52rem] whitespace-pre-line pb-0.5 font-sans text-[0.9375rem] font-normal leading-[1.65] tracking-[-0.01em] text-[#5C5A57] dark:text-zinc-400 sm:mt-5 sm:text-base sm:leading-[1.7] md:text-[1.0625rem]">
          <AnswerBody answer={item.answer} />
        </p>
      </motion.div>
    </motion.article>
  );
}
