import type { ContactInfo } from "@/types/contact";

/**
 * Single source of truth for direct contact details.
 * Set `email` to enable the clickable `mailto:` contact box on `/contact`.
 */
export const CONTACT_INFO: ContactInfo = {
  email: "atikbsl06@gmail.com",
  phone: "01720882856",
  location: "Dhaka, Bangladesh",
  timezoneLabel: "Dhaka, Bangladesh (UTC+6)",
  countryCode: "BD",
  linkedinUrl: "https://www.linkedin.com/in/md-atikur-rahman-389972411/",
};

export const OPPORTUNITY_INTERESTS: readonly string[] = [
  "Linux System Administration",
  "IT Infrastructure",
  "Server Management",
  "Virtualization",
  "Technical Support",
] as const;
