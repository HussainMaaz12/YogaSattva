"use client";

import React, { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionListItem = {
  id: string;
  question: React.ReactNode;
  answer: React.ReactNode;
};

interface AccordionListProps {
  items: readonly AccordionListItem[];
  answerClassName?: string;
  defaultOpenId?: string | null;
  questionClassName?: string;
}

export function AccordionList({
  items,
  answerClassName,
  defaultOpenId = null,
  questionClassName,
}: AccordionListProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const baseId = useId();

  return (
    <div className="border-t border-border/50">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-${item.id}-trigger`;
        const panelId = `${baseId}-${item.id}-panel`;

        return (
          <div key={item.id} className="border-b border-border/50">
            <button
              id={triggerId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between py-6 md:py-8 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm group"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span
                className={cn(
                  "font-display text-lg md:text-xl lg:text-2xl tracking-tight text-text-primary pr-8 transition-colors duration-300 group-hover:text-accent-sage-dark",
                  questionClassName
                )}
              >
                {item.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                className="shrink-0 text-text-secondary"
                aria-hidden="true"
              >
                <ChevronDown className="w-5 h-5" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "font-body text-sm md:text-base text-text-secondary leading-relaxed pb-8 max-w-3xl",
                      answerClassName
                    )}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
