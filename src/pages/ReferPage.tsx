import { EMAIL } from '../config/links';
import {
  ONETIME_PRICE,
  PROGRAM_NAME,
  PROGRAM_SUMMARY,
  REFERRAL_RULES_NOTE,
  REFERRAL_TARGET,
  REFERRAL_TERMS,
} from '../config/site';
import { isConfigured } from '../config/setup';
import { track } from '../lib/track';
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
import { useReferralModal } from '../components/ReferralModal';

export function ReferPage() {
  const { openReferralModal } = useReferralModal();

  usePageMeta({
    title: `Refer ${REFERRAL_TARGET}, learn free — Resonans`,
    description: `Get the full ${PROGRAM_NAME} free. Refer ${REFERRAL_TARGET} students who complete a free call.`,
  });

  const emailConfigured = isConfigured(EMAIL);
  const emailHref = emailConfigured
    ? `mailto:${EMAIL.trim()}?subject=${encodeURIComponent('Referral link request')}`
    : null;
  const showTerms = isConfigured(REFERRAL_TERMS);

  return (
    <main>
      {/* Hero purple panel with refer illustration — leads with the reward */}
      <Panel className="py-24 sm:py-32 lg:py-36">
        <LogoFragment crop="hero-right" onPurple parallax />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
              Refer {REFERRAL_TARGET}, learn free
            </p>
            <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
              Get the full <span className="text-[#D94FB5]">{PROGRAM_NAME}</span> free.
            </h1>
            <p className="max-w-2xl text-lg sm:text-xl font-normal leading-relaxed text-[#EFEFEF]/90">
              Refer {REFERRAL_TARGET} students who complete a free call. Then your{' '}
              {PROGRAM_NAME}, worth {ONETIME_PRICE}, is on us.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <IllustrationSlot
              illustrationKey="refer"
              className="aspect-[16/11] w-full rounded-[20px] shadow-[0_24px_48px_-16px_rgba(15,0,26,0.45)]"
            />
            <div className="rounded-[20px] bg-[#2C004D] card-shadow p-6 sm:p-7 flex items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#EFEFEF]/75">
                  Completed calls target
                </p>
                <p className="mt-1 text-base font-semibold text-[#EFEFEF]">
                  Full {PROGRAM_NAME} ({ONETIME_PRICE} value) free
                </p>
              </div>
              <span className="text-5xl sm:text-6xl font-semibold leading-none tabular-nums text-[#D94FB5]">
                {REFERRAL_TARGET}
              </span>
            </div>
          </div>
        </div>
      </Panel>

      {/* How it works — 3 detailed steps */}
      <Section variant="base">
        <FadeUp>
          <div className="max-w-3xl space-y-4 mb-12">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              How it works
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              Three steps to free {PROGRAM_NAME}.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <NumberedBlock
              number="1"
              title="Ask us for your link"
              description="Message us on WhatsApp or email and ask for your link. We make one just for you."
              surface="card"
            />
            <NumberedBlock
              number="2"
              title="Share it with students who need it"
              description="Share your link with final-year students who could use a free call. When they fill the Help Desk form from your link, we see that they came from you."
              surface="card"
              className="md:translate-y-4"
            />
            <NumberedBlock
              number="3"
              title={`Reach ${REFERRAL_TARGET} completed calls and your ${PROGRAM_NAME} is free.`}
              description={`When ${REFERRAL_TARGET} of your students have completed their free call, you get ${PROGRAM_NAME} at no cost.`}
              surface="card"
              className="md:translate-y-8"
            />
          </div>
        </FadeUp>
      </Section>

      {/* How a call counts + What you get + Optional Terms */}
      <Section variant="alt">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <IllustrationSlot
                  illustrationKey="help-desk-call-scene"
                  decorative
                  className="aspect-[16/10] w-full rounded-[14px]"
                />
                <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                  How a call counts
                </p>
                <p className="text-lg sm:text-xl font-semibold leading-snug text-[var(--text-primary)]">
                  {REFERRAL_RULES_NOTE}
                </p>
              </div>
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                  <span>0 calls</span>
                  <span className="tabular-nums text-[#9C0075] dark:text-[#D94FB5]">
                    {REFERRAL_TARGET} completed calls
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="h-3 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]"
                >
                  <div className="h-full w-full rounded-full bg-[#4B0082]" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 sm:p-10 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-3">
                  <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                    What you get
                  </p>
                  <h2 className="display-heading text-2xl sm:text-4xl font-bold">
                    Full {PROGRAM_NAME},{' '}
                    <span className="text-[#9C0075] dark:text-[#D94FB5]">₦0.</span>
                  </h2>
                </div>
                <div className="sm:col-span-5">
                  <IllustrationSlot
                    illustrationKey="price-full"
                    decorative
                    className="aspect-[16/10] w-full rounded-[14px]"
                  />
                </div>
              </div>

              <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--text-primary)]">
                {PROGRAM_SUMMARY}
              </p>

              {showTerms && (
                <div className="rounded-[14px] bg-[var(--surface-alt)] p-5 space-y-1.5">
                  <p className="text-xs font-semibold tracking-wide text-[var(--eyebrow-color)]">
                    Terms
                  </p>
                  <p className="text-sm font-normal leading-relaxed text-[var(--text-muted)]">
                    {REFERRAL_TERMS}
                  </p>
                </div>
              )}
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* Get your link CTA */}
      <Section variant="base">
        <FadeUp>
          <div className="max-w-3xl rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 sm:p-12 space-y-6">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              Start referring
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl font-bold">
              Ask us for your personal link.
            </h2>

            <div className="space-y-4 pt-2">
              <Button
                variant="primary"
                pageName="refer:cta"
                onClick={() => openReferralModal('refer:cta')}
              >
                Get my special link
              </Button>

              <div>
                {emailHref ? (
                  <a
                    href={emailHref}
                    onClick={() => track('refer_link_request_click', 'refer:email')}
                    className="res-focus inline-flex items-center rounded-[8px] py-1 text-base font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80"
                  >
                    Or email us
                  </a>
                ) : (
                  <p className="text-sm font-normal text-[var(--text-muted)]">
                    Or email us: <span className="font-semibold text-[var(--text-primary)]">{EMAIL}</span>
                  </p>
                )}
              </div>

              <PrivacyNote />
            </div>
          </div>
        </FadeUp>
      </Section>

      <FinalCta pageName="refer" />
    </main>
  );
}
