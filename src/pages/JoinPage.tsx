import { AMBASSADOR_FORM_URL, ASSOCIATE_APPLICATION_URL } from '../config/links';
import {
  AMBASSADOR_SUMMARY,
  ASSOCIATE_ROLE_SUMMARY,
  COMPENSATION_WORDING,
  ROLE_NAME,
} from '../config/site';
import { isConfigured } from '../config/setup';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { LogoFragment } from '../components/LogoFragment';
import { FadeUp } from '../components/FadeUp';
import { PrivacyNote } from '../components/PrivacyNote';
import { FinalCta } from '../components/FinalCta';

export function JoinPage() {
  usePageMeta({
    title: 'Join us — Resonans',
    description:
      'Apply to become a Research Associate or student ambassador with Resonans.',
  });

  const showAssociate = isConfigured(ASSOCIATE_APPLICATION_URL);
  const showAmbassador = isConfigured(AMBASSADOR_FORM_URL);
  const showAssociateSummary = isConfigured(ASSOCIATE_ROLE_SUMMARY);
  const showCompensation = isConfigured(COMPENSATION_WORDING);
  const showAmbassadorSummary = isConfigured(AMBASSADOR_SUMMARY);

  return (
    <main>
      <Panel className="py-24 sm:py-32">
        <LogoFragment crop="hero-right" onPurple parallax />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
              Join us
            </p>
            <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
              Help students <span className="text-[#D94FB5]">own</span> their research.
            </h1>
          </div>

          <div className="lg:col-span-5">
            <IllustrationSlot
              illustrationKey="join-scene"
              className="aspect-[16/11] w-full rounded-[20px] shadow-[0_24px_48px_-16px_rgba(15,0,26,0.45)]"
            />
          </div>
        </div>
      </Panel>

      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {showAssociate && (
              <div className="rounded-[20px] bg-[var(--surface-card)] card-shadow p-9 sm:p-11 space-y-6">
                <IllustrationSlot
                  illustrationKey="associate-session-scene"
                  decorative
                  className="aspect-[16/10] w-full rounded-[14px]"
                />
                <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                  Role 01
                </p>
                <h2 className="display-heading text-3xl sm:text-4xl font-bold leading-tight">
                  Become a {ROLE_NAME}
                </h2>
                {showAssociateSummary && (
                  <p className="text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                    {ASSOCIATE_ROLE_SUMMARY}
                  </p>
                )}
                {showCompensation && (
                  <p className="text-base font-semibold text-[var(--text-primary)]">
                    {COMPENSATION_WORDING}
                  </p>
                )}
                <div className="space-y-3 pt-2">
                  <Button
                    variant="primary"
                    href={ASSOCIATE_APPLICATION_URL}
                    external
                    trackEvent="apply_associate_click"
                    pageName="join:associate"
                  >
                    Apply as a {ROLE_NAME}
                  </Button>
                  <PrivacyNote />
                </div>
              </div>
            )}

            {showAmbassador && (
              <div className="rounded-[20px] bg-[var(--surface-card)] card-shadow p-9 sm:p-11 space-y-6 md:translate-y-8">
                <IllustrationSlot
                  illustrationKey="campus-scene"
                  decorative
                  className="aspect-[16/10] w-full rounded-[14px]"
                />
                <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                  Role 02
                </p>
                <h2 className="display-heading text-3xl sm:text-4xl font-bold leading-tight">
                  Student ambassadors
                </h2>
                {showAmbassadorSummary && (
                  <p className="text-lg font-normal leading-relaxed text-[var(--text-muted)]">
                    {AMBASSADOR_SUMMARY}
                  </p>
                )}
                <div className="space-y-3 pt-2">
                  <Button
                    variant="secondary"
                    href={AMBASSADOR_FORM_URL}
                    external
                    trackEvent="apply_ambassador_click"
                    pageName="join:ambassador"
                  >
                    Apply as an ambassador
                  </Button>
                  <PrivacyNote />
                </div>
              </div>
            )}
          </div>
        </FadeUp>
      </Section>

      <FinalCta pageName="join" />
    </main>
  );
}
