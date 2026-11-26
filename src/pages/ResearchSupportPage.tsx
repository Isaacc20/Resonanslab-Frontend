import {
  ASSOCIATE_ONETIME_CHECKOUT_URL,
  ASSOCIATE_WEEKLY_CHECKOUT_URL,
} from '../config/links';
import { PARKED } from '../config/parked';
import {
  BOOKING_STATUS,
  MINIMUM_WEEKS,
  ONETIME_NOTE,
  ONETIME_PRICE,
  PAYMENT_OPTIONS,
  PROGRAM_NAME,
  PROGRAM_SUMMARY,
  ROLE_NAME,
  WEEKLY_NOTE,
  WEEKLY_PRICE,
} from '../config/site';
import { isConfigured } from '../config/setup';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { PriceCard } from '../components/PriceCard';
import { Button } from '../components/Button';
import { LogoFragment } from '../components/LogoFragment';
import { ImageSlot } from '../components/ImageSlot';
import { FadeUp } from '../components/FadeUp';
import { FinalCta } from '../components/FinalCta';

export function ResearchSupportPage() {
  usePageMeta({
    title: `${PROGRAM_NAME} — Resonans`,
    description: PROGRAM_SUMMARY,
  });

  const showMinimumWeeks = PARKED.programLength && isConfigured(MINIMUM_WEEKS);
  const showPaymentOptions = isConfigured(PAYMENT_OPTIONS);
  const showBookingStatus = isConfigured(BOOKING_STATUS);

  const showParkedIncludedList =
    PARKED.weeklySessionDetails && PARKED.mockDefence && PARKED.nextStepsMap;

  const parkedIncludedItems = [
    {
      num: '01',
      title: `A ${ROLE_NAME}`,
      detail: 'One person who knows your topic, checks your progress, and pushes your thinking.',
    },
    {
      num: '02',
      title: 'A working session',
      detail: 'Dedicated session time reviewing your actual draft and fixing the weakest part live.',
    },
    {
      num: '03',
      title: 'Draft review',
      detail: 'Targeted feedback on your work so session time goes into fixing, not reading.',
    },
    {
      num: '04',
      title: 'Written record',
      detail: 'Notes of what you asked, what was suggested, and what comes next.',
    },
    {
      num: '05',
      title: 'Hands-on analysis help',
      detail: 'Help choosing a method, using a tool, and understanding your results.',
    },
    {
      num: '06',
      title: 'Defence practice',
      detail: 'Practise answering hard panel questions before your actual department defence.',
    },
    {
      num: '07',
      title: 'Doors plan',
      detail: 'A clear look at the three doors that fit your project best.',
    },
  ];

  const programNameWords = PROGRAM_NAME.split(' ');
  const programHeadlineStart =
    programNameWords.length > 1 ? programNameWords.slice(0, -1).join(' ') + ' ' : '';
  const programHeadlineEnd =
    programNameWords.length > 1 ? programNameWords[programNameWords.length - 1] : PROGRAM_NAME;

  return (
    <main>
      {/* Hero with associate-session photo slot */}
      <Panel className="py-24 sm:py-32 lg:py-36">
        <LogoFragment crop="hero-right" onPurple parallax />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
              {PROGRAM_NAME}
            </p>
            <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
              {programHeadlineStart}
              <span className="text-[#D94FB5]">{programHeadlineEnd}.</span>
            </h1>
            <p className="max-w-xl text-xl sm:text-2xl font-normal text-[#EFEFEF]/90">
              {PROGRAM_SUMMARY}
            </p>
          </div>

          <div className="lg:col-span-5">
            <ImageSlot slotKey="associate-session" treatment="offset" priority />
          </div>
        </div>
      </Panel>

      {/* What's included + data-screen OFFSET image */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                What&apos;s included
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                Guidance built around your project.
              </h2>

              <div className="rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-10 space-y-4">
                <p className="text-lg sm:text-xl font-semibold leading-relaxed text-[var(--text-primary)]">
                  {PROGRAM_SUMMARY}
                </p>
                <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                  Your {ROLE_NAME} guides you. You do the work. They never write or draft it for
                  you.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 lg:-mr-10">
              <ImageSlot slotKey="data-screen" treatment="offset" />
            </div>
          </div>

          {showParkedIncludedList && (
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {parkedIncludedItems.map((item) => (
                <div
                  key={item.num}
                  className={`rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 space-y-4 ${
                    item.num === '07' ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="block text-3xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                  >
                    {item.num}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold leading-snug">{item.title}</h3>
                  <p className="max-w-3xl text-base font-normal leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </FadeUp>
      </Section>

      {/* Timing (parked behind PARKED.programLength) */}
      {showMinimumWeeks && (
        <Section variant="alt">
          <FadeUp>
            <div className="max-w-3xl space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Timing
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                Best if you have at least {MINIMUM_WEEKS} before submission.
              </h2>
            </div>
          </FadeUp>
        </Section>
      )}

      {/* Who it's best for */}
      <Section id="who-its-for" variant={showMinimumWeeks ? 'base' : 'alt'}>
        <FadeUp>
          <div className="max-w-3xl space-y-4 mb-12">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Who it&apos;s for
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              Who it&apos;s best for
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div
              className={`rounded-[20px] card-shadow p-9 sm:p-11 space-y-4 ${
                showMinimumWeeks ? 'bg-[var(--surface-card)]' : 'bg-[var(--surface-card-alt)]'
              }`}
            >
              <span
                aria-hidden="true"
                className="block text-4xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
              >
                01
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">Survey projects</h3>
              <p className="text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                Questionnaires, and the analysis that follows.
              </p>
            </div>

            <div
              className={`rounded-[20px] card-shadow p-9 sm:p-11 space-y-4 md:translate-y-6 ${
                showMinimumWeeks ? 'bg-[var(--surface-card)]' : 'bg-[var(--surface-card-alt)]'
              }`}
            >
              <span
                aria-hidden="true"
                className="block text-4xl font-semibold tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
              >
                02
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">
                Projects using existing data
              </h3>
              <p className="text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                Business, economics and similar projects: finding patterns and testing relationships
                in data that&apos;s already out there.
              </p>
            </div>
          </div>

          <div className="mt-14 max-w-3xl space-y-5">
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--text-primary)]">
              Not sure which tool to use for your data? We help you choose a method, use a tool, and
              understand your results.
            </p>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--text-primary)]">
              Not sure yours fits? Book a free check and we&apos;ll tell you honestly.
            </p>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--text-muted)]">
              We work best when you have time. If submission is close, tell us in the free check.
            </p>
            <p className="text-base sm:text-lg font-semibold leading-relaxed text-[var(--text-primary)]">
              Fully online. Open to final-year students anywhere in Nigeria.
            </p>
          </div>
        </FadeUp>
      </Section>

      {/* Pricing */}
      <Section variant={showMinimumWeeks ? 'alt' : 'base'}>
        <FadeUp>
          <div className="max-w-2xl space-y-4 mb-12">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Pricing
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              Choose weekly or pay once.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl pt-3">
            <PriceCard
              title="Pay weekly"
              price={WEEKLY_PRICE}
              note={WEEKLY_NOTE}
              ctaLabel="Pay weekly"
              ctaHref={ASSOCIATE_WEEKLY_CHECKOUT_URL}
              illustrationKey="price-weekly"
              trackEvent="pay_weekly_click"
              pageName="program:pricing"
            />
            <PriceCard
              title="Pay once"
              price={ONETIME_PRICE}
              note={ONETIME_NOTE}
              cornerBadge="Save ₦2,750"
              highlighted
              ctaLabel="Pay once"
              ctaHref={ASSOCIATE_ONETIME_CHECKOUT_URL}
              illustrationKey="price-full"
              trackEvent="pay_once_click"
              pageName="program:pricing"
            />
          </div>

          {(showPaymentOptions || showBookingStatus) && (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
              {showPaymentOptions && (
                <div
                  className={`rounded-[20px] card-shadow p-6 ${
                    showMinimumWeeks ? 'bg-[var(--surface-card-alt)]' : 'bg-[var(--surface-card)]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[var(--eyebrow-color)]">
                    Payment options
                  </p>
                  <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                    {PAYMENT_OPTIONS}
                  </p>
                </div>
              )}
              {showBookingStatus && (
                <div
                  className={`rounded-[20px] card-shadow p-6 ${
                    showMinimumWeeks ? 'bg-[var(--surface-card-alt)]' : 'bg-[var(--surface-card)]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[var(--eyebrow-color)]">
                    Booking status
                  </p>
                  <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                    {BOOKING_STATUS}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="mt-10">
            <p className="text-lg font-semibold">
              Not sure yet?{' '}
              <Button
                variant="secondary"
                isHelpDesk
                trackEvent="help_desk_click"
                pageName="program:not_sure"
                className="ml-0 mt-3 sm:mt-0 sm:ml-3 px-5 py-2.5 text-sm min-h-[44px]"
              >
                Book a free call
              </Button>
            </p>
          </div>
        </FadeUp>
      </Section>

      <FinalCta pageName="program" />
    </main>
  );
}
