import Link from "next/link";
import { Briefcase, Code2, Mail } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { CONTACT_HREF, FOOTER_LINKS } from "@/data/navigation";
import { isSafeHttpUrl } from "@/lib/url";

const TECHNICAL_FOCUS = [
  "Linux Administration",
  "Networking",
  "Servers",
  "Virtualization",
  "IT Support",
] as const;

interface SocialItem {
  id: "github" | "linkedin" | "contact";
  label: string;
  href: string | null;
  external?: boolean;
}

function SocialIcon({ id }: { id: SocialItem["id"] }) {
  const iconClass = "h-[18px] w-[18px] stroke-[1.75]";
  switch (id) {
    case "github":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "linkedin":
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case "contact":
      return <Mail className={iconClass} aria-hidden="true" />;
  }
}

export default function Footer() {
  const socialItems: readonly SocialItem[] = [
    {
      id: "github",
      label: "GitHub",
      href: isSafeHttpUrl(CONTACT_INFO.githubUrl)
        ? CONTACT_INFO.githubUrl
        : null,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: isSafeHttpUrl(CONTACT_INFO.linkedinUrl)
        ? CONTACT_INFO.linkedinUrl
        : null,
      external: true,
    },
    {
      id: "contact",
      label: "Contact page",
      href: CONTACT_HREF,
      external: false,
    },
  ];

  return (
    <footer className="border-t border-outline bg-surface">
      <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 gap-gutter-xl border-b border-outline pb-gutter-xl md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Personal Branding */}
          <div className="space-y-gutter-sm lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-outline bg-primary-container font-label text-label-sm text-primary"
                aria-hidden="true"
              >
                AR
              </span>
              <span className="font-title text-title-lg tracking-tight text-on-surface">
                ATIKUR RAHMAN
              </span>
            </Link>
            <p className="font-label text-label-md text-primary">
              IT Support &amp; Junior System Engineer
            </p>
            <p className="max-w-sm text-body-md text-on-surface-variant">
              Building practical skills in Linux system administration, IT
              infrastructure, server configuration, virtualization, and
              technical support.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="space-y-gutter-sm lg:col-span-2"
          >
            <h2 className="font-label text-label-sm uppercase text-primary">
              Quick Links
            </h2>
            <ul className="space-y-gutter-xs text-body-md">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center rounded-sm text-on-surface-variant transition-colors duration-[var(--duration-state-change)] ease-out hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Technical Focus */}
          <div className="space-y-gutter-sm lg:col-span-3">
            <h2 className="font-label text-label-sm uppercase text-primary">
              Technical Focus
            </h2>
            <ul className="space-y-gutter-xs text-body-md">
              {TECHNICAL_FOCUS.map((area) => (
                <li key={area} className="text-on-surface-variant">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="space-y-gutter-sm lg:col-span-3">
            <h2 className="font-label text-label-sm uppercase text-primary">
              Connect
            </h2>
            {CONTACT_INFO.email ? (
              <p className="text-body-md text-on-surface">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            ) : (
              <p className="text-body-md text-on-surface-variant">
                Direct email pending
              </p>
            )}
            <p className="text-body-md text-on-surface-variant">
              Location: {CONTACT_INFO.location}
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              {socialItems.map((item) => {
                if (!item.href) {
                  return (
                    <span
                      key={item.id}
                      role="img"
                      aria-label={`${item.label} profile pending`}
                      title={`${item.label} URL pending`}
                      className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded border border-outline bg-surface-container text-on-surface-variant opacity-60 sm:h-9 sm:w-9"
                    >
                      <SocialIcon id={item.id} />
                    </span>
                  );
                }

                const linkClass =
                  "flex h-10 w-10 items-center justify-center rounded border border-outline bg-surface-container text-on-surface-variant transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:h-9 sm:w-9";

                if (item.external) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className={linkClass}
                    >
                      <SocialIcon id={item.id} />
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-label={item.label}
                    className={linkClass}
                  >
                    <SocialIcon id={item.id} />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-gutter-sm pt-gutter-lg sm:flex-row sm:items-center">
          <p className="font-label text-label-sm text-on-surface-variant">
            © 2026 Atikur Rahman. All rights reserved.
          </p>
          <p className="font-label text-label-sm text-on-surface-variant">
            Portfolio · {CONTACT_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
