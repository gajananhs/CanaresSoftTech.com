/**
 * Global site configuration.
 *
 * Values that are not verified (domain, contact details, submission endpoint) are read from
 * environment variables so they can be supplied at build time without code changes.
 * See `.env.example` and README.md → "Configuration".
 */

const env = (import.meta.env ?? {}) as Record<string, string | undefined>;

function clean(value: string | undefined): string {
  return (value ?? '').trim();
}

export const site = {
  name: 'CANARES ERP',
  shortName: 'CANARES',
  tagline: 'One intelligent operating system for your entire factory.',
  description:
    'CANARES ERP is an integrated manufacturing ERP and factory management platform: 18 modules and 109 features connecting engineering, planning, procurement, production, quality, dispatch, finance and people.',
  locale: 'en_IN',
  /** Facts supplied by the product team. Do not change without confirmation. */
  facts: {
    modules: 18,
    features: 109,
    roles: 21,
  },
  /** Optional verified contact details. Empty strings mean "not published". */
  contact: {
    email: clean(env.VITE_CONTACT_EMAIL),
    phone: clean(env.VITE_CONTACT_PHONE),
  },
  /** Endpoint receiving enquiry form submissions (JSON POST). Empty = not connected. */
  enquiryEndpoint: clean(env.VITE_ENQUIRY_ENDPOINT),
} as const;

export type Site = typeof site;
