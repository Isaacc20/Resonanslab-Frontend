import { Link } from 'react-router-dom';
import {
  LAB_NAME,
  RBS_LESSON,
  RBS_PARTNER_LINE,
  RBS_RESULT,
  RBS_STATUS,
} from '../config/site';
import { isConfigured } from '../config/setup';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { ImageSlot } from '../components/ImageSlot';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { FadeUp } from '../components/FadeUp';
import { PrivacyNote } from '../components/PrivacyNote';
import { FinalCta } from '../components/FinalCta';

function OptionalRbsLine({ value }: { value: string }) {
  if (!isConfigured(value)) return null;
  return <p className="text-base font-normal leading-relaxed text-[var(--text-muted)]">{value}</p>;
}

export function AboutPage() {
  usePageMeta({
    title: 'About — Resonans',
    description: `Resonans exists to see academic research translated into real use in industry. The ${LAB_NAME} is our current program.`,
  });

  return (
    <main>
      {/* Hero with graduation BACKDROP */}
      <Panel backdropSlot="graduation" className="py-24 sm:py-32 lg:py-36">
        <div className="max-w-4xl space-y-6">
          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
            About Resonans
          </p>
          <h1 className="display-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-[#EFEFEF]">
            Too much valuable research never leaves papers. We believe good research should{' '}
            <span className="text-[#D94FB5]">travel further</span> than a submission folder.
          </h1>
        </div>
      </Panel>

      {/* Vision with door-competition OFFSET image */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Vision
              </p>
              <p className="text-xl sm:text-3xl font-semibold leading-snug text-[var(--text-primary)]">
                Resonans exists to see academic research translated into real use in industry. We
                start with students because a final-year project is the earliest chance to make
                research count beyond a grade. The {LAB_NAME} is our current program and the first
                step.
              </p>
            </div>

            <div className="lg:col-span-5 lg:-mr-8">
              <ImageSlot slotKey="door-competition" treatment="offset" />
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* Three big staggered statements (deliberately open text-only statement section) */}
      <Section variant="alt" className="py-24 sm:py-32">
        <FadeUp>
          <div className="space-y-10 sm:space-y-14">
            <h2 className="display-heading text-3xl sm:text-5xl lg:text-6xl font-bold max-w-3xl">
              The work should be yours.
            </h2>
            <h2 className="display-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-[#9C0075] dark:text-[#D94FB5] max-w-3xl lg:ml-24">
              You should be able to defend it.
            </h2>
            <h2 className="display-heading text-3xl sm:text-5xl lg:text-6xl font-bold max-w-3xl lg:ml-48">
              Research should go further than the paper.
            </h2>
          </div>
        </FadeUp>
      </Section>

      {/* Short RBS band at the bottom, handing back to the Lab */}
      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-12 space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Resonating Beyond Sound (RBS)
              </p>
              <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--text-primary)]">
                Resonating Beyond Sound (RBS) is a Resonans program that translates research into
                solutions for the deaf community in Nigeria, run as a fellowship of nine fellows in
                three teams: workplace and economic inclusion, education and learning inclusion,
                communication and social inclusion.
              </p>

              <div className="space-y-2 pt-1">
                <p className="text-base font-normal leading-relaxed text-[var(--text-muted)]">
                  {RBS_PARTNER_LINE}
                </p>
                <OptionalRbsLine value={RBS_STATUS} />
                <OptionalRbsLine value={RBS_RESULT} />
                <OptionalRbsLine value={RBS_LESSON} />
              </div>

              <div className="pt-4">
                <Link
                  to="/program"
                  className="res-focus inline-flex items-center rounded-[10px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
                >
                  See the {LAB_NAME}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <IllustrationSlot
                illustrationKey="study-group-scene"
                className="aspect-[4/3] w-full rounded-[20px]"
              />
            </div>
          </div>

          <div className="mt-12 space-y-3">
            <Button
              variant="primary"
              isHelpDesk
              trackEvent="help_desk_click"
              pageName="about:bottom"
            >
              Book a free call
            </Button>
            <PrivacyNote />
          </div>
        </FadeUp>
      </Section>

      <FinalCta pageName="about" />
    </main>
  );
}
