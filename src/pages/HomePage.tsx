import { Link } from 'react-router-dom';
import {
  ASSOCIATE_ONETIME_CHECKOUT_URL,
  ASSOCIATE_WEEKLY_CHECKOUT_URL,
} from '../config/links';
import { DOORS } from '../config/doors';
import { HOME_FAQ_ITEMS } from '../config/faqData';
import type { IllustrationKey } from '../config/illustrations';
import { PARKED } from '../config/parked';
import {
  HELP_DESK_PRICE_LABEL,
  HELP_DESK_PRICE_STRUCK,
  HERO_HEADLINE,
  LAB_NAME,
  ONETIME_NOTE,
  ONETIME_PRICE,
  PROGRAM_NAME,
  REFERRAL_TARGET,
  ROLE_NAME,
  WEEKLY_NOTE,
  WEEKLY_PRICE,
} from '../config/site';
import { usePageMeta } from '../lib/meta';
import { buildHelpDeskUrl, track } from '../lib/track';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { NumberedBlock } from '../components/NumberedBlock';
import { IconSlot } from '../components/IconSlot';
import { LogoFragment } from '../components/LogoFragment';
import { ImageSlot } from '../components/ImageSlot';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { PriceCard } from '../components/PriceCard';
import { Accordion } from '../components/Accordion';
import { FadeUp } from '../components/FadeUp';
import { PrivacyNote } from '../components/PrivacyNote';
import { FinalCta } from '../components/FinalCta';
import { useReferralModal } from '../components/ReferralModal';

const FEATURED_DOORS: Array<{ door: (typeof DOORS)[number]; illustration: IllustrationKey }> = [
  { door: DOORS.find((d) => d.number === '01')!, illustration: 'door-interview' },
  { door: DOORS.find((d) => d.number === '05')!, illustration: 'door-product' },
  { door: DOORS.find((d) => d.number === '02')!, illustration: 'door-application' },
];

