/**
 * RESONANS SETUP CHECKLIST & PLACEHOLDER REGISTRY
 *
 * How configuration values work across the site:
 * 1. REQUIRED values remain visible in [SQUARE_BRACKETS] when unset so nothing
 *    essential goes unnoticed before launch (checkout URLs, WhatsApp, email, legal
 *    texts, and Google Form ref entry ID).
 * 2. OPTIONAL values are hidden cleanly when unset—no square brackets, no empty
 *    labels, and no dead buttons appear in the UI.
 * 3. In development (`npm run dev`), a floating Setup Checklist panel in the bottom
 *    corner lists every unset Required and Optional key and where it is used. It is
 *    never rendered in production builds.
 * 4. Run `npm run check-config` to print all unset keys in your terminal.
 *    Run `STRICT_CONFIG=true npm run check-config` to fail with exit code 1 if any
 *    Required value is still unset.
 */

import * as links from './links';
import * as site from './site';

export interface SetupEntry {
  key: string;
  label: string;
  required: boolean;
  critical?: boolean;
  note?: string;
  usedIn: string;
  value: string;
}

/** Returns true if a config value has been filled with a real value (not a [PLACEHOLDER]). */
export function isConfigured(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !(trimmed.startsWith('[') && trimmed.endsWith(']'));
}

