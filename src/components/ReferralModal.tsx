import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { PRIVACY_PAGE } from '../config/links';
import { REFERRAL_TARGET } from '../config/site';
import {
  buildPersonalReferralLink,
  clearPersonalLink,
  extractReferralProgressKey,
  fetchReferralProgress,
  generateUniqueReferralCode,
  getSavedPersonalLink,
  // isPlaceholder,
  isReferralConfigReady,
  savePersonalLink,
  submitReferrerDetails,
  track,
  type ReferralProgress,
  type SavedReferralLink,
} from '../lib/track';

interface ReferralModalContextValue {
  openReferralModal: (sourcePage?: string) => void;
}

const ReferralModalContext = createContext<ReferralModalContextValue>({
  openReferralModal: () => {},
});

export function useReferralModal() {
  return useContext(ReferralModalContext);
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  phone?: string;
  consent?: string;
}

export function ReferralModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sourcePage, setSourcePage] = useState('unknown');
  const [savedLink, setSavedLink] = useState<SavedReferralLink | null>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [configError, setConfigError] = useState<string | null>(null);

  const [copied, setCopied] = useState(false);
  const [isCreatingLink, setIsCreatingLink] = useState(false);
  const isCreatingLinkRef = useRef(false);
  const copyTimerRef = useRef<number | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  type ProgressStatus = 'idle' | 'loading' | 'found' | 'not_found' | 'error';
  const [progressStatus, setProgressStatus] = useState<ProgressStatus>('idle');
  const [progressData, setProgressData] = useState<ReferralProgress | null>(null);
  const [lookupCode, setLookupCode] = useState('');
  const [checkedCode, setCheckedCode] = useState('');
  const [lookupInputError, setLookupInputError] = useState<string | null>(null);
  const progressReqIdRef = useRef(0);

  const loadProgress = useCallback(async (rawCode: string) => {
    const key = extractReferralProgressKey(rawCode);
    if (!key) {
      setLookupInputError('Please enter your referral code.');
      return;
    }

    const reqId = ++progressReqIdRef.current;
    setLookupInputError(null);
    setCheckedCode(rawCode.trim());
    setProgressStatus('loading');

    try {
      const result = await fetchReferralProgress(rawCode);
      if (progressReqIdRef.current !== reqId) return;

      if (result) {
        setProgressData(result);
        setProgressStatus('found');
      } else {
        setProgressData(null);
        setProgressStatus('not_found');
      }
    } catch {
      if (progressReqIdRef.current !== reqId) return;
      setProgressData(null);
      setProgressStatus('error');
    }
  }, []);

  const openReferralModal = useCallback(
    (page = 'unknown') => {
      progressReqIdRef.current += 1;
      const existing = getSavedPersonalLink();
      setSourcePage(page);
      setSavedLink(existing);
      setErrors({});
      setConfigError(null);
      setCopied(false);
      setLookupCode('');
      setCheckedCode('');
      setLookupInputError(null);
      setProgressData(null);
      setProgressStatus('idle');
      setIsOpen(true);
      track('refer_link_request_click', page);

      if (existing) {
        void loadProgress(existing.code);
      }
    },
    [loadProgress]
  );

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    if (!savedLink) {
      window.setTimeout(() => {
        firstInputRef.current?.focus();
      }, 20);
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeModal, savedLink]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreatingLinkRef.current) {
      return;
    }

    const existing = getSavedPersonalLink();
    if (existing) {
      setConfigError(null);
      setSavedLink(existing);
      void loadProgress(existing.code);
      return;
    }

    const nextErrors: FormErrors = {};

    const cleanFirstAlnum = firstName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');

    if (!firstName.trim()) {
      nextErrors.firstName = 'Please enter your first name.';
    } else if (!cleanFirstAlnum) {
      nextErrors.firstName = 'Use letters or numbers in your first name.';
    }

    if (!lastName.trim()) {
      nextErrors.lastName = 'Please enter your last name.';
    }

    if (!phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    }

    if (!consent) {
      nextErrors.consent = 'Please tick this box to continue.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!isReferralConfigReady()) {
      setConfigError("This isn't ready yet. Please try again soon.");
      return;
    }

    isCreatingLinkRef.current = true;
    setIsCreatingLink(true);

    try {
      const code = await generateUniqueReferralCode(firstName, 5);
      const link = buildPersonalReferralLink(code);
      if (link.includes('[') || link.includes(']')) {
        setConfigError("This isn't ready yet. Please try again soon.");
        return;
      }

      const record: SavedReferralLink = { code, link };

      savePersonalLink(record);
      submitReferrerDetails({
        firstName,
        lastName,
        phone,
        code,
        link,
      });
      track('refer_link_request_click', `${sourcePage}:submit`);

      setConfigError(null);
      setSavedLink(record);
      void loadProgress(record.code);
    } finally {
      isCreatingLinkRef.current = false;
      setIsCreatingLink(false);
    }
  };

  const handleResetLink = () => {
    progressReqIdRef.current += 1;
    clearPersonalLink();
    setSavedLink(null);
    setFirstName('');
    setLastName('');
    setPhone('');
    setConsent(false);
    setErrors({});
    setConfigError(null);
    setCopied(false);
    setLookupCode('');
    setCheckedCode('');
    setLookupInputError(null);
    setProgressData(null);
    setProgressStatus('idle');
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void loadProgress(lookupCode);
  };

  const handleCopy = async () => {
    if (!savedLink) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(savedLink.link);
      } else {
        const temp = document.createElement('textarea');
        temp.value = savedLink.link;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  };

  /*
  const privacyHref = PRIVACY_PAGE.trim();
  const isInternalRoute = !isPlaceholder(privacyHref) && privacyHref.startsWith('/');

  const renderPrivacyWord = () => {
    const linkClass =
      'res-focus font-semibold text-[#9C0075] dark:text-[#D94FB5] underline decoration-2 underline-offset-4 hover:opacity-80';

    if (isInternalRoute) {
      return (
        <Link
          to={privacyHref}
          onClick={(e) => {
            e.stopPropagation();
            closeModal();
          }}
          className={linkClass}
        >
          privacy
        </Link>
      );
    }

    const isExternalUrl = !isPlaceholder(privacyHref) && privacyHref.startsWith('http');

    return (
      <a
        href={privacyHref}
        target={isExternalUrl ? '_blank' : undefined}
        rel={isExternalUrl ? 'noopener noreferrer' : undefined}
        onClick={(e) => e.stopPropagation()}
        className={linkClass}
      >
        privacy
      </a>
    );
  };
  */

  const whatsAppShareUrl = savedLink
    ? `https://wa.me/?text=${encodeURIComponent(
        `Get free help with your final-year research from Resonans: ${savedLink.link}`
      )}`
    : '#';

  return (
    <ReferralModalContext.Provider value={{ openReferralModal }}>
      {children}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="referral-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F001A]/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[500px] rounded-[20px] bg-[#FFFFFF] dark:bg-[#1D0033] text-[var(--text-primary)] card-shadow p-6 sm:p-9 space-y-6 my-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
                  {savedLink ? 'Your special link' : 'Get my special link'}
                </p>
                <h2
                  id="referral-modal-title"
                  className="display-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                >
                  {savedLink ? 'Share your link.' : 'Create your link.'}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={closeModal}
                className="res-focus inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--surface-base)] dark:bg-[#2C004D] text-[var(--text-primary)] cursor-pointer hover:opacity-80"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

            {savedLink ? (
              <div className="space-y-5">
                <div className="rounded-[16px] bg-[var(--surface-base)] dark:bg-[#2C004D] p-5 space-y-2">
                  <p className="text-sm sm:text-base font-mono font-semibold text-[var(--text-primary)] break-all select-all">
                    {savedLink.link}
                  </p>
                </div>

                <p className="text-base font-normal text-[var(--text-muted)]">
                  Free package for final-year students.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="res-focus inline-flex flex-1 items-center justify-center rounded-[12px] bg-[#E8CD00] px-6 py-3.5 text-base font-semibold leading-none text-[#0F001A] shadow-[4px_4px_0_0_#0F001A] dark:shadow-none hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 cursor-pointer min-h-[48px]"
                  >
                    {copied ? 'Copied' : 'Copy link'}
                  </button>

                  <a
                    href={whatsAppShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="res-focus inline-flex flex-1 items-center justify-center rounded-[12px] bg-[#4B0082] px-6 py-3.5 text-base font-semibold leading-none text-[#EFEFEF] hover:bg-[#3B0066] transition-colors cursor-pointer min-h-[48px]"
                  >
                    Share on WhatsApp
                  </a>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleResetLink}
                    className="res-focus rounded-[8px] py-1 text-sm font-semibold text-[var(--text-muted)] underline decoration-2 underline-offset-4 hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Not you? Make a new link
                  </button>
                </div>

                <div className="rounded-[16px] bg-[var(--surface-base)] dark:bg-[#2C004D] p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Your referral progress
                    </h3>
                    <button
                      type="button"
                      disabled={progressStatus === 'loading'}
                      onClick={() => void loadProgress(savedLink.code)}
                      className="res-focus rounded-[8px] bg-[#FFFFFF] dark:bg-[#1D0033] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] card-shadow hover:opacity-85 disabled:opacity-60 cursor-pointer"
                    >
                      {progressStatus === 'loading' ? 'Checking...' : 'Refresh'}
                    </button>
                  </div>

                  {progressStatus === 'loading' && !progressData && (
                    <p className="text-sm font-normal text-[var(--text-muted)]">
                      Checking your progress...
                    </p>
                  )}

                  {progressStatus === 'error' && (
                    <p className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]">
                      We couldn&apos;t load your progress. Try again in a moment.
                    </p>
                  )}

                  {progressStatus === 'not_found' && (
                    <p className="text-sm font-normal leading-relaxed text-[var(--text-muted)]">
                      We can&apos;t see your link yet. New links can take up to 10 minutes to show.
                    </p>
                  )}

                  {progressStatus === 'found' && progressData && (
                    <div className="space-y-3">
                      <div className="space-y-1 text-sm font-normal text-[var(--text-primary)]">
                        <p>{progressData.booked} friends have booked a free call</p>
                        <p>{progressData.completed} have completed it</p>
                      </div>

                      <div className="space-y-1.5">
                        <div
                          aria-hidden="true"
                          className="h-3 w-full overflow-hidden rounded-full bg-[#FFFFFF] dark:bg-[#1D0033]"
                        >
                          <div
                            className="h-full rounded-full bg-[#4B0082] dark:bg-[#D94FB5] transition-all duration-300"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round((progressData.completed / REFERRAL_TARGET) * 100)
                              )}%`,
                            }}
                          />
                        </div>
                        <p className="text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                          {progressData.completed} of {REFERRAL_TARGET}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="ref-first-name"
                    className="block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    First name
                  </label>
                  <input
                    ref={firstInputRef}
                    id="ref-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (errors.firstName) setErrors((prev) => ({ ...prev, firstName: undefined }));
                    }}
                    className="res-focus w-full rounded-[12px] bg-[var(--surface-base)] dark:bg-[#2C004D] px-4 py-3 text-base font-normal text-[var(--text-primary)]"
                  />
                  {errors.firstName && (
                    <p className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ref-last-name"
                    className="block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    Last name
                  </label>
                  <input
                    id="ref-last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      if (errors.lastName) setErrors((prev) => ({ ...prev, lastName: undefined }));
                    }}
                    className="res-focus w-full rounded-[12px] bg-[var(--surface-base)] dark:bg-[#2C004D] px-4 py-3 text-base font-normal text-[var(--text-primary)]"
                  />
                  {errors.lastName && (
                    <p className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]">
                      {errors.lastName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ref-phone"
                    className="block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    Phone number
                  </label>
                  <input
                    id="ref-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className="res-focus w-full rounded-[12px] bg-[var(--surface-base)] dark:bg-[#2C004D] px-4 py-3 text-base font-normal text-[var(--text-primary)]"
                  />
                  {errors.phone && (
                    <p className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 pt-1">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      className="res-focus mt-1 h-5 w-5 shrink-0 rounded-[4px] accent-[#4B0082] cursor-pointer"
                    />
                    <span className="text-sm font-normal leading-relaxed text-[var(--text-primary)]">
                      I agree Resonans can message me about my referrals{/* ({renderPrivacyWord()}) */}.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-2">
                  {configError && (
                    <p
                      className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]"
                      role="alert"
                    >
                      {configError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isCreatingLink}
                    className="res-focus inline-flex w-full items-center justify-center rounded-[12px] bg-[#E8CD00] px-7 py-3.5 text-base font-semibold leading-none text-[#0F001A] shadow-[4px_4px_0_0_#0F001A] dark:shadow-none hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-transform duration-150 cursor-pointer min-h-[48px]"
                  >
                    {isCreatingLink ? 'Making your link...' : 'Get my link'}
                  </button>
                </div>
              </form>
            )}

            {!savedLink && (
              <div className="rounded-[16px] bg-[var(--surface-base)] dark:bg-[#2C004D] p-5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    Your referral progress
                  </h3>
                  {(checkedCode || progressStatus !== 'idle') && (
                    <button
                      type="button"
                      disabled={progressStatus === 'loading'}
                      onClick={() => void loadProgress(lookupCode.trim() || checkedCode)}
                      className="res-focus rounded-[8px] bg-[#FFFFFF] dark:bg-[#1D0033] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] card-shadow hover:opacity-85 disabled:opacity-60 cursor-pointer"
                    >
                      {progressStatus === 'loading' ? 'Checking...' : 'Refresh'}
                    </button>
                  )}
                </div>

                <form onSubmit={handleLookupSubmit} noValidate className="space-y-2">
                  <label
                    htmlFor="ref-lookup-code"
                    className="block text-sm font-normal text-[var(--text-muted)]"
                  >
                    Already have a link? Paste your code to check your progress.
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="ref-lookup-code"
                      name="lookupCode"
                      type="text"
                      placeholder="e.g. ada-k7x2"
                      value={lookupCode}
                      onChange={(e) => {
                        setLookupCode(e.target.value);
                        if (lookupInputError) setLookupInputError(null);
                      }}
                      className="res-focus min-w-0 flex-1 rounded-[12px] bg-[#FFFFFF] dark:bg-[#1D0033] px-3.5 py-2.5 text-sm font-normal text-[var(--text-primary)]"
                    />
                    <button
                      type="submit"
                      disabled={progressStatus === 'loading'}
                      className="res-focus shrink-0 rounded-[12px] bg-[#4B0082] px-4 py-2.5 text-sm font-semibold leading-none text-[#EFEFEF] hover:bg-[#3B0066] disabled:opacity-60 transition-colors cursor-pointer min-h-[42px]"
                    >
                      Check
                    </button>
                  </div>
                  {lookupInputError && (
                    <p className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]">
                      {lookupInputError}
                    </p>
                  )}
                </form>

                {progressStatus === 'loading' && !progressData && (
                  <p className="text-sm font-normal text-[var(--text-muted)]">
                    Checking your progress...
                  </p>
                )}

                {progressStatus === 'error' && (
                  <p className="text-sm font-normal text-[#9C0075] dark:text-[#D94FB5]">
                    We couldn&apos;t load your progress. Try again in a moment.
                  </p>
                )}

                {progressStatus === 'not_found' && (
                  <p className="text-sm font-normal leading-relaxed text-[var(--text-muted)]">
                    We can&apos;t see your link yet. New links can take up to 10 minutes to show.
                  </p>
                )}

                {progressStatus === 'found' && progressData && (
                  <div className="space-y-3 pt-1">
                    <div className="space-y-1 text-sm font-normal text-[var(--text-primary)]">
                      <p>{progressData.booked} friends have booked a free call</p>
                      <p>{progressData.completed} have completed it</p>
                    </div>

                    <div className="space-y-1.5">
                      <div
                        aria-hidden="true"
                        className="h-3 w-full overflow-hidden rounded-full bg-[#FFFFFF] dark:bg-[#1D0033]"
                      >
                        <div
                          className="h-full rounded-full bg-[#4B0082] dark:bg-[#D94FB5] transition-all duration-300"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((progressData.completed / REFERRAL_TARGET) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                      <p className="text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                        {progressData.completed} of {REFERRAL_TARGET}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </ReferralModalContext.Provider>
  );
}
