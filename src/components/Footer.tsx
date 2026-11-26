import { Link } from 'react-router-dom';
import {
  AMBASSADOR_FORM_URL,
  ASSOCIATE_APPLICATION_URL,
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  // PRIVACY_PAGE,
  // TERMS_PAGE,
  WHATSAPP_URL,
} from '../config/links';
import { PARKED } from '../config/parked';
import { LAB_NAME, PROGRAM_NAME, REFERRAL_TARGET } from '../config/site';
import { isConfigured } from '../config/setup';
import { buildOutboundUrl, isPlaceholder } from '../lib/track';

function FooterOutboundLink({ label, value }: { label: string; value: string }) {
  if (isPlaceholder(value)) {
    return (
      <span className="text-sm font-normal text-[#EFEFEF]/75">
        {label}: <span className="font-semibold text-[#EFEFEF]">{value}</span>
      </span>
    );
  }

  const href =
    value.includes('@') && !value.startsWith('mailto:')
      ? `mailto:${value}`
      : buildOutboundUrl(value) ?? value;
  const isMail = href.startsWith('mailto:');

  return (
    <a
      href={href}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noopener noreferrer'}
      className="res-focus rounded-[6px] text-sm font-semibold text-[#EFEFEF] hover:text-[#EFEFEF]/80 transition-colors"
    >
      {label}
    </a>
  );
}

/**
 * Always dark (#0F001A) in both themes, using the light logo.
 */
export function Footer() {
  const showJoin =
    isConfigured(ASSOCIATE_APPLICATION_URL) || isConfigured(AMBASSADOR_FORM_URL);
  const showInstagram = isConfigured(INSTAGRAM_URL);
  const showLinkedin = isConfigured(LINKEDIN_URL);

  return (
    <footer className="bg-[#0F001A] text-[#EFEFEF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="res-focus inline-block rounded-[8px]" aria-label="Resonans home">
              <img
                src="/images/logo-full-light.png"
                alt="Resonans"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-base font-normal leading-relaxed text-[#EFEFEF]/80">
              {LAB_NAME}, our current program. Guidance for final-year students across Nigeria.
            </p>
          </div>

          {/* Program Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold tracking-wide text-[#EFEFEF]/75">Program</h2>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <Link to="/" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/beyond-the-paper"
                  className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors"
                >
                  Beyond the paper
                </Link>
              </li>
              <li>
                <Link to="/help-desk" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                  Research Help Desk
                </Link>
              </li>
              {PARKED.howItWorksPage && (
                <li>
                  <Link
                    to="/how-it-works"
                    className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors"
                  >
                    How it works
                  </Link>
                </li>
              )}
              <li>
                <Link to="/program" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                  {PROGRAM_NAME}
                </Link>
              </li>
              <li>
                <Link to="/about" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/faq" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-sm font-semibold tracking-wide text-[#EFEFEF]/75">Connect</h2>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <Link to="/refer" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                  Refer {REFERRAL_TARGET}
                </Link>
              </li>
              {showJoin && (
                <li>
                  <Link to="/join" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                    Join us
                  </Link>
                </li>
              )}
              <li>
                <Link to="/contact" className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors">
                  Contact
                </Link>
              </li>
              {/* <li>
                <Link
                  to={PRIVACY_PAGE}
                  className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  to={TERMS_PAGE}
                  className="res-focus rounded-[6px] hover:text-[#EFEFEF]/75 transition-colors"
                >
                  Terms
                </Link>
              </li> */}
            </ul>

            <div className="pt-4 flex flex-col gap-2.5">
              <FooterOutboundLink label="WhatsApp" value={WHATSAPP_URL} />
              <FooterOutboundLink label="Email" value={EMAIL} />
              {showInstagram && <FooterOutboundLink label="Instagram" value={INSTAGRAM_URL} />}
              {showLinkedin && <FooterOutboundLink label="LinkedIn" value={LINKEDIN_URL} />}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 text-sm font-normal text-[#EFEFEF]/65">
          <p>© {new Date().getFullYear()} Resonans. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
