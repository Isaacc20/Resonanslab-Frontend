import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRIVACY_PAGE } from '../config/links';
import { LAB_NAME, ROLE_NAME } from '../config/site';
import { usePageMeta } from '../lib/meta';
import { Panel } from '../components/Panel';
import { Section } from '../components/Section';
import { FinalCta } from '../components/FinalCta';

const TERMS_SECTIONS = [
  { id: 'about-these-terms', title: '1. About these terms' },
  { id: 'what-we-do', title: '2. What we do' },
  { id: 'no-promises', title: '3. No promises' },
  { id: 'the-free-call', title: '4. The free call' },
  { id: 'the-paid-package', title: '5. The paid package' },
  { id: 'the-referral-offer', title: '6. The referral offer' },
  { id: 'what-we-ask-of-you', title: '7. What we ask of you' },
  { id: 'our-limits', title: '8. Our limits' },
  { id: 'changes', title: '9. Changes' },
  { id: 'law', title: '10. Law' },
  { id: 'contact', title: '11. Contact' },
] as const;

export function TermsPage() {
  usePageMeta({
    title: 'Terms of use — Resonans',
    description: `Terms of use for Resonans and the ${LAB_NAME}. We guide you. You do the work, and it stays yours.`,
  });

  const [activeSectionId, setActiveSectionId] = useState<string>(TERMS_SECTIONS[0].id);

  useEffect(() => {
    const elements = TERMS_SECTIONS.map((section) =>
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
            Terms of use
          </h1>
          <p className="text-base font-normal text-[#EFEFEF]/85">
            Last updated: 26 November 2026
          </p>

          <div className="rounded-[20px] bg-[#1D0033] card-shadow p-6 sm:p-8 space-y-2">
            <p className="text-sm font-semibold tracking-wide text-[#E8CD00]">Short version</p>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#EFEFEF]">
              We guide you. You do the work, and it stays yours. We can&apos;t promise results.
              Referral rules are in section 6.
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

            <nav aria-label="Jump to a terms section" className="flex flex-col gap-2">
              {TERMS_SECTIONS.map((section) => {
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
                to={PRIVACY_PAGE}
                className="res-focus inline-flex items-center rounded-[10px] py-1 text-sm font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-2 underline-offset-4 hover:opacity-80"
              >
                Read our Privacy policy
              </Link>
            </div>
          </aside>

          <article className="lg:col-span-8 max-w-[68ch] space-y-12 text-base sm:text-lg font-normal leading-relaxed text-[var(--text-primary)]">
            <section id="about-these-terms" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                1. About these terms
              </h2>
              <p>
                These terms cover the Resonans Research Lab, run by [LEGAL NAME]
                (&quot;Resonans&quot;, &quot;we&quot;). When you book a free call, make a referral
                link or pay for the package, you agree to these terms and to our{' '}
                <Link
                  to={PRIVACY_PAGE}
                  className="res-focus font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-2 underline-offset-4 hover:opacity-80"
                >
                  Privacy policy
                </Link>
                .
              </p>
            </section>

            <section id="what-we-do" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                2. What we do
              </h2>
              <p>
                We guide final-year students through their research projects. Guidance means we help
                you think, plan, understand and prepare. We never write or draft any part of your
                work. You stay the author. Your work belongs to you.
              </p>
              <p>
                You are responsible for following your school&apos;s rules, including its rules on
                academic honesty. If you ask us to write your work, or to help you pass off someone
                else&apos;s work as yours, we will say no. We may end your support if it continues.
              </p>
            </section>

            <section id="no-promises" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                3. No promises
              </h2>
              <p>
                We show doors your project could open: an interview, an application, a paper, a
                competition, a product or an organisation. These are possibilities, not promises. We
                do not promise any grade, degree result, interview, place, scholarship, publication,
                job or business. Results depend on you, your school and other people.
              </p>
            </section>

            <section id="the-free-call" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                4. The free call
              </h2>
              <p>
                The Research Help Desk is a free online call. It normally costs ₦5,000. We may limit
                how many free calls we offer each week, and we may reschedule a call if we need to.
              </p>
            </section>

            <section id="the-paid-package" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                5. The paid package
              </h2>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>Name: [PACKAGE NAME].</li>
                <li>
                  Price: ₦5,000 a week, with six weekly payments covering the full package, or
                  ₦27,250 paid once.
                </li>
                <li>Support runs for [6 OR 8] weeks. Help with analysis is included.</li>
                <li>Payments go through [PAYMENT PROVIDER].</li>
                <li>If a weekly payment is missed: [MISSED PAYMENT RULE].</li>
                <li>Refunds: [REFUND POLICY].</li>
              </ul>
            </section>

            <section id="the-referral-offer" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                6. The referral offer
              </h2>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>
                  Anyone can make a referral link. The free package is for final-year students.
                </li>
                <li>
                  Refer 20 different final-year students who each complete a free call, and your
                  full package is free.
                </li>
                <li>
                  A call is &quot;completed&quot; when the student takes part in the whole call with
                  a {ROLE_NAME} and we mark it done in our records. Booking a call is not enough.
                </li>
                <li>
                  Each person counts once. You do not count, and neither does anyone who had already
                  booked before using your link.
                </li>
                <li>
                  Fake, repeated, paid-for or misleading sign-ups do not count, and we may remove
                  them. Do not spam people, and do not promise anyone results on our behalf.
                </li>
                <li>
                  We check every referral by hand before giving the reward. We decide fairly, and we
                  will tell you your count if you ask.
                </li>
                <li>
                  The reward is the full package. It is not cash and it cannot be passed to someone
                  else.
                </li>
                <li>
                  We may change or stop this offer for new referrals at any time. If you have already
                  reached 20 completed calls, we will honour it.
                </li>
              </ul>
            </section>

            <section id="what-we-ask-of-you" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                7. What we ask of you
              </h2>
              <p>
                Give us true information. Be respectful to our team. Do not record or share a
                session publicly without our permission.
              </p>
            </section>

            <section id="our-limits" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                8. Our limits
              </h2>
              <p>
                We will do our work with reasonable care. We are not responsible for decisions made
                by your school, or for losses that we could not reasonably have predicted. If we are
                ever responsible to you for something, it is limited to the amount you paid us.
                Nothing in these terms limits any right you have by law.
              </p>
            </section>

            <section id="changes" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                9. Changes
              </h2>
              <p>
                We may update these terms. New terms apply to new bookings. If you have paid, the
                terms you paid under apply to that package.
              </p>
            </section>

            <section id="law" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                10. Law
              </h2>
              <p>
                These terms follow the laws of the Federal Republic of Nigeria. If there is a
                problem, we will first try to sort it out by talking to you.
              </p>
            </section>

            <section id="contact" className="scroll-mt-[104px] space-y-4">
              <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                11. Contact
              </h2>
              <p>[EMAIL] or WhatsApp [WHATSAPP].</p>
            </section>

            <div className="pt-4">
              <p className="text-base text-[var(--text-muted)]">
                See also:{' '}
                <Link
                  to={PRIVACY_PAGE}
                  className="res-focus font-semibold text-[#9C0075] dark:text-[#EFEFEF] underline decoration-2 underline-offset-4 hover:opacity-80"
                >
                  Privacy policy
                </Link>
              </p>
            </div>
          </article>
        </div>
      </Section>

      <FinalCta pageName="terms" />
    </main>
  );
}
