import { useEffect, useState } from 'react';
import { FAQ_GROUPS } from '../config/faqData';
import { PROGRAM_NAME } from '../config/site';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import { PrivacyNote } from '../components/PrivacyNote';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { LogoFragment } from '../components/LogoFragment';
import { FinalCta } from '../components/FinalCta';

export function FaqPage() {
  usePageMeta({
    title: 'FAQ — Resonans',
    description: `Answers to common questions about Beyond the paper, the Research Help Desk, ${PROGRAM_NAME} pricing, data analysis help, and how calls work.`,
  });

  const [activeGroupId, setActiveGroupId] = useState<string>(FAQ_GROUPS[0]?.id ?? 'faq-group-1');

  useEffect(() => {
    const elements = FAQ_GROUPS.map((g) => document.getElementById(g.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveGroupId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToGroup = (id: string) => {
    setActiveGroupId(id);
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      <Panel className="py-24 sm:py-32">
        <LogoFragment crop="hero-right" onPurple parallax />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">FAQ</p>
            <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
              Straight <span className="text-[#D94FB5]">answers.</span>
            </h1>
            <p className="max-w-xl text-lg sm:text-xl font-normal text-[#EFEFEF]/90">
              Everything students ask before booking a free check or starting {PROGRAM_NAME}.
            </p>
          </div>

          <div className="lg:col-span-5">
            <IllustrationSlot
              illustrationKey="faq-header"
              className="aspect-[16/11] w-full rounded-[20px] shadow-[0_24px_48px_-16px_rgba(15,0,26,0.45)]"
            />
          </div>
        </div>
      </Panel>

      <Section variant="base">
        {/* Sticky horizontal group chip bar below header for mobile & tablet (<1024px) */}
        <div className="sticky top-[76px] z-30 lg:hidden -mx-6 sm:-mx-8 px-6 sm:px-8 py-3 mb-8 bg-[var(--surface-base)]/95 backdrop-blur-md">
          <div
            role="navigation"
            aria-label="Jump to a question group"
            className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1"
          >
            {FAQ_GROUPS.map((group) => {
              const isActive = activeGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => scrollToGroup(group.id)}
                  className={`res-focus shrink-0 inline-flex items-center rounded-[12px] px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#4B0082] text-[#EFEFEF]'
                      : 'bg-[var(--surface-card)] card-shadow text-[var(--text-primary)]'
                  }`}
                >
                  {group.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* No FadeUp wrapper around sticky layout so position: sticky works cleanly */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Desktop Sticky Left Column (>= 1024px): Heading + 4-group jump list + yellow Book a free check CTA */}
          <aside className="hidden lg:flex lg:flex-col lg:col-span-4 lg:sticky lg:top-[100px] lg:self-start lg:max-h-[calc(100vh-124px)] lg:overflow-y-auto space-y-7 pr-1">
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                All questions
              </p>
              <h2 className="display-heading text-2xl sm:text-3xl font-bold">
                Clear rules, honest scope.
              </h2>
            </div>

            <nav aria-label="Jump to a question group" className="flex flex-col gap-2.5">
              {FAQ_GROUPS.map((group, idx) => {
                const isActive = activeGroupId === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => scrollToGroup(group.id)}
                    className={`res-focus flex items-center gap-3 rounded-[12px] px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#4B0082] text-[#EFEFEF] card-shadow'
                        : 'bg-[var(--surface-card)] card-shadow text-[var(--text-primary)] hover:bg-[#4B0082]/10 dark:hover:bg-[#2C004D]'
                    }`}
                  >
                    <span
                      className={`tabular-nums ${
                        isActive ? 'text-[#D94FB5]' : 'text-[#9C0075] dark:text-[#D94FB5]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{group.name}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-2 space-y-3">
              <Button
                variant="primary"
                isHelpDesk
                trackEvent="help_desk_click"
                pageName="faq:sticky"
                fullWidth
              >
                Book a free call
              </Button>
              <PrivacyNote />
            </div>
          </aside>

          {/* Mobile/tablet section intro */}
          <div className="lg:hidden space-y-3 mb-2">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              All questions
            </p>
            <h2 className="display-heading text-2xl sm:text-3xl font-bold">
              Clear rules, honest scope.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-14">
            {FAQ_GROUPS.map((group, idx) => (
              <section
                key={group.id}
                id={group.id}
                className="scroll-mt-[148px] lg:scroll-mt-[104px] space-y-5"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="text-2xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    {group.name}
                  </h3>
                </div>
                <Accordion items={group.items} surface="card" />
              </section>
            ))}
          </div>
        </div>
      </Section>

      <FinalCta pageName="faq" />
    </main>
  );
}
