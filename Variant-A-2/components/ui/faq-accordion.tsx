"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { FaqItem } from "@/content/site-copy";
import { useLanguage } from "@/lib/language-context";

function FaqItemComponent({ question, answer }: FaqItem) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="card">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full cursor-pointer items-start justify-between gap-4 text-left text-lg font-semibold"
        aria-expanded={isOpen}
      >
        <span>{t(question)}</span>
        <motion.span
          className="copy-soft mt-0.5 shrink-0 text-xl"
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: "easeOut" }}
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ overflow: "hidden" }}
          >
            <p className="copy-muted mt-4 pb-1 text-base leading-7">{t(answer)}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type FaqAccordionProps = {
  items: readonly FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <FaqItemComponent key={item.question} question={item.question} answer={item.answer} />
      ))}
      {/* key uses raw bilingual string so it is stable across language switches */}
    </div>
  );
}
