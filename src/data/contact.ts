export interface ContactInfo {
  email: string | null;
  phone: string | null;
  location: string;
  timezoneLabel: string;
  countryCode: string;
  linkedinUrl: string | null;
  githubUrl: string | null;
}

/**
 * Single source of truth for direct contact details.
 * Set `email` to enable the clickable `mailto:` contact box on `/contact`.
 */
export const CONTACT_INFO: ContactInfo = {
  email: null,
  phone: null,
  location: "Dhaka, Bangladesh",
  timezoneLabel: "Dhaka, Bangladesh (UTC+6)",
  countryCode: "BD",
  linkedinUrl: null,
  githubUrl: null,
};

export const OPPORTUNITY_INTERESTS: readonly string[] = [
  "Linux System Administration",
  "IT Infrastructure",
  "Server Management",
  "Virtualization",
  "Technical Support",
] as const;
