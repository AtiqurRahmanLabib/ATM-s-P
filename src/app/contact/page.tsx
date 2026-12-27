import type { Metadata } from "next";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { CONTACT_INFO, OPPORTUNITY_INTERESTS } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Atikur Rahman regarding IT support, Linux system administration, server setup, and infrastructure opportunities in Dhaka or remote.",
};

export default function ContactPage() {
  const emailBoxClasses =
    "group flex flex-col justify-between gap-gutter-lg rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:p-section-sm transition-colors duration-[var(--duration-state-change)] ease-out";

  return (
    <>
      {/* Page Header & Breadcrumb */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />

          <SectionHeader
            as="h1"
            eyebrow="CONTACT"
            title="Get in Touch"
            description="Recruiters, IT teams, and professional contacts are welcome to reach out to Atikur Rahman regarding IT support, Linux system administration, server setup, and infrastructure opportunities."
            className="max-w-3xl"
          />
        </div>
      </section>

      {/* Main Contact Section: Direct Channels + Email Contact Box */}
      <section
        aria-label="Direct contact options"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            {/* Left Column: Other Approved Contact Details */}
            <div className="space-y-gutter-lg lg:col-span-5">
              <div className="space-y-gutter-xs">
                <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                  DIRECT CHANNELS
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Contact Information
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Approved contact channels and profile links. Pending items
                  will become active once supplied.
                </p>
              </div>

              <div className="space-y-gutter-sm">
                {/* Location */}
                <div className="flex items-start gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface text-primary">
                    <MapPin className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                      Location
                    </span>
                    <p className="font-title text-title-md text-on-surface">
                      {CONTACT_INFO.location}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                {CONTACT_INFO.phone ? (
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                    className="flex items-start gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-md transition-colors duration-[var(--duration-state-change)] hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface text-primary">
                      <Phone className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                        Phone
                      </span>
                      <p className="font-title text-title-md text-on-surface">
                        {CONTACT_INFO.phone}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-md">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface text-primary">
                      <Phone className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                        Phone
                      </span>
                      <p className="font-title text-title-md text-on-surface-variant">
                        [Phone number pending]
                      </p>
                    </div>
                  </div>
                )}

                {/* LinkedIn */}
                {CONTACT_INFO.linkedinUrl ? (
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-md transition-colors duration-[var(--duration-state-change)] hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex min-w-0 items-start gap-gutter-md">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface text-secondary">
                        <Briefcase className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                          LinkedIn
                        </span>
                        <p className="truncate font-title text-title-md text-on-surface group-hover:text-primary">
                          Connect on LinkedIn
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-on-surface-variant group-hover:text-primary stroke-[1.75]"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div className="flex items-start gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-md">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface text-secondary">
                      <Briefcase className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                        LinkedIn
                      </span>
                      <p className="break-words font-title text-title-md text-on-surface-variant">
                        [LinkedIn profile URL pending]
                      </p>
                    </div>
                  </div>
                )}

                {/* GitHub */}
                {CONTACT_INFO.githubUrl ? (
                  <a
                    href={CONTACT_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-md transition-colors duration-[var(--duration-state-change)] hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex min-w-0 items-start gap-gutter-md">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface text-primary">
                        <Code2 className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                          GitHub
                        </span>
                        <p className="truncate font-title text-title-md text-on-surface group-hover:text-primary">
                          View GitHub Profile
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-on-surface-variant group-hover:text-primary stroke-[1.75]"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div className="flex items-start gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-md">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface text-primary">
                      <Code2 className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                        GitHub
                      </span>
                      <p className="break-words font-title text-title-md text-on-surface-variant">
                        [GitHub profile URL pending]
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Prominent Email Contact Box (No Inquiry Form) */}
            <div className="lg:col-span-7">
              {CONTACT_INFO.email ? (
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  aria-label={`Send an email to Atikur Rahman at ${CONTACT_INFO.email}`}
                  className={`${emailBoxClasses} hover:border-primary hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface`}
                >
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary-container text-primary">
                      <Mail className="h-7 w-7 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-6 w-6 shrink-0 text-on-surface-variant transition-transform duration-[var(--duration-state-change)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transform-none stroke-[1.75]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-gutter-sm">
                    <span className="block font-label text-label-sm uppercase tracking-wider text-primary">
                      DIRECT EMAIL
                    </span>
                    <h2 className="break-all font-headline text-headline-md text-on-surface transition-colors duration-[var(--duration-state-change)] group-hover:text-primary sm:text-headline-lg">
                      {CONTACT_INFO.email}
                    </h2>
                    <p className="max-w-prose text-body-lg text-on-surface-variant">
                      Click anywhere in this box to open your default email
                      application with Atikur Rahman&apos;s address prefilled.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-md font-label text-label-sm text-primary">
                    <span>Open mail client</span>
                    <span>mailto:</span>
                  </div>
                </a>
              ) : (
                <div
                  className={emailBoxClasses}
                  role="region"
                  aria-label="Direct email contact box"
                >
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-outline bg-surface text-primary">
                      <Mail className="h-7 w-7 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <Badge variant="neutral" className="rounded-full px-3 py-1">
                      Email pending
                    </Badge>
                  </div>

                  <div className="space-y-gutter-sm">
                    <span className="block font-label text-label-sm uppercase tracking-wider text-primary">
                      DIRECT EMAIL
                    </span>
                    <h2 className="break-words font-headline text-headline-md text-on-surface sm:text-headline-lg">
                      [Email address pending]
                    </h2>
                    <p className="max-w-prose text-body-lg text-on-surface-variant">
                      Atikur Rahman&apos;s verified email address has not been
                      supplied yet. Once added to{" "}
                      <code className="font-label text-label-md text-on-surface">
                        src/data/contact.ts
                      </code>
                      , this entire box becomes a clickable{" "}
                      <code className="font-label text-label-md text-on-surface">
                        mailto:
                      </code>{" "}
                      link.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-md font-label text-label-sm text-on-surface-variant">
                    <span>No inquiry form required</span>
                    <span>Direct email only</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Opportunity Focus & Base Location */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-2">
            <Card className="space-y-gutter-md rounded-lg p-gutter-lg sm:p-gutter-xl">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                OPPORTUNITY FOCUS
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Areas of Professional Interest
              </h2>
              <p className="text-body-md text-on-surface-variant">
                Open to entry-level roles, internships, and technical
                collaborations involving:
              </p>
              <ul className="flex flex-wrap gap-gutter-sm pt-1">
                {OPPORTUNITY_INTERESTS.map((area) => (
                  <li key={area}>
                    <Badge variant="neutral" className="px-3 py-1.5 text-on-surface">
                      {area}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="flex flex-col justify-between gap-gutter-md rounded-lg p-gutter-lg sm:p-gutter-xl">
              <div className="space-y-gutter-sm">
                <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                  BASE LOCATION
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {CONTACT_INFO.location}
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Based in Dhaka, Bangladesh for on-site IT support,
                  infrastructure, and junior system engineering opportunities.
                </p>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm rounded border border-outline bg-surface px-gutter-md py-3 font-label text-label-sm">
                <span className="inline-flex items-center gap-gutter-xs text-on-surface">
                  <Globe
                    className="h-4 w-4 shrink-0 text-primary stroke-[1.75]"
                    aria-hidden="true"
                  />
                  {CONTACT_INFO.timezoneLabel}
                </span>
                <span className="text-primary">{CONTACT_INFO.countryCode}</span>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
