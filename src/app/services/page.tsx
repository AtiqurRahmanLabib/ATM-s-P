import type { Metadata } from "next";
import Link from "next/link";
import {
  Boxes,
  Cpu,
  FolderSync,
  Globe,
  Headphones,
  Laptop,
  Mail,
  Network,
  Server,
  Share2,
  Terminal,
  Video,
  Wrench,
} from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  FULL_SERVICES,
  PREFERRED_TECHNICAL_AREAS,
  WORK_PROCESS_STEPS,
} from "@/data/services";
import type { ServiceAccentTone, ServiceIconName } from "@/types/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "IT support, OS deployment, Linux server administration, web hosting, Samba/NFS file sharing, networking, virtualization, CCTV/NVR, and hardware troubleshooting services.",
};

const ACCENT_TEXT: Record<ServiceAccentTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

function ServicePageIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className: string;
}) {
  switch (name) {
    case "headphones":
      return <Headphones className={className} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "folder-sync":
      return <FolderSync className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={className} aria-hidden="true" />;
    case "video":
      return <Video className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "share":
      return <Share2 className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
  }
}

export default function ServicesPage() {
  return (
    <>
      {/* Page Header & Breadcrumb */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />

          <SectionHeader
            as="h1"
            eyebrow="WHAT I CAN HELP WITH"
            title="IT Support & Infrastructure Services."
            description="Practical technical services grounded in hands-on Linux administration, Windows and hardware troubleshooting, server configuration, local networking, and virtualization labs."
            className="max-w-3xl"
          />
        </div>
      </section>

      {/* Technical Services (10 Cards) */}
      <section
        aria-labelledby="technical-services-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="technical-services-heading"
            eyebrow="PRACTICAL CAPABILITIES"
            title="Technical Services"
          />

          <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-2">
            {FULL_SERVICES.map((service) => (
              <Card
                key={service.id}
                as="article"
                variant="interactive"
                className="flex h-full flex-col justify-between gap-gutter-md rounded-lg"
              >
                <div className="space-y-gutter-sm">
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded border border-outline bg-surface ${ACCENT_TEXT[service.accent]}`}
                    >
                      <ServicePageIcon
                        name={service.icon}
                        className="h-[22px] w-[22px] stroke-[1.75]"
                      />
                    </div>
                    <span
                      className={`font-label text-label-sm uppercase ${ACCENT_TEXT[service.accent]}`}
                    >
                      {service.category}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-md text-on-surface">
                    {service.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {service.description}
                  </p>
                </div>

                <ul
                  aria-label={`${service.title} skills`}
                  className="flex flex-wrap gap-gutter-xs border-t border-outline pt-gutter-sm"
                >
                  {service.tags.map((tag) => (
                    <li key={tag}>
                      <Badge variant="neutral">{tag}</Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Preferred Technical Areas */}
      <section
        aria-labelledby="preferred-areas-heading"
        className="border-b border-outline bg-surface-container"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="preferred-areas-heading"
            eyebrow="CORE FOCUS"
            title="Preferred Technical Areas"
          />

          <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {PREFERRED_TECHNICAL_AREAS.map((area) => (
              <div
                key={area.id}
                className={`h-full space-y-gutter-xs rounded-lg border bg-surface p-gutter-lg ${
                  area.highlighted ? "border-primary/40" : "border-outline"
                }`}
              >
                <ServicePageIcon
                  name={area.icon}
                  className={`block h-6 w-6 stroke-[1.75] ${ACCENT_TEXT[area.accent]}`}
                />
                <h3 className="font-title text-title-lg text-on-surface">
                  {area.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section
        aria-labelledby="how-i-work-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
            <SectionHeader
              id="how-i-work-heading"
              eyebrow="PROPOSED SERVICE WORKFLOW"
              title="How I Work"
            />
            <span className="font-label text-label-sm text-on-surface-variant">
              Proposed approach for technical tasks
            </span>
          </div>

          <ol className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="h-full space-y-gutter-sm rounded-lg border border-outline bg-surface-container p-gutter-lg"
              >
                <span className="inline-block rounded-sm border border-outline bg-surface px-2 py-0.5 font-label text-label-sm text-primary">
                  STEP {index + 1}
                </span>
                <h3 className="font-title text-title-md text-on-surface">
                  {step.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        aria-labelledby="services-cta-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:flex-row lg:items-center lg:p-section-sm">
            <div className="max-w-2xl space-y-gutter-sm">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                GET IN TOUCH
              </span>
              <h2
                id="services-cta-heading"
                className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
              >
                Need Technical IT Support?
              </h2>
            </div>

            <div className="shrink-0">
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
    </>
  );
}
