import { useEffect, useState } from 'react';
import { DOORS } from '../config/doors';
import type { ImageSlotKey } from '../config/images';
import type { IllustrationKey } from '../config/illustrations';
import { PARKED } from '../config/parked';
import { PROGRAM_NAME } from '../config/site';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section, getCardSurfaceClasses } from '../components/Section';
import { Button } from '../components/Button';
import { LogoFragment } from '../components/LogoFragment';
import { ImageSlot } from '../components/ImageSlot';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { FadeUp } from '../components/FadeUp';
import { PrivacyNote } from '../components/PrivacyNote';
import { FinalCta } from '../components/FinalCta';

const DOOR_PHOTO_SLOTS: Partial<Record<string, ImageSlotKey>> = {
  '01': 'interview',
  '02': 'door-application',
  '05': 'product-whiteboard',
  '06': 'door-organisation',
};

const DOOR_ILLUSTRATIONS: Record<string, IllustrationKey> = {
  '01': 'door-interview',
  '02': 'door-application',
  '03': 'door-paper',
  '04': 'door-competition',
  '05': 'door-product',
  '06': 'door-organisation',
};

const EXAMPLES: Array<{
  number: string;
  ifProject: string;
  problemBehind: string;
  doors: string;
  illustration: IllustrationKey;
}> = [
  {
    number: '01',
    ifProject: 'A survey of how final-year students spend on food and transport.',
    problemBehind: 'students running out of money before the month ends.',
    doors:
      'a one-page brief for the student affairs office or a campus food vendor (06), a budgeting or meal-sharing idea (05), an entry in a student innovation challenge (04).',
    illustration: 'example-food',
  },
  {
    number: '02',
    ifProject:
      'A regression on how exchange rate changes affect prices small businesses charge, using public data.',
    problemBehind: 'small businesses squeezed when the exchange rate moves.',
    doors:
      'a brief for a trade association or a business owner (06), a clear story for an analyst interview (01), a conference paper with your supervisor (03).',
    illustration: 'example-exchange',
  },
  {
    number: '03',
    ifProject: "A survey on why customers stop using a bank's mobile app.",
    problemBehind: 'customers giving up partway through using the app.',
    doors:
      'a findings report for a bank or fintech product team (06), a customer-experience or analyst role (01), a product idea that fixes one of those steps (05).',
    illustration: 'example-bank-app',
  },
  {
    number: '04',
    ifProject: 'A survey on why students skip lectures.',
    problemBehind: 'students who miss lectures and fall behind.',
    doors: 'a department report (06), a reminder tool (05), an education innovation challenge (04).',
    illustration: 'example-lectures',
  },
];

const PARKED_NEXT_STEPS_BLOCKS: Array<{
  number: string;
  title: string;
  illustration: IllustrationKey;
}> = [
  { number: '01', title: 'Your project in one sentence.', illustration: 'map-sentence' },
  { number: '02', title: 'Your project story in plain words.', illustration: 'map-story' },
  { number: '03', title: 'The three doors that fit your project best.', illustration: 'map-doors' },
  { number: '04', title: 'Your immediate first steps for each.', illustration: 'map-thirty-days' },
];

