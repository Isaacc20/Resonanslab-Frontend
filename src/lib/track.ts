import {
  HELP_DESK_FORM_URL,
  HELP_DESK_PATH,
  HELP_DESK_REF_ENTRY_ID,
  PRIVACY_PAGE,
  REFERRER_FORM_ENTRY_IDS,
  REFERRER_FORM_URL,
  REFERRER_SHEET_GID,
  REFERRER_SHEET_WEB_APP_URL,
  REFERRER_SPREADSHEET_ID,
  SITE_URL,
} from '../config/links';

export const REF_STORAGE_KEY = 'resonans_ref';
export const MY_LINK_STORAGE_KEY = 'resonans_my_link';

const CODE_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

export interface SavedReferralLink {
  code: string;
  link: string;
}

export type TrackEventName =
  | 'help_desk_click'
  | 'pay_weekly_click'
  | 'pay_once_click'
  | 'apply_associate_click'
  | 'apply_ambassador_click'
  | 'refer_link_request_click';

export interface TrackPayload {
  ref: string;
  page: string;
}

/** Checks whether a config string is still an unfilled [PLACEHOLDER]. */
export function isPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.startsWith('[') && trimmed.endsWith(']');
}

/**
 * Checks the current URL for ?ref=. When present, saves it in localStorage
 * under "resonans_ref" without redirecting.
 */
export function initRefTracking(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const urlRef = params.get('ref')?.trim();
    if (urlRef) {
      window.localStorage.setItem(REF_STORAGE_KEY, urlRef);
      return urlRef;
    }
    return getSavedRef();
  } catch {
    return null;
  }
}

/** Catch ?ref= immediately on initial script load as well. */
if (typeof window !== 'undefined') {
  initRefTracking();
}

/** Returns the raw saved referral code from localStorage, or null if none saved. */
export function getSavedRef(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(REF_STORAGE_KEY)?.trim();
    return value ? value : null;
  } catch {
    return null;
  }
}

/** Returns saved ref or "direct" for analytics events. */
export function getStoredRef(): string {
  return getSavedRef() || 'direct';
}

/**
 * Builds the Help Desk Google Form URL.
 * If "resonans_ref" is saved in localStorage, appends ?usp=pp_url&entry.2145179045=[encoded ref].
 * Otherwise returns the plain form URL.
 */
export function buildHelpDeskUrl(): string {
  const savedRef = getSavedRef();
  if (!savedRef || isPlaceholder(HELP_DESK_REF_ENTRY_ID)) {
    return HELP_DESK_FORM_URL;
  }
  const cleanEntryId = HELP_DESK_REF_ENTRY_ID.replace(/^entry\./, '').trim();
  const separator = HELP_DESK_FORM_URL.includes('?') ? '&' : '?';
  return `${HELP_DESK_FORM_URL}${separator}usp=pp_url&entry.${encodeURIComponent(cleanEntryId)}=${encodeURIComponent(savedRef)}`;
}

/** Builds a clean referral code: lowercase alphanumeric first name + hyphen + 4 chars. */
export function generateReferralCode(firstName: string): string {
  const cleanFirst = firstName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  let suffix = '';
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const bytes = new Uint32Array(4);
    window.crypto.getRandomValues(bytes);
    for (let i = 0; i < 4; i++) {
      suffix += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    }
  } else {
    for (let i = 0; i < 4; i++) {
      suffix += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
    }
  }

  return `${cleanFirst}-${suffix}`;
}

/** Builds [SITE_URL]/[HELP_DESK_PATH]?ref=[code] without modifying bracketed placeholders. */
export function buildPersonalReferralLink(code: string): string {
  const base = SITE_URL.trim().replace(/\/+$/, '');
  const path = HELP_DESK_PATH.trim().replace(/^\/+/, '');
  return `${base}/${path}?ref=${encodeURIComponent(code)}`;
}

/** Returns true when all referral config values are filled in (none start with "["). */
export function isReferralConfigReady(): boolean {
  const values: string[] = [
    SITE_URL,
    HELP_DESK_PATH,
    PRIVACY_PAGE,
    HELP_DESK_FORM_URL,
    HELP_DESK_REF_ENTRY_ID,
    REFERRER_FORM_URL,
    REFERRER_FORM_ENTRY_IDS.firstName,
    REFERRER_FORM_ENTRY_IDS.lastName,
    REFERRER_FORM_ENTRY_IDS.phone,
    REFERRER_FORM_ENTRY_IDS.code,
    REFERRER_FORM_ENTRY_IDS.consent,
  ];
  return values.every((value) => !value.trim().startsWith('['));
}

