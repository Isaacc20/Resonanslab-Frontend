import { ROLE_NAME } from '../config/site';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { NumberedBlock } from '../components/NumberedBlock';
import { LogoFragment } from '../components/LogoFragment';
import { ImageSlot } from '../components/ImageSlot';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { FadeUp } from '../components/FadeUp';
import { PrivacyNote } from '../components/PrivacyNote';
import { FinalCta } from '../components/FinalCta';

const EIGHT_WEEKS_BLOCKS = [
  {
    number: '01',
    week: 'Week 1',
    title: 'Topic, aim, objectives and questions.',
  },
  {
    number: '02',
    week: 'Weeks 2 to 3',
    title: 'Literature, the gap and Chapter 2.',
  },
  {
    number: '03',
    week: 'Weeks 4 to 5',
    title: 'Method, instrument and data collection.',
  },
  {
    number: '04',
    week: 'Week 6',
    title: 'Analysis, with hands-on analysis help if you need it.',
  },
  {
    number: '05',
    week: 'Week 7',
    title: 'Full draft and discussion.',
  },
  {
    number: '06',
    week: 'Week 8',
    title: 'Mock defence and your Next steps map.',
  },
];

export function HowItWorksPage() {
  usePageMeta({
    title: 'How it works — Resonans',
    description:
      'From topic to what is next. We ask, we point, you do. By the end, you know what your project can open.',
  });

  return (
    <main>
      {/* Hero with hero-how-it-works illustration */}
      <Panel className="py-24 sm:py-32 lg:py-36">
        <LogoFragment crop="top-left" onPurple parallax />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
              How it works
            </p>
            <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
              From topic to{' '}
              <span className="text-[#D94FB5]">what&apos;s next.</span>
            </h1>
            <p className="max-w-2xl text-lg sm:text-xl font-normal leading-relaxed text-[#EFEFEF]/90">
              We ask, we point, you do. By the end, you know what your project can open.
            </p>
          </div>

          <div className="lg:col-span-5">
            <IllustrationSlot
              illustrationKey="hero-how-it-works"
              className="aspect-[16/11] w-full rounded-[20px] shadow-[0_24px_48px_-16px_rgba(15,0,26,0.45)]"
            />
          </div>
        </div>
      </Panel>

      {/* The weekly session with associate-session photo slot */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                The weekly session
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                60 to 90 minutes built around your real draft.
              </h2>

              <div className="space-y-5 rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-10">
                <p className="text-lg font-normal leading-relaxed text-[var(--text-primary)]">
                  You send that week&apos;s work 24 hours ahead. In a 60 to 90 minute session your{' '}
                  {ROLE_NAME} reviews it against a checklist, asks the questions your panel will ask,
                  you explain it back, and you fix the weakest part live.
                </p>
                <p className="text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                  Your Associate keeps notes on what you asked, what was suggested and what comes
                  next.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:-mr-8">
              <ImageSlot slotKey="associate-session" treatment="offset" />
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* The weeks with door-paper photo slot */}
      <Section variant="alt">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                The 8 weeks
              </p>
              <h2 className="display-heading text-3xl sm:text-5xl font-bold">
                One stage each block, from topic to your Next steps map.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <ImageSlot slotKey="door-paper" treatment="offset" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {EIGHT_WEEKS_BLOCKS.map((item, idx) => (
              <NumberedBlock
                key={item.number}
                number={item.number}
                title={item.week}
                description={item.title}
                surface="alt"
                className={idx % 2 === 1 ? 'md:translate-y-4' : ''}
              />
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* Our rule + Closing block with mock-defence OFFSET */}
      <Section variant="base" className="py-24 sm:py-32">
        <FadeUp>
          <div className="max-w-4xl space-y-6 mb-20">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Our rule
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl lg:text-6xl font-bold">
              Your {ROLE_NAME} never writes or drafts your work.{' '}
              <span className="text-[#9C0075] dark:text-[#D94FB5]">You stay the author.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-12">
            <div className="lg:col-span-5 order-first lg:order-last lg:-mr-16 lg:-my-6">
              <ImageSlot slotKey="mock-defence" treatment="offset" />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xl sm:text-2xl font-semibold leading-snug text-[var(--text-primary)]">
                You finish with a project you own, can defend and can explain in two minutes, and a
                map of the doors it could open. What you do next is up to you.
              </p>
              <div className="space-y-3 pt-2">
                <Button
                  variant="primary"
                  isHelpDesk
                  trackEvent="help_desk_click"
                  pageName="how_it_works:closing"
                >
                  Book a free call
                </Button>
                <PrivacyNote />
              </div>
            </div>
          </div>
        </FadeUp>
      </Section>

      <FinalCta pageName="how_it_works" />
    </main>
  );
}
