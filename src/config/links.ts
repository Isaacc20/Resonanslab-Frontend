/**
 * Outbound links and form configuration for Resonans.
 * Edit values here without touching page layouts.
 * Keep unfilled items in [SQUARE_BRACKETS] until ready.
 */

export const HELP_DESK_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdCpGtaPCSn04BPitQg2VzMWnBR6dDbhGBdqZHqf5C1rhNBxA/viewform';

/** The Google Form field ID (numbers only, without "entry.") that receives the ?ref= traffic source */
export const HELP_DESK_REF_ENTRY_ID = '2145179045';

/** Base site URL and paths for generated referral links & privacy links */
export const SITE_URL = 'https://www.resonanslab.com';
export const HELP_DESK_PATH = 'help-desk';
export const PRIVACY_PAGE = '/privacy';
export const TERMS_PAGE = '/terms';

/** Existing Google Spreadsheet for saving special link requests (including referral code) */
export const REFERRER_SPREADSHEET_URL =
  'https://docs.google.com/spreadsheets/d/1F4WD3H3H4WENKjSdzSphAWlAQk5TLHiZOidoRyY2-As/edit?resourcekey=&gid=1952159080#gid=1952159080';
export const REFERRER_SPREADSHEET_ID = '1F4WD3H3H4WENKjSdzSphAWlAQk5TLHiZOidoRyY2-As';
export const REFERRER_SHEET_GID = '1952159080';
/** Apps Script Web App URL deployed on the spreadsheet above */
export const REFERRER_SHEET_WEB_APP_URL = '[REFERRER_SHEET_WEB_APP_URL]';

/** Published Google Sheets CSV with columns: Key, Booked, Completed */
export const REFERRAL_PROGRESS_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_zT0v4e0zKzduuIbv0jGTsX5RP9MA3qvDwjpp4ROW3eA_cBjvwQhKUMgzzUjE3B7x0XH3ifmktT5J/pub?gid=1808880274&single=true&output=csv';

/** Google Form endpoint & entry IDs for saving referrer details (fallback if Web App URL is unset) */
export const REFERRER_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScYkTBz-dvqsbW_8jJx-Tt3hTMWnd6Qp5s3wcvdJUu5QW_kcg/formResponse';

export const REFERRER_FORM_ENTRY_IDS = {
  firstName: '989542381',
  lastName: '607898869',
  phone: '1615140324',
  code: '82718272',
  consent: '1193694371',
} as const;

export const ASSOCIATE_WEEKLY_CHECKOUT_URL = 'https://selar.com/resonansweek';
export const ASSOCIATE_ONETIME_CHECKOUT_URL = 'https://selar.com/resonansresearch';

export const ASSOCIATE_APPLICATION_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSekoDV3w_K1XRra6PN6PQ8ixJcrphGFvn7OLjI_PJO7SSE5lg/viewform';
export const AMBASSADOR_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScL2UpEtwV0QUJ4-ZBerEUqv0EJ57yjBGtQZQ3fkz032gZHtw/viewform?usp=header';
export const PARTNER_FORM_URL = '[PARTNER_FORM_URL]';

export const WHATSAPP_URL = 'https://wa.me/+2349137551951';
export const EMAIL = 'resonanslab@gmail.com';
export const INSTAGRAM_URL = 'https://instagram.com/theresonans';
export const LINKEDIN_URL = 'https://linkedin.com/company/theresonans';