export function getSavedPersonalLink(): SavedReferralLink | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(MY_LINK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedReferralLink>;
    if (
      typeof parsed?.code === 'string' &&
      typeof parsed?.link === 'string' &&
      parsed.link &&
      !parsed.link.includes('[') &&
      !parsed.link.includes(']')
    ) {
      return isReferralConfigReady() ? { code: parsed.code, link: parsed.link } : null;
    }
    window.localStorage.removeItem(MY_LINK_STORAGE_KEY);
    return null;
  } catch {
    return null;
  }
}

export function savePersonalLink(data: SavedReferralLink): boolean {
  if (typeof window === 'undefined') return false;
  if (!isReferralConfigReady()) return false;
  if (!data.link || data.link.includes('[') || data.link.includes(']')) return false;
  try {
    window.localStorage.setItem(MY_LINK_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    // Ignore storage quota / privacy mode errors.
    return false;
  }
}

export function clearPersonalLink(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(MY_LINK_STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}

/**
 * Quietly submits referrer details (including referral code) to the existing Google Spreadsheet
 * via its deployed Apps Script Web App URL, or falls back to the Google Form if unset.
 */
export function submitReferrerDetails(details: {
  firstName: string;
  lastName: string;
  phone: string;
  code: string;
  link?: string;
}): void {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return;
  try {
    const webAppUrl = REFERRER_SHEET_WEB_APP_URL.trim();
    if (webAppUrl && !webAppUrl.startsWith('[')) {
      const sheetBody = new URLSearchParams({
        firstName: details.firstName.trim(),
        lastName: details.lastName.trim(),
        phone: details.phone.trim(),
        code: details.code,
        consent: 'Yes',
        referralLink: details.link ?? '',
        spreadsheetId: REFERRER_SPREADSHEET_ID,
        gid: REFERRER_SHEET_GID,
      });

      void fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: sheetBody,
      }).catch(() => {});
      return;
    }

    const body = new URLSearchParams({
      [`entry.${REFERRER_FORM_ENTRY_IDS.firstName}`]: details.firstName.trim(),
      [`entry.${REFERRER_FORM_ENTRY_IDS.lastName}`]: details.lastName.trim(),
      [`entry.${REFERRER_FORM_ENTRY_IDS.phone}`]: details.phone.trim(),
      [`entry.${REFERRER_FORM_ENTRY_IDS.code}`]: details.code,
      [`entry.${REFERRER_FORM_ENTRY_IDS.consent}`]: 'Yes',
    });

    void fetch(REFERRER_FORM_URL, {
      method: 'POST',
      mode: 'no-cors',
      body,
    }).catch(() => {});
  } catch {
    // Quietly ignore submission errors; the student still sees their link.
  }
}

/**
 * Appends ref=VALUE to any outbound URL. Returns null if the URL is still a placeholder.
 */
export function buildOutboundUrl(rawUrl: string): string | null {
  if (!rawUrl || isPlaceholder(rawUrl)) return null;
  if (rawUrl.startsWith('mailto:') || rawUrl.startsWith('tel:')) {
    return rawUrl;
  }
  const ref = getStoredRef();
  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.set('ref', ref);
    return parsed.toString();
  } catch {
    const separator = rawUrl.includes('?') ? '&' : '?';
    return `${rawUrl}${separator}ref=${encodeURIComponent(ref)}`;
  }
}

/**
 * Builds the WhatsApp URL for requesting a referral link.
 * If WHATSAPP_URL is a wa.me link, appends the prefilled text parameter.
 * Otherwise returns WHATSAPP_URL as it is. Returns null if WHATSAPP_URL is still a placeholder.
 */
export function buildWhatsAppReferUrl(rawUrl: string, target: number): string | null {
  if (!rawUrl || isPlaceholder(rawUrl)) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed.toLowerCase().includes('wa.me')) {
    return trimmed;
  }
  const prefill = `Hi, I'd like a referral link for the Refer ${target} offer.`;
  try {
    const parsed = new URL(trimmed);
    parsed.searchParams.set('text', prefill);
    return parsed.toString();
  } catch {
    const separator = trimmed.includes('?') ? '&' : '?';
    return `${trimmed}${separator}text=${encodeURIComponent(prefill)}`;
  }
}

/**
 * Fires outbound CTA analytics events.
 * Ready to connect to Plausible or GA4 when analytics scripts are added.
 */
export function track(event: TrackEventName, page: string): void {
  const ref = getStoredRef();
  const payload: TrackPayload = { ref, page };

  if (typeof window === 'undefined') return;

  // Plausible hook (connects automatically when Plausible script is loaded)
  const win = window as unknown as {
    plausible?: (name: string, options: { props: TrackPayload }) => void;
    gtag?: (cmd: string, name: string, params: TrackPayload) => void;
  };

  if (typeof win.plausible === 'function') {
    win.plausible(event, { props: payload });
  }

  // GA4 hook (connects automatically when gtag is loaded)
  if (typeof win.gtag === 'function') {
    win.gtag('event', event, payload);
  }
}
