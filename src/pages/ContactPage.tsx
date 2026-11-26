import {
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PARTNER_FORM_URL,
  WHATSAPP_URL,
} from '../config/links';
import { isConfigured } from '../config/setup';
import { buildOutboundUrl, isPlaceholder } from '../lib/track';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { IllustrationSlot } from '../components/IllustrationSlot';
import { LogoFragment } from '../components/LogoFragment';
import { FadeUp } from '../components/FadeUp';
import { FinalCta } from '../components/FinalCta';
import { PrivacyNote } from '../components/PrivacyNote';

interface ContactRowProps {
  label: string;
  value: string;
}

function ContactCard({ label, value }: ContactRowProps) {
  const placeholder = isPlaceholder(value);
  const resolved = placeholder
    ? null
    : value.includes('@') && !value.startsWith('mailto:')
      ? `mailto:${value}`
      : buildOutboundUrl(value);

  return (
    <div className="rounded-[20px] bg-[var(--surface-card)] card-shadow p-8 space-y-3">
      <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">{label}</p>
      {resolved ? (
        <a
          href={resolved}
          target={resolved.startsWith('mailto:') ? undefined : '_blank'}
          rel={resolved.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          className="res-focus inline-block rounded-[8px] text-xl sm:text-2xl font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8 hover:opacity-80 break-all"
        >
          {value}
        </a>
      ) : (
        <p className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)] break-all">
          {value}
        </p>
      )}
    </div>
  );
}

export function ContactPage() {
  usePageMeta({
    title: 'Contact — Resonans',
    description:
      'Reach Resonans on WhatsApp or email, or get in touch for school, department, and sponsor partnerships.',
  });

  const showInstagram = isConfigured(INSTAGRAM_URL);
  const showLinkedin = isConfigured(LINKEDIN_URL);
  const partnerHref = isConfigured(PARTNER_FORM_URL) ? buildOutboundUrl(PARTNER_FORM_URL) : null;

  return (
    <main>
      <Panel className="py-24 sm:py-32">
        <LogoFragment crop="hero-right" onPurple parallax />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#E8CD00]">
              Contact
            </p>
            <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
              Talk to us <span className="text-[#D94FB5]">directly.</span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <IllustrationSlot
              illustrationKey="contact-scene"
              className="aspect-[16/11] w-full rounded-[20px] shadow-[0_24px_48px_-16px_rgba(15,0,26,0.45)]"
            />
          </div>
        </div>
      </Panel>

      <Section variant="base">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <ContactCard label="WhatsApp" value={WHATSAPP_URL} />
              <ContactCard label="Email" value={EMAIL} />
              {showInstagram && <ContactCard label="Instagram" value={INSTAGRAM_URL} />}
              {showLinkedin && <ContactCard label="LinkedIn" value={LINKEDIN_URL} />}
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
              <IllustrationSlot
                illustrationKey="help-desk-call-scene"
                decorative
                className="aspect-[4/3] w-full rounded-[18px]"
              />
              <IllustrationSlot
                illustrationKey="door-organisation"
                decorative
                className="aspect-[4/3] w-full rounded-[18px]"
              />
            </div>
          </div>
        </FadeUp>
      </Section>

      {partnerHref && (
        <Section variant="alt">
          <FadeUp>
            <div className="max-w-3xl rounded-[20px] bg-[var(--surface-card-alt)] card-shadow p-8 sm:p-12 space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Schools, departments and sponsors
              </p>
              <h2 className="display-heading text-2xl sm:text-4xl font-bold leading-snug">
                Interested in working with us?{' '}
                <a
                  href={partnerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="res-focus rounded-[8px] font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8"
                >
                  Open partner form
                </a>
              </h2>
              <PrivacyNote />
            </div>
          </FadeUp>
        </Section>
      )}

      <FinalCta pageName="contact" />
    </main>
  );
}