export function HomePage() {
  usePageMeta({
    title: `Resonans — ${LAB_NAME}`,
    description:
      'Turn your final year project into a paper, a product or a career move. Guidance for final-year students across Nigeria.',
  });

  const { openReferralModal } = useReferralModal();
  const headlinePrefix = HERO_HEADLINE.replace('career move.', '');

  return (
    <main>
      {/* 1. HERO — Asymmetric purple stage with circular student photo & scroll-gliding mark */}
      <Panel className="min-h-[82vh] flex items-center py-20 sm:py-28 lg:py-32">
        <LogoFragment crop="hero-right" onPurple parallax />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-8 space-y-8">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
              {LAB_NAME}, our current program
            </p>

            <h1 className="display-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold text-[#EFEFEF]">
              {headlinePrefix}
              <span className="text-[#D94FB5]">career move.</span>
            </h1>

            <p className="max-w-2xl text-lg sm:text-xl font-normal leading-relaxed text-[#EFEFEF]/90">
              We help you get unstuck, finish research you own and can defend, and see which doors
              it could open: interviews, applications, papers, competitions and products. The work
              stays yours.
            </p>

            <div className="space-y-3 pt-3">
              <Button
                variant="primary"
                isHelpDesk
                trackEvent="help_desk_click"
                pageName="home:hero"
              >
                Book a free call
              </Button>
              <PrivacyNote onPurple />
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-64 sm:w-80 lg:w-full max-w-[360px]">
              <ImageSlot slotKey="hero-students" treatment="circle" priority />
            </div>
          </div>
        </div>
      </Panel>

      {/* 2. THE DOORS — Asymmetric gallery with staggered solid cards */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-9 space-y-5">
              <h2 className="display-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-[var(--text-primary)]">
                Too many final-year projects end the day they&apos;re submitted.
              </h2>
              <p className="display-heading text-2xl sm:text-4xl font-bold text-[var(--text-secondary)]">
                Yours could{' '}
                <span className="text-[#9C0075] dark:text-[#D94FB5]">open six doors.</span>
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <Link
                to="/beyond-the-paper"
                className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
              >
                See all six doors
              </Link>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {FEATURED_DOORS.map(({ door, illustration }, idx) => (
              <div
                key={door.number}
                className={`rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-10 flex flex-col justify-between gap-8 transition-transform duration-200 ease-out hover:-translate-y-1 ${
                  idx === 1 ? 'lg:translate-y-6' : idx === 2 ? 'lg:translate-y-12' : ''
                }`}
              >
                <div className="space-y-5">
                  <IllustrationSlot
                    illustrationKey={illustration}
                    decorative
                    className="aspect-[16/10] w-full rounded-[14px]"
                  />
                  <span
                    aria-hidden="true"
                    className="block text-6xl sm:text-7xl font-semibold leading-none tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                  >
                    {door.number}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold leading-snug text-[var(--text-primary)]">
                    {door.name}
                  </h3>
                  <p className="text-base font-normal leading-relaxed text-[var(--text-muted)]">
                    {door.picture}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">What it takes</p>
                  <p className="text-sm font-normal leading-relaxed text-[var(--text-muted)]">
                    {door.whatItTakes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* 3. RESEARCH HELP DESK — Offset media stage + 3 plain-numeral blocks */}
      <Section variant="alt" className="lg:pt-36">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Research Help Desk
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold text-[var(--text-primary)]">
                Stuck on your project? Start with the{' '}
                <span className="text-[#9C0075] dark:text-[#D94FB5]">Free Research Help Desk.</span>
              </h2>
              <p className="max-w-[65ch] text-base sm:text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                Free call. Stuck on your topic, a chapter, your data or your supervisor&apos;s
                feedback? Bring whatever is blocking you. A {ROLE_NAME} reviews your project first,
                helps you get unstuck on the most urgent problem, and shows you which door your
                project could open next. You leave with a one-page summary.
              </p>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 lg:-mr-10 lg:-mt-8">
              <ImageSlot slotKey="help-desk-call" treatment="offset" />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <NumberedBlock
              number="1"
              title="Tell us what's blocking you."
              surface="alt"
            />
            <NumberedBlock
              number="2"
              title={`Take a call with a ${ROLE_NAME}.`}
              surface="alt"
              className="md:translate-y-4"
            />
            <NumberedBlock
              number="3"
              title="Leave with your next step."
              surface="alt"
              className="md:translate-y-8"
            />
          </div>

          <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                For students at any stage: not started, halfway, or drafting.
              </p>
              <p className="text-base sm:text-lg font-normal text-[var(--text-muted)]">
                The work stays yours. We guide, we never write it for you.
              </p>
            </div>

            <div className="lg:col-span-5 lg:text-right space-y-3">
              <Button
                variant="primary"
                isHelpDesk
                trackEvent="help_desk_click"
                pageName="home:help_desk"
              >
                Book a free call
              </Button>
              <PrivacyNote />
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* 4. OWN IT. DEFEND IT. TAKE IT FURTHER. — Sticky left column + supplied step icons */}
      <Section variant="base" backdropSlot="study-group">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[100px] lg:self-start space-y-6">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              How it works
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              Own it. Defend it.{' '}
              <span className="text-[#9C0075] dark:text-[#D94FB5]">Take it further.</span>
            </h2>
            <div className="pt-2">
              <Link
                to={PARKED.howItWorksPage ? '/how-it-works' : '/beyond-the-paper'}
                className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
              >
                {PARKED.howItWorksPage ? 'See how it works' : 'See the six doors'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <NumberedBlock
              number="01"
              title="Own it."
              description="You choose the question and you do the work. We never write it for you."
              visual={<IconSlot iconKey="own-it" />}
            />
            <NumberedBlock
              number="02"
              title="Defend it."
              description={
                PARKED.weeklySessionDetails || PARKED.mockDefence
                  ? 'Guided sessions and defence preparation, so you can explain every choice you made.'
                  : 'You learn to explain every choice in your own words, so you can answer any question about your work.'
              }
              visual={<IconSlot iconKey="defend-it" />}
              className="lg:translate-x-4"
            />
            <NumberedBlock
              number="03"
              title="Take it further."
              description={
                PARKED.nextStepsMap
                  ? "Turn what you've done into a door: an interview, an application, a paper, a competition, a product, or a conversation with an organisation. Your full plan shows which ones fit your project."
                  : "Turn what you've done into a door: an interview, an application, a paper, a competition, a product, or a conversation with an organisation. We show you which ones fit your project."
              }
              visual={<IconSlot iconKey="take-it-further" />}
            />
          </div>
        </div>
      </Section>

      {/* 5. IMAGINE — Right-pushed atmospheric editorial band */}
      <Section variant="alt" backdropSlot="campus" className="py-24 sm:py-32">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-start-4 lg:col-span-9 space-y-6">
              <h2 className="display-heading text-3xl sm:text-5xl font-bold text-[var(--text-primary)]">
                Imagine your project is a survey of why students{' '}
                <span className="text-[#9C0075] dark:text-[#D94FB5]">skip lectures.</span>
              </h2>

              <p className="max-w-2xl text-lg sm:text-xl font-normal leading-relaxed text-[var(--text-primary)]">
                Maybe your findings go to your department as a one-page brief. Maybe the problem
                behind them, students falling behind, is one a reminder tool could help fix. Maybe
                it becomes the evidence in an education innovation challenge. One project, several
                doors.
              </p>

              <p className="text-sm font-normal text-[var(--text-muted)]">
                This is an example. It is not a story from a past student.
              </p>

              <div className="pt-2">
                <Link
                  to="/beyond-the-paper#examples"
                  className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
                >
                  See more examples
                </Link>
              </div>
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* 6. WHO WE HELP */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Who we help
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                Built for two project tracks first.
              </h2>
              <p className="text-base sm:text-lg font-semibold leading-relaxed text-[var(--text-primary)]">
                Fully online. Open to final-year students anywhere in Nigeria.
              </p>
              <div className="flex flex-col items-start gap-4 pt-2">
                <a
                  href={buildHelpDeskUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.currentTarget.href = buildHelpDeskUrl();
                    track('help_desk_click', 'home:who_we_help');
                  }}
                  className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
                >
                  Not sure yours fits? Book a free call.
                </a>
                <Link
                  to="/program#who-its-for"
                  className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
                >
                  See who it&apos;s best for
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-10 space-y-4">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-14 rounded-full bg-[#9C0075]"
                  />
                  <h3 className="text-2xl font-semibold leading-snug">Survey projects</h3>
                  <p className="text-base font-normal text-[var(--text-muted)] leading-relaxed">
                    Questionnaires, and the analysis that follows.
                  </p>
                </div>

                <div className="rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-10 space-y-4 sm:translate-y-8">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-14 rounded-full bg-[#4B0082] dark:bg-[#EFEFEF]"
                  />
                  <h3 className="text-2xl font-semibold leading-snug">
                    Projects using existing data
                  </h3>
                  <p className="text-base font-normal text-[var(--text-muted)] leading-relaxed">
                    Business, economics and similar projects: finding patterns and testing
                    relationships in data that&apos;s already out there.
                  </p>
                </div>
              </div>

              <p className="max-w-xl pt-2 sm:pt-4 text-base font-normal leading-relaxed text-[var(--text-muted)]">
                Not sure which tool to use for your data? We help you choose a method, use a tool,
                and understand your results.
              </p>
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* 7. PRICING */}
      <Section variant="alt">
        <FadeUp>
          <div className="max-w-3xl space-y-3 mb-14">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Pricing
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              Start free. Take it all the way for{' '}
              <span className="text-[#9C0075] dark:text-[#D94FB5]">{ONETIME_PRICE}.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-3">
            <PriceCard
              title="Research Help Desk"
              struckPrice={HELP_DESK_PRICE_STRUCK}
              price={HELP_DESK_PRICE_LABEL}
              priceBadge={HELP_DESK_PRICE_LABEL}
              note={`Free call with a ${ROLE_NAME} and a one-page summary of your next step.`}
              ctaLabel="Book a free call"
              isHelpDesk
              illustrationKey="price-free-check"
              trackEvent="help_desk_click"
              pageName="home:pricing"
            />

            <PriceCard
              title="Pay weekly"
              price={WEEKLY_PRICE}
              note={WEEKLY_NOTE}
              ctaLabel="Pay weekly"
              ctaHref={ASSOCIATE_WEEKLY_CHECKOUT_URL}
              illustrationKey="price-weekly"
              trackEvent="pay_weekly_click"
              pageName="home:pricing"
              className="lg:translate-y-4"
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
              pageName="home:pricing"
              className="lg:-translate-y-3"
            />
          </div>

          <p className="mt-16 max-w-3xl text-base sm:text-lg font-semibold text-[var(--text-secondary)]">
            {PARKED.nextStepsMap && PARKED.weeklySessionDetails && PARKED.mockDefence
              ? `One price covers everything: your ${ROLE_NAME}, weekly guidance, help with your data analysis, and defence readiness.`
              : `One price covers everything: one-to-one guidance from your ${ROLE_NAME}, help with your data analysis, and a look at the doors your project could open.`}
          </p>
        </FadeUp>
      </Section>

      {/* 8. REFER OFFER — Lead with reward */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Refer {REFERRAL_TARGET}, learn free
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                Get the full{' '}
                <span className="text-[#9C0075] dark:text-[#D94FB5]">{PROGRAM_NAME}</span> free.
              </h2>
              <p className="max-w-2xl text-lg sm:text-xl font-normal leading-relaxed text-[var(--text-primary)]">
                Refer {REFERRAL_TARGET} students who complete a free call. Then your{' '}
                {PROGRAM_NAME}, worth {ONETIME_PRICE}, is on us.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Button
                  variant="secondary"
                  pageName="home:refer"
                  onClick={() => openReferralModal('home:refer')}
                >
                  Get my special link
                </Button>
                <Link
                  to="/refer"
                  className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
                >
                  See how referring works
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[var(--eyebrow-color)]">
                    Target
                  </p>
                  <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
                    Completed calls for free {PROGRAM_NAME}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-6xl sm:text-7xl font-semibold leading-none tabular-nums text-[#9C0075] dark:text-[#D94FB5]"
                >
                  {REFERRAL_TARGET}
                </span>
              </div>

              <div className="space-y-2">
                <div
                  aria-hidden="true"
                  className="h-3 w-full overflow-hidden rounded-full bg-[var(--surface-base)]"
                >
                  <div className="h-full w-full rounded-full bg-[#4B0082]" />
                </div>
                <div className="flex justify-between text-xs font-semibold text-[var(--text-muted)]">
                  <span>0</span>
                  <span className="tabular-nums">
                    {REFERRAL_TARGET} calls = {ONETIME_PRICE} value free
                  </span>
                </div>
              </div>

              <IllustrationSlot
                illustrationKey="refer"
                className="aspect-[16/11] w-full rounded-[14px]"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <NumberedBlock number="1" title="Ask us for your link" surface="card" />
            <NumberedBlock
              number="2"
              title="Share it with students who need it"
              surface="card"
              className="md:translate-y-4"
            />
            <NumberedBlock
              number="3"
              title={`Reach ${REFERRAL_TARGET} completed calls and your ${PROGRAM_NAME} is free.`}
              surface="card"
              className="md:translate-y-8"
            />
          </div>
        </FadeUp>
      </Section>

      {/* 9. THREE FAQ ROWS — Split sticky header + solid accordion rows */}
      <Section variant="alt">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-[100px] lg:self-start space-y-4">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Questions
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">Straight answers.</h2>
            <div className="pt-2">
              <Link
                to="/faq"
                className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
              >
                See all questions
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={HOME_FAQ_ITEMS} surface="alt" />
          </div>
        </div>
      </Section>

      {/* 10. FINAL CTA */}
      <FinalCta pageName="home" />
    </main>
  );
}
