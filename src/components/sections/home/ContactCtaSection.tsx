import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";

export default function ContactCtaSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-heading"
      className="border-b border-outline bg-surface"
    >
      <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:flex-row lg:items-center lg:p-section-sm">
          <div className="max-w-2xl space-y-gutter-sm">
            <span className="block font-label text-label-md uppercase tracking-wider text-primary">
              07 // CONTACT
            </span>
            <h2
              id="contact-cta-heading"
              className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
            >
              Let&apos;s Connect
            </h2>
            <p className="text-pretty text-body-lg text-on-surface-variant">
              Open to discussing IT Support, Junior System Administrator, and
              Infrastructure Operations opportunities in Dhaka or remote teams.
            </p>
            <p className="inline-flex items-center gap-gutter-xs pt-1 font-label text-label-sm text-on-surface-variant">
              <MapPin
                className="h-4 w-4 shrink-0 text-primary stroke-[1.75]"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.timezoneLabel}</span>
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-gutter-md">
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-3 font-body text-label-lg font-medium text-on-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
            >
              <Mail className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
              <span>Contact Me</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