export const SETUP_REGISTRY: SetupEntry[] = [
  // REQUIRED
  {
    key: 'HELP_DESK_REF_ENTRY_ID',
    label: 'Google Form ref entry ID',
    required: true,
    critical: true,
    note: 'The referral offer depends on this. Without it, referred calls cannot be counted.',
    usedIn: 'Help Desk outbound ?ref= tracking',
    value: links.HELP_DESK_REF_ENTRY_ID,
  },
  {
    key: 'SITE_URL',
    label: 'Site base URL',
    required: true,
    usedIn: 'Generated referral links',
    value: links.SITE_URL,
  },
  {
    key: 'HELP_DESK_PATH',
    label: 'Help Desk page path',
    required: true,
    usedIn: 'Generated referral links',
    value: links.HELP_DESK_PATH,
  },
  {
    key: 'PRIVACY_PAGE',
    label: 'Privacy page link',
    required: true,
    usedIn: 'Referral link modal consent text & Footer',
    value: links.PRIVACY_PAGE,
  },
  {
    key: 'TERMS_PAGE',
    label: 'Terms page link',
    required: true,
    usedIn: 'Footer & Privacy / Terms cross-links',
    value: links.TERMS_PAGE,
  },
  {
    key: 'ASSOCIATE_WEEKLY_CHECKOUT_URL',
    label: 'Weekly checkout URL',
    required: true,
    usedIn: `Home & ${site.PROGRAM_NAME} pricing buttons`,
    value: links.ASSOCIATE_WEEKLY_CHECKOUT_URL,
  },
  {
    key: 'ASSOCIATE_ONETIME_CHECKOUT_URL',
    label: 'One-time checkout URL',
    required: true,
    usedIn: `Home & ${site.PROGRAM_NAME} pricing buttons`,
    value: links.ASSOCIATE_ONETIME_CHECKOUT_URL,
  },
  {
    key: 'WHATSAPP_URL',
    label: 'WhatsApp contact link',
    required: true,
    usedIn: 'Refer page, Contact page & Footer',
    value: links.WHATSAPP_URL,
  },
  {
    key: 'EMAIL',
    label: 'Contact email address',
    required: true,
    usedIn: 'Refer page, Contact page & Footer',
    value: links.EMAIL,
  },
  {
    key: 'PRIVACY_POLICY_TEXT',
    label: 'Privacy policy content',
    required: true,
    usedIn: 'Privacy page (/privacy)',
    value: site.PRIVACY_POLICY_TEXT,
  },
  {
    key: 'TERMS_TEXT',
    label: 'Terms of use content',
    required: true,
    usedIn: 'Terms page (/terms)',
    value: site.TERMS_TEXT,
  },

  // OPTIONAL
  {
    key: 'REFERRER_SHEET_WEB_APP_URL',
    label: 'Referrer spreadsheet Web App URL',
    required: false,
    usedIn: 'Get my special link modal direct Google Sheet submission',
    value: links.REFERRER_SHEET_WEB_APP_URL,
  },
  {
    key: 'REFERRAL_RULES_NOTE',
    label: 'Referral counting rule note',
    required: false,
    usedIn: 'Refer page (/refer) & FAQ',
    value: site.REFERRAL_RULES_NOTE,
  },
  {
    key: 'REFERRAL_TERMS',
    label: 'Referral offer terms',
    required: false,
    usedIn: 'Refer page (/refer)',
    value: site.REFERRAL_TERMS,
  },
  {
    key: 'BOOKING_STATUS',
    label: 'Booking status',
    required: false,
    usedIn: `${site.PROGRAM_NAME} pricing & FAQ`,
    value: site.BOOKING_STATUS,
  },
  {
    key: 'PAYMENT_OPTIONS',
    label: 'Payment options details',
    required: false,
    usedIn: `${site.PROGRAM_NAME} pricing & FAQ`,
    value: site.PAYMENT_OPTIONS,
  },
  {
    key: 'SLOTS_PER_WEEK',
    label: 'Weekly free check slots',
    required: false,
    usedIn: 'Help Desk page availability line',
    value: site.SLOTS_PER_WEEK,
  },
  {
    key: 'MINIMUM_WEEKS',
    label: 'Minimum weeks before submission',
    required: false,
    usedIn: 'Program timing section (parked)',
    value: site.MINIMUM_WEEKS,
  },
  {
    key: 'ANALYSIS_SUPPORT_LIMITS',
    label: 'Analysis guidance scope note',
    required: false,
    usedIn: 'Optional analysis scope note',
    value: site.ANALYSIS_SUPPORT_LIMITS,
  },
  {
    key: 'RBS_STATUS',
    label: 'RBS program status',
    required: false,
    usedIn: 'About page RBS band',
    value: site.RBS_STATUS,
  },
  {
    key: 'RBS_RESULT',
    label: 'RBS program result',
    required: false,
    usedIn: 'About page RBS band',
    value: site.RBS_RESULT,
  },
  {
    key: 'RBS_LESSON',
    label: 'RBS program lesson',
    required: false,
    usedIn: 'About page RBS band',
    value: site.RBS_LESSON,
  },
  {
    key: 'COMPENSATION_WORDING',
    label: 'Associate compensation wording',
    required: false,
    usedIn: 'Join us page (/join)',
    value: site.COMPENSATION_WORDING,
  },
  {
    key: 'ASSOCIATE_APPLICATION_URL',
    label: 'Research Associate application URL',
    required: false,
    usedIn: 'Join us page (/join)',
    value: links.ASSOCIATE_APPLICATION_URL,
  },
  {
    key: 'AMBASSADOR_FORM_URL',
    label: 'Student ambassador form URL',
    required: false,
    usedIn: 'Join us page (/join)',
    value: links.AMBASSADOR_FORM_URL,
  },
  {
    key: 'PARTNER_FORM_URL',
    label: 'Partner / sponsor form URL',
    required: false,
    usedIn: 'Contact page (/contact)',
    value: links.PARTNER_FORM_URL,
  },
  {
    key: 'ASSOCIATE_ROLE_SUMMARY',
    label: 'Research Associate role summary',
    required: false,
    usedIn: 'Join us page (/join)',
    value: site.ASSOCIATE_ROLE_SUMMARY,
  },
  {
    key: 'AMBASSADOR_SUMMARY',
    label: 'Student ambassador summary',
    required: false,
    usedIn: 'Join us page (/join)',
    value: site.AMBASSADOR_SUMMARY,
  },
  {
    key: 'INSTAGRAM_URL',
    label: 'Instagram profile URL',
    required: false,
    usedIn: 'Contact page & Footer',
    value: links.INSTAGRAM_URL,
  },
  {
    key: 'LINKEDIN_URL',
    label: 'LinkedIn profile URL',
    required: false,
    usedIn: 'Contact page & Footer',
    value: links.LINKEDIN_URL,
  },
];

export function getUnsetSetupEntries() {
  const unset = SETUP_REGISTRY.filter((entry) => !isConfigured(entry.value));
  return {
    required: unset.filter((entry) => entry.required),
    optional: unset.filter((entry) => !entry.required),
  };
}
