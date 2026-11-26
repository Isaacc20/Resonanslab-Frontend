import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AMBASSADOR_FORM_URL, ASSOCIATE_APPLICATION_URL } from '../config/links';
import { PARKED } from '../config/parked';
import { PROGRAM_NAME } from '../config/site';
import { isConfigured } from '../config/setup';
import { Button } from './Button';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from './ThemeProvider';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/beyond-the-paper', label: 'Beyond the paper' },
  { to: '/help-desk', label: 'Research Help Desk' },
  ...(PARKED.howItWorksPage ? [{ to: '/how-it-works', label: 'How it works' }] : []),
  { to: '/program', label: PROGRAM_NAME },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { resolvedTheme } = useTheme();
  const showJoinLink =
    isConfigured(ASSOCIATE_APPLICATION_URL) || isConfigured(AMBASSADOR_FORM_URL);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const logoSrc =
    resolvedTheme === 'dark' ? '/images/logo-full-light.png' : '/images/logo-full-colour.png';

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--surface-base)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Brand Logo (swaps automatically with theme) */}
          <Link
            to="/"
            className="res-focus shrink-0 rounded-[8px] py-1"
            aria-label="Resonans home"
          >
            <img
              src={logoSrc}
              alt="Resonans"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`res-focus whitespace-nowrap shrink-0 rounded-[8px] px-1 py-1 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#9C0075] dark:text-[#EFEFEF] underline decoration-4 underline-offset-8'
                      : 'text-[var(--text-primary)] hover:text-[#9C0075] dark:hover:text-[#EFEFEF]/80'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + Header CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />

            <div className="hidden sm:block">
              <Button
                variant="primary"
                isHelpDesk
                trackEvent="help_desk_click"
                pageName={`header:${pathname}`}
                className="px-5 py-2.5 text-sm min-h-[44px]"
              >
                Book a free call
              </Button>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="res-focus xl:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#4B0082] text-[#EFEFEF] cursor-pointer"
            >
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <line
                    x1="5"
                    y1="5"
                    x2="19"
                    y2="19"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="19"
                    y1="5"
                    x2="5"
                    y2="19"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <line
                    x1="3"
                    y1="7"
                    x2="21"
                    y2="7"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="3"
                    y1="17"
                    x2="21"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile / Tablet Navigation Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F001A] text-[#EFEFEF] px-6 py-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="res-focus rounded-[8px] py-1"
              aria-label="Resonans home"
            >
              <img
                src="/images/logo-full-light.png"
                alt="Resonans"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-3">
              <ThemeToggle onPurple />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="res-focus inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#4B0082] text-[#EFEFEF] cursor-pointer"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <line
                    x1="5"
                    y1="5"
                    x2="19"
                    y2="19"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="19"
                    y1="5"
                    x2="5"
                    y2="19"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <nav aria-label="Mobile navigation links" className="my-10 flex flex-col gap-5">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`res-focus rounded-[10px] py-1 text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                    isActive ? 'text-[#D94FB5]' : 'text-[#EFEFEF] hover:text-[#D94FB5]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="space-y-4 pb-4">
            <Button
              variant="primary"
              isHelpDesk
              trackEvent="help_desk_click"
              pageName={`mobile_menu:${pathname}`}
              fullWidth
            >
              Book a free call
            </Button>
            <div className="flex flex-wrap gap-6 pt-2 text-sm font-semibold text-[#EFEFEF]/80">
              {showJoinLink && (
                <Link to="/join" onClick={() => setMenuOpen(false)} className="hover:text-[#EFEFEF]">
                  Join us
                </Link>
              )}
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-[#EFEFEF]">
                Contact
              </Link>
              {/* <Link to="/privacy" onClick={() => setMenuOpen(false)} className="hover:text-[#EFEFEF]">
                Privacy
              </Link>
              <Link to="/terms" onClick={() => setMenuOpen(false)} className="hover:text-[#EFEFEF]">
                Terms
              </Link> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