export function BeyondThePaperPage() {
  usePageMeta({
    title: 'Beyond the paper — Resonans',
    description:
      'Your final year project can open six doors: an interview, an application, a paper, a competition, a product, or an organisation.',
  });

  const [activeDoor, setActiveDoor] = useState<string>('01');

  useEffect(() => {
    const elements = DOORS.map((d) => document.getElementById(`door-${d.number}`)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const num = visible[0].target.getAttribute('data-door');
          if (num) setActiveDoor(num);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToDoor = (num: string) => {
    setActiveDoor(num);
    const el = document.getElementById(`door-${num}`);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const whatWeDoVariant = PARKED.nextStepsMap ? 'alt' : 'base';
  const honestNoteVariant = PARKED.nextStepsMap ? 'base' : 'alt';

  return (
    <main>
      {/* Hero with lecture-hall backdrop and logo fragment */}
      <Panel backdropSlot="lecture-hall" className="py-24 sm:py-32 lg:py-36">
        <LogoFragment crop="top-left" onPurple parallax />
        <div className="relative z-10 max-w-3xl space-y-6">
          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
            Beyond the paper
          </p>
          <h1 className="display-heading text-4xl sm:text-6xl lg:text-[4.25rem] font-bold text-[#EFEFEF]">
            Your project can open{' '}
            <span className="text-[#D94FB5]">six doors.</span>
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl font-normal leading-relaxed text-[#EFEFEF]/90">
            Here is what each one looks like, what it takes, and what we do and don&apos;t do.
          </p>
        </div>
      </Panel>

      {/* The six doors — Sticky architectural door navigator (<1024px chip bar + >=1024px sidebar) */}
      <Section variant="base">
        {/* Sticky horizontal chip bar below header for mobile & tablet (<1024px) */}
        <div className="sticky top-[76px] z-30 lg:hidden -mx-6 sm:-mx-8 px-6 sm:px-8 py-3 mb-8 bg-[var(--surface-base)]/95 backdrop-blur-md">
          <div
            role="navigation"
            aria-label="Jump to a door"
            className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1"
          >
            {DOORS.map((door) => {
              const isActive = activeDoor === door.number;
              return (
                <button
                  key={door.number}
                  type="button"
                  onClick={() => scrollToDoor(door.number)}
                  className={`res-focus shrink-0 inline-flex items-center gap-2 rounded-[12px] px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#4B0082] text-[#EFEFEF]'
                      : 'bg-[var(--surface-card)] card-shadow text-[var(--text-primary)]'
                  }`}
                >
                  <span
                    className={`tabular-nums ${
                      isActive ? 'text-[#D94FB5]' : 'text-[#9C0075] dark:text-[#D94FB5]'
                    }`}
                  >
                    {door.number}
                  </span>
                  <span>{door.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Do NOT wrap grid in transform (FadeUp) so desktop sticky sidebar works reliably */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Desktop Sticky Left Index (>= 1024px) */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-[100px] lg:self-start lg:max-h-[calc(100vh-124px)] lg:overflow-y-auto space-y-6 pr-1">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              The six doors
            </p>
            <h2 className="display-heading text-3xl sm:text-4xl font-bold">
              Where a defended project can go next.
            </h2>

            <nav aria-label="Jump to a door" className="flex flex-col gap-2.5 pt-2">
              {DOORS.map((door) => {
                const isActive = activeDoor === door.number;
                return (
                  <button
                    key={door.number}
                    type="button"
                    onClick={() => scrollToDoor(door.number)}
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
                      {door.number}
                    </span>
                    <span>{door.name}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Mobile/tablet section intro */}
          <div className="lg:hidden space-y-3 mb-2">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              The six doors
            </p>
            <h2 className="display-heading text-3xl font-bold">
              Where a defended project can go next.
            </h2>
          </div>

          {/* Door cards sequence */}
          <div className="lg:col-span-8 space-y-8 lg:space-y-12">
            {DOORS.map((door) => {
              const photoSlot = DOOR_PHOTO_SLOTS[door.number];
              const illustrationKey = DOOR_ILLUSTRATIONS[door.number];

              return (
                <article
                  id={`door-${door.number}`}
                  data-door={door.number}
                  key={door.number}
                  className="scroll-mt-[148px] lg:scroll-mt-[104px] rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-10 lg:p-12 transition-transform duration-200 ease-out hover:-translate-y-1"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-5 order-first md:order-last md:-mr-10">
                      {photoSlot ? (
                        <ImageSlot slotKey={photoSlot} treatment="offset" />
                      ) : (
                        <IllustrationSlot
                          illustrationKey={illustrationKey}
                          className="aspect-[4/3] w-full rounded-[20px] shadow-[0_24px_48px_-16px_rgba(15,0,26,0.16)] dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)]"
                        />
                      )}
                    </div>

                    <div className="md:col-span-7 space-y-5">
                      <div className="flex items-baseline gap-5">
                        <span
                          aria-hidden="true"
                          className="text-5xl sm:text-6xl font-semibold leading-none tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                        >
                          {door.number}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                          {door.name}
                        </h3>
                      </div>

                      <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--text-primary)]">
                        {door.picture}
                      </p>

                      <div className="space-y-1 pt-1">
                        <p className="text-sm font-semibold text-[var(--eyebrow-color)]">
                          What it takes
                        </p>
                        <p className="text-base font-normal leading-relaxed text-[var(--text-muted)]">
                          {door.whatItTakes}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Examples */}
      <Section id="examples" variant="alt">
        <FadeUp>
          <div className="max-w-3xl space-y-4 mb-12">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Examples
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              What a project can open.
            </h2>
            <p className="text-base font-normal text-[var(--text-muted)]">
              Examples to show what&apos;s possible. These are not stories from past students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {EXAMPLES.map((ex, idx) => (
              <div
                key={ex.number}
                className={`rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 sm:p-10 space-y-5 ${
                  idx % 2 === 1 ? 'md:translate-y-6' : ''
                }`}
              >
                <IllustrationSlot
                  illustrationKey={ex.illustration}
                  decorative
                  className="aspect-[16/9] w-full rounded-[14px]"
                />
                <span
                  aria-hidden="true"
                  className="block text-4xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                >
                  {ex.number}
                </span>
                <p className="text-lg font-semibold leading-snug text-[var(--text-primary)]">
                  If your project is... {ex.ifProject}
                </p>
                <p className="text-base font-normal leading-relaxed text-[var(--text-secondary)]">
                  The real-life problem behind it could be... {ex.problemBehind}
                </p>
                <p className="text-base font-normal leading-relaxed text-[var(--text-muted)]">
                  That opens doors... {ex.doors}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* Parked details when enabled */}
      {PARKED.nextStepsMap && (
        <Section variant="base">
          <FadeUp>
            <div className="max-w-3xl space-y-4 mb-12">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Your plan
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                Every student leaves with a clear plan.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PARKED_NEXT_STEPS_BLOCKS.map((item, idx) => (
                <div
                  key={item.number}
                  className={`rounded-[20px] bg-[var(--surface-card)] card-shadow p-7 sm:p-8 flex flex-col justify-between gap-6 ${
                    idx % 2 === 1 ? 'lg:translate-y-4' : ''
                  }`}
                >
                  <IllustrationSlot
                    illustrationKey={item.illustration}
                    decorative
                    className="aspect-[3/2] w-full rounded-[14px]"
                  />
                  <div className="space-y-3">
                    <span
                      aria-hidden="true"
                      className="block text-4xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                    >
                      {item.number}
                    </span>
                    <h3 className="text-xl font-semibold leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-12 max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-[var(--text-muted)]">
              You get your full plan by the end of {PROGRAM_NAME}.
            </p>
          </FadeUp>
        </Section>
      )}

      {/* What we do and don't */}
      <Section variant={whatWeDoVariant}>
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className={`rounded-[20px] ${getCardSurfaceClasses(whatWeDoVariant)} p-8 sm:p-11 space-y-5`}>
              <h2 className="display-heading text-2xl sm:text-3xl font-bold">We help you:</h2>
              <ul className="space-y-3 text-base sm:text-lg font-normal text-[var(--text-primary)]">
                <li>get unstuck and do the project properly</li>
                <li>see which doors fit yours</li>
              </ul>
            </div>

            <div
              className={`rounded-[20px] ${getCardSurfaceClasses(whatWeDoVariant)} p-8 sm:p-11 space-y-5 md:translate-y-6`}
            >
              <h2 className="display-heading text-2xl sm:text-3xl font-bold">We don&apos;t:</h2>
              <ul className="space-y-3 text-base sm:text-lg font-normal text-[var(--text-muted)]">
                <li>write your project</li>
                <li>promise a job, a place, a publication or a business</li>
                <li>build your product for you</li>
              </ul>
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* Honest note in #9C0075 magenta block (no button inside it, >= 24px gap to CTA below) */}
      <Section variant={honestNoteVariant}>
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9 rounded-[20px] bg-[#9C0075] card-shadow p-9 sm:p-12 lg:p-14 text-[#EFEFEF]">
              <p className="display-heading text-2xl sm:text-4xl font-bold leading-snug text-[#EFEFEF]">
                Not every project should become a business or a paper. We&apos;ll tell you honestly
                which doors fit yours and which don&apos;t.
              </p>
            </div>
          </div>

          <div className="mt-10 space-y-3">
            <Button
              variant="primary"
              isHelpDesk
              trackEvent="help_desk_click"
              pageName="beyond_the_paper:bottom"
            >
              Book a free call
            </Button>
            <PrivacyNote />
          </div>
        </FadeUp>
      </Section>

      <FinalCta pageName="beyond_the_paper" />
    </main>
  );
}
