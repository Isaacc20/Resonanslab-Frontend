import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TERMS_PAGE } from '../config/links';
import { ROLE_NAME } from '../config/site';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { FinalCta } from '../components/FinalCta';

const PRIVACY_SECTIONS = [
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'what-we-collect', title: 'What we collect' },
  { id: 'why-we-use-it', title: 'Why we use it' },
  { id: 'how-referrals-use-your-details', title: 'How referrals use your details' },
  { id: 'who-can-see-your-details', title: 'Who can see your details' },
  { id: 'how-long-we-keep-them', title: 'How long we keep them' },
  { id: 'your-rights', title: 'Your rights' },
  { id: 'keeping-your-details-safe', title: 'Keeping your details safe' },
  { id: 'age', title: 'Age' },
  { id: 'changes', title: 'Changes' },
] as const;

export function PrivacyPage() {
  usePageMeta({
    title: 'Privacy policy — Resonans',
    description:
      'We collect only what we need to book your free call, support your research and track referrals.',
  });

  const [activeSectionId, setActiveSectionId] = useState<string>(PRIVACY_SECTIONS[0].id);

  useEffect(() => {
    const elements = PRIVACY_SECTIONS.map((section) =>
      document.getElementById(section.id)
    ).filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      <Panel className="py-16 sm:py-24">
        <div className="relative z-10 max-w-3xl space-y-6">
          <h1 className="display-heading text-4xl sm:text-6xl font-bold text-[#EFEFEF]">
            Privacy policy
          </h1>
          <p className="text-base font-normal text-[#EFEFEF]/85">
            Last updated: 26 November 2026
          </p>

          <div className="rounded-[20px] bg-[#1D0033] card-shadow p-6 sm:p-8 space-y-2">
            <p className="text-sm font-semibold tracking-wide text-[#E8CD00]">Short version</p>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#EFEFEF]">
              We collect only what we need to book your free call, support your research and track
              referrals. We don&apos;t sell your details. You can ask to see, fix or delete them at
              any time.
            </p>
          </div>
        </div>
      </Panel>

      <Section variant="base">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-[100px] lg:self-start lg:max-h-[calc(100vh-124px)] lg:overflow-y-auto space-y-6 pr-1">
            <div className="space-y-2">
              <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                Sections
              </p>
            </div>

            <nav aria-label="Jump to a privacy section" className="flex flex-col gap-2">
              {PRIVACY_SECTIONS.map((section) => {
                const isActive = activeSectionId === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`res-focus rounded-[12px] px-4 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#4B0082] text-[#EFEFEF] card-shadow'
                        : 'bg-[var(--surface-card)] card-shadow text-[var(--text-primary)] hover:bg-[#4B0082]/10 dark:hover:bg-[#2C004D]'
                    }`}
                  >
                    {section.title}
                  </button>
                );
              })}
            </nav>

            <div className="pt-2">
              <Link
                to={TERMS_PAGE}
                className="res-focus inline-flex items-center rounded-[10px] py-1 text-sm font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-2 underline-offset-4 hover:opacity-80"
              >
                Read our Terms of use
              </Link>
            </div>
          </aside>

          <article className="lg:col-span-8 max-w-[68ch] space-y-12 text-base sm:text-lg font-normal leading-relaxed text-[var(--text-primary)]">
            <section id="who-we-are" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Who we are
              </h2>
              <p>
                Resonans, [LEGAL NAME], runs the Resonans Research Lab. Our address is [ADDRESS]. You
                can reach us at [EMAIL] or on WhatsApp at [WHATSAPP].
              </p>
            </section>

            <section id="what-we-collect" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                What we collect
              </h2>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>
                  When you book a free call: [FREE CALL FORM FIELDS, for example name, phone number,
                  email, school, course, project topic, how you heard about us, who referred you].
                </li>
                <li>
                  When you make a referral link: your first name, last name, phone number, your
                  referral code, and your agreement.
                </li>
                <li>
                  When you pay: confirmation of payment from [PAYMENT PROVIDER]. We do not see or
                  store your card details.
                </li>
                <li>When you message us: what you send us on WhatsApp or email.</li>
                <li>
                  On this site: your browser keeps a referral code (if you arrived through a
                  friend&apos;s link) and your own referral link (if you made one). These stay in
                  your browser. [ADD ANALYTICS DETAILS HERE IF YOU USE ANALYTICS, OR DELETE THIS
                  SENTENCE].
                </li>
              </ul>
            </section>

            <section id="why-we-use-it" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Why we use it
              </h2>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>To book your free call and run your support.</li>
                <li>To message you about your call, your support and your referrals.</li>
                <li>To count referrals and give rewards.</li>
                <li>To improve how we work.</li>
                <li>To meet legal duties.</li>
              </ul>
              <p>
                We use your details because you agreed to it, and because we need them to give you
                the service you asked for.
              </p>
            </section>

            <section id="how-referrals-use-your-details" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                How referrals use your details
              </h2>
              <p>
                When someone books through your link, we record your referral code next to their
                booking. We use this to count completed calls. We do not show your phone number to
                the people you refer. We tell you how many of your referrals completed a call. We do
                not share their details with you.
              </p>
            </section>

            <section id="who-can-see-your-details" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Who can see your details
              </h2>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>The Resonans team and our {ROLE_NAME}s, only to do their work.</li>
                <li>
                  Services we use to run Resonans: Google (Forms and Sheets), [HOSTING PROVIDER],
                  [PAYMENT PROVIDER] and WhatsApp. Some of them store data outside Nigeria.
                </li>
                <li>Anyone the law requires us to tell.</li>
              </ul>
              <p>We do not sell your details.</p>
            </section>

            <section id="how-long-we-keep-them" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                How long we keep them
              </h2>
              <p>
                We keep your details for [RETENTION PERIOD]. After that we delete them or remove
                your name from them.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Your rights
              </h2>
              <p>You can ask us to:</p>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>show you the details we hold about you</li>
                <li>fix anything that is wrong</li>
                <li>delete your details</li>
                <li>stop using your details for something you agreed to</li>
                <li>give you a copy of your details</li>
              </ul>
              <p>
                Email [EMAIL]. We will reply within 30 days. You can also complain to the Nigeria
                Data Protection Commission.
              </p>
            </section>

            <section id="keeping-your-details-safe" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Keeping your details safe
              </h2>
              <p>
                We only give access to people who need it, and we protect our accounts. No system is
                perfectly safe. If you think your details have been misused, tell us straight away.
              </p>
            </section>

            <section id="age" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Age
              </h2>
              <p>
                Resonans is for final-year students. If you are under 18, please ask a parent or
                guardian before you share your details.
              </p>
            </section>

            <section id="changes" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Changes
              </h2>
              <p>
                If we change this policy, we will update this page and the date at the top.
              </p>
            </section>

            <div className="pt-4">
              <p className="text-base text-[var(--text-muted)]">
                See also:{' '}
                <Link
                  to={TERMS_PAGE}
                  className="res-focus font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-2 underline-offset-4 hover:opacity-80"
                >
                  Terms of use
                </Link>
              </p>
            </div>
          </article>
        </div>
      </Section>

      <FinalCta pageName="privacy" />
    </main>
  );
}
