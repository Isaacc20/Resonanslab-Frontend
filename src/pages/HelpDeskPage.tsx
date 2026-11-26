import {
  HELP_DESK_PRICE_LABEL,
  HELP_DESK_PRICE_STRUCK,
  ROLE_NAME,
  SLOTS_PER_WEEK,
} from '../config/site';
import type { IllustrationKey } from '../config/illustrations';
import { isConfigured } from '../config/setup';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { NumberedBlock } from '../components/NumberedBlock';
import { LogoFragment } from '../components/LogoFragment';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { FadeUp } from '../components/FadeUp';
import { PrivacyNote } from '../components/PrivacyNote';
import { FinalCta } from '../components/FinalCta';

const BLOCKERS: Array<{ number: string; sentence: string; illustration: IllustrationKey }> = [
  { number: '01', sentence: "I can't pick a topic.", illustration: 'map-sentence' },
  { number: '02', sentence: "A chapter won't come together.", illustration: 'door-paper' },
  {
    number: '03',
    sentence: "I don't understand my supervisor's feedback.",
    illustration: 'door-interview',
  },
  {
    number: '04',
    sentence: "I don't know how to analyse my data.",
    illustration: 'data-screen-scene',
  },
  { number: '05', sentence: 'My deadline is close.', illustration: 'map-story' },
  {
    number: '06',
    sentence: "I'm not sure my project is good enough.",
    illustration: 'help-desk-call-scene',
  },
];

export function HelpDeskPage() {
  usePageMeta({
    title: 'Research Help Desk — Resonans',
    description:
      "A free call to sort out what's blocking you right now, and to see where your project could go next.",
  });

  const showSlotsPerWeek = isConfigured(SLOTS_PER_WEEK);

  return (
    <main>
      {/* Hero with student-desk BACKDROP */}
      <Panel backdropSlot="student-desk" className="py-10 sm:py-24 lg:py-32">
        <LogoFragment crop="left-edge" onPurple parallax />
        <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-6">
          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
            Research Help Desk
          </p>
          <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
            Stuck on your project?{' '}
            <span className="text-[#D94FB5]">Start here.</span>
          </h1>
          <p className="max-w-2xl text-base sm:text-xl font-normal leading-relaxed text-[#EFEFEF]/90">
            A free call to sort out what&apos;s blocking you right now, and to see where your
            project could go next.
          </p>
          <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-4">
            <Button
              variant="primary"
              isHelpDesk
              trackEvent="help_desk_click"
              pageName="help_desk:hero"
            >
              Book a free call
            </Button>
            <PrivacyNote onPurple />
          </div>
        </div>
      </Panel>

      {/* Who it's for + Price */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Who it&apos;s for
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                Students who haven&apos;t started, are stuck midway, or are drafting.
              </h2>
              <p className="text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                It&apos;s not a sales call. It&apos;s not writing help. You keep the work.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-10 space-y-5 lg:translate-y-6">
              <IllustrationSlot
                illustrationKey="price-free-check"
                decorative
                className="aspect-[16/10] w-full rounded-[14px]"
              />
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Price
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="strike-thick text-3xl font-semibold tabular-nums text-[var(--text-muted)]">
                  {HELP_DESK_PRICE_STRUCK}
                </span>
                <span className="inline-flex items-center rounded-[12px] bg-[#9C0075] px-4 py-2 text-2xl sm:text-3xl font-bold tabular-nums text-[#EFEFEF]">
                  {HELP_DESK_PRICE_LABEL}
                </span>
              </div>
              {showSlotsPerWeek && (
                <p className="text-base font-semibold text-[var(--text-secondary)]">
                  {SLOTS_PER_WEEK} free checks each week.
                </p>
              )}
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* NEW: Bring whatever is blocking you (6 blocker cards with illustrations) */}
      <Section variant="alt">
        <FadeUp>
          <div className="max-w-3xl space-y-4 mb-12">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Common blockers
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              Bring whatever is blocking you.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {BLOCKERS.map((blocker, idx) => (
              <div
                key={blocker.number}
                className={`rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 space-y-5 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'lg:translate-y-3' : ''
                }`}
              >
                <IllustrationSlot
                  illustrationKey={blocker.illustration}
                  decorative
                  className="aspect-[16/10] w-full rounded-[14px]"
                />
                <div className="space-y-3">
                  <span
                    aria-hidden="true"
                    className="block text-3xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                  >
                    {blocker.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold leading-snug text-[var(--text-primary)]">
                    {blocker.sentence}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* What happens */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                What happens
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                Three simple steps to get unstuck.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <IllustrationSlot
                illustrationKey="help-desk-call-scene"
                className="aspect-[4/3] w-full rounded-[20px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <NumberedBlock
              number="1"
              title="Fill a short form."
              description="You fill a short form that takes about 2 minutes."
              surface="card"
            />
            <NumberedBlock
              number="2"
              title={`Take a call with a ${ROLE_NAME}.`}
              description={`A ${ROLE_NAME} reaches out to schedule your call. On the call, they look at your project, help you get unstuck on the most urgent problem, and tell you which door looks most promising.`}
              surface="card"
              className="md:translate-y-4"
            />
            <NumberedBlock
              number="3"
              title="Leave with a one-page summary."
              description="You leave with a clear summary covering what to fix this week, your strongest point, and your most promising door."
              surface="card"
              className="md:translate-y-8"
            />
          </div>
        </FadeUp>
      </Section>

      {/* What you leave with (3 parts) + CTA */}
      <Section variant="alt">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                What you leave with
              </p>
              <h2 className="display-heading text-3xl sm:text-4xl font-bold">
                A one-page summary with three parts.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <IllustrationSlot
                illustrationKey="map-doors"
                className="aspect-[3/2] w-full rounded-[20px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 sm:p-10 space-y-4">
              <p className="text-4xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]">
                01
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
                Your most urgent problem and how to fix it this week
              </h3>
            </div>
            <div className="rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 sm:p-10 space-y-4 md:translate-y-4">
              <p className="text-4xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]">
                02
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
                Your strongest point
              </h3>
            </div>
            <div className="rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 sm:p-10 space-y-4 md:translate-y-8">
              <p className="text-4xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]">
                03
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
                The door that looks most promising for your project
              </h3>
            </div>
          </div>

          <div className="mt-16 space-y-3">
            <Button
              variant="primary"
              isHelpDesk
              trackEvent="help_desk_click"
              pageName="help_desk:bottom"
            >
              Book a free call
            </Button>
            <PrivacyNote />
          </div>
        </FadeUp>
      </Section>

      <FinalCta pageName="help_desk" />
    </main>
  );
}
