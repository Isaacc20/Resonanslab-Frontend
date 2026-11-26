import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { getCardSurfaceClasses, useSectionVariant } from './Section';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  surface?: 'card' | 'alt';
}

/**
 * Large borderless accordion rows separated by space, solid fill contrast, and soft shadow.
 * Uses thick 4px-stroke plus/minus geometry—no thin hairlines.
 */
export function Accordion({ items, surface }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();
  const sectionVariant = useSectionVariant();
  const effectiveVariant = surface ? (surface === 'alt' ? 'alt' : 'base') : sectionVariant;
  const rowBg = getCardSurfaceClasses(effectiveVariant);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}-${item.question.slice(0, 12).replace(/\W+/g, '')}`;
        const buttonId = `faq-button-${idx}-${item.question.slice(0, 12).replace(/\W+/g, '')}`;

        return (
          <div key={item.question} className={`rounded-[20px] ${rowBg} overflow-hidden`}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="res-focus flex w-full items-center justify-between gap-6 px-7 py-6 sm:px-9 sm:py-7 text-left cursor-pointer rounded-[20px]"
            >
              <span className="text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-[var(--text-primary)]">
                {item.question}
              </span>

              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#4B0082] text-[#EFEFEF] dark:bg-[#3B0066]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <line
                    x1="4"
                    y1="12"
                    x2="20"
                    y2="12"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {!isOpen && (
                    <line
                      x1="12"
                      y1="4"
                      x2="12"
                      y2="20"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-7 pb-7 sm:px-9 sm:pb-8 pt-0">
                    <p className="max-w-[68ch] text-base sm:text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
