import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Cpu,
  FileText,
  Headphones,
  Laptop,
  Mail,
  MapPin,
  Monitor,
  Network,
  Router,
  Wrench,
} from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  EXPERIENCES,
  NEXT_FOCUS_TAGS,
  PRACTICAL_WORK_AREAS,
} from "@/data/experience";
import type {
  ExperienceAccentTone,
  ExperienceIconName,
} from "@/types/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Practical IT support experience and internship at Shohoz.com in Dhaka, including daily operations, workstation setup, hardware diagnostics, and network troubleshooting.",
};

const ICON_CONTAINER_CLASSES: Record<ExperienceAccentTone, string> = {
  primary: "bg-primary-container text-primary",
  secondary: "bg-secondary-container text-secondary",
};

const ICON_TEXT_CLASSES: Record<ExperienceAccentTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

function ExperienceIcon({
  name,
  className,
}: {
  name: ExperienceIconName;
  className: string;
}) {
  switch (name) {
    case "headphones":
      return <Headphones className={className} aria-hidden="true" />;
    case "monitor":
      return <Monitor className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "mail":
      return <Mail className={className} aria-hidden="true" />;
    case "clipboard-list":
      return <ClipboardList className={className} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "router":
      return <Router className={className} aria-hidden="true" />;
    case "file-text":
      return <FileText className={className} aria-hidden="true" />;
  }
}

export default function ExperiencePage() {
  return (
    <>
      {/* Page Header & Breadcrumb */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Experience" }]}
          />

          <SectionHeader
            as="h1"
            eyebrow="PROFESSIONAL EXPERIENCE"
            title="Practical Experience."
            description="Professional and hands-on IT support experience supporting daily operations, workstations, and local network environments."
            className="max-w-3xl"
          />
        </div>
      </section>

      {/* 01 // CAREER_TIMELINE */}
      <section
        aria-labelledby="career-timeline-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="career-timeline-heading"
            eyebrow="01 // CAREER_TIMELINE"
            title="Industry Internship"
          />

          <div className="relative space-y-gutter-xl border-l-2 border-primary pl-gutter-lg sm:pl-gutter-xl">
            {EXPERIENCES.map((item) => (
              <div key={item.id} className="relative">
                <span
                  className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-primary bg-surface sm:-left-[41px]"
                  aria-hidden="true"
                />

                <article className="space-y-gutter-lg rounded-lg border border-outline bg-surface-container p-gutter-lg lg:p-gutter-xl">
                  {/* Header Metadata */}
                  <div className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg lg:flex-row lg:items-center">
                    <div className="space-y-gutter-xs">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <Badge
                          variant="primary"
                          className="rounded-full px-3 py-1 uppercase"
                        >
                          {item.type}
                        </Badge>
                        <span className="font-label text-label-md text-primary">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="pt-1 font-headline text-headline-md text-on-surface">
                        {item.role}
                      </h3>
                      <p className="font-title text-title-lg text-primary">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-col gap-gutter-sm sm:flex-row lg:flex-col lg:items-end">
                      <div className="inline-flex items-center gap-gutter-xs text-on-surface">
                        <MapPin
                          className="h-[18px] w-[18px] shrink-0 text-primary stroke-[1.75]"
                          aria-hidden="true"
                        />
                        <span className="font-body text-body-md">
                          {item.location}
                        </span>
                      </div>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {item.mode}
                      </span>
                    </div>
                  </div>

                  {/* Key Responsibilities */}
                  <div className="space-y-gutter-md">
                    <h4 className="font-label text-label-md uppercase tracking-wider text-primary">
                      Key Responsibilities
                    </h4>

                    <ul className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
                      {item.responsibilities.map((resp) => (
                        <li
                          key={resp.id}
                          className="flex items-start gap-gutter-md rounded-md border border-outline bg-surface p-gutter-md"
                        >
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded border border-outline ${ICON_CONTAINER_CLASSES[resp.accent]}`}
                          >
                            <ExperienceIcon
                              name={resp.icon}
                              className="h-[18px] w-[18px] stroke-[1.75]"
                            />
                          </div>
                          <span className="text-body-md text-on-surface">
                            {resp.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 // TECHNICAL_EXPOSURE */}
      <section
        aria-labelledby="practical-work-heading"
        className="border-b border-outline bg-surface-container"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="practical-work-heading"
            eyebrow="02 // TECHNICAL_EXPOSURE"
            title="Areas of Practical Work"
          />

          <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICAL_WORK_AREAS.map((area) => (
              <article
                key={area.id}
                className="flex h-full flex-col gap-gutter-sm rounded-md border border-outline bg-surface p-gutter-lg"
              >
                <ExperienceIcon
                  name={area.icon}
                  className={`h-6 w-6 shrink-0 stroke-[1.75] ${ICON_TEXT_CLASSES[area.accent]}`}
                />
                <h3 className="font-title text-title-md text-on-surface">
                  {area.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 // PRACTICAL_DEVELOPMENT & 04 // CAREER_INTEREST */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-12">
            <Card className="space-y-gutter-md rounded-lg p-gutter-lg sm:p-gutter-xl lg:col-span-6">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                03 // PRACTICAL_DEVELOPMENT
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                From Academic Foundation to Live IT Support
              </h2>
              <p className="text-pretty text-body-lg text-on-surface-variant">
                Transitioning from Computer Science and Technology coursework at
                Infra Polytechnic Institute into the IT Support internship at
                Shohoz.com provided direct exposure to real workplace support
                workflows, hardware readiness, and structured troubleshooting
                under live operational needs.
              </p>
            </Card>

            <Card className="space-y-gutter-md rounded-lg p-gutter-lg sm:p-gutter-xl lg:col-span-6">
              <span className="block font-label text-label-md uppercase tracking-wider text-secondary">
                04 // CAREER_INTEREST
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Next Focus Areas
              </h2>
              <p className="text-pretty text-body-lg text-on-surface-variant">
                Building on this support foundation, I am focused on growing
                into roles centered on:
              </p>
              <ul className="flex flex-wrap gap-gutter-sm pt-1">
                {NEXT_FOCUS_TAGS.map((tag) => (
                  <li key={tag.label}>
                    <Badge
                      variant="neutral"
                      className={`px-3 py-1.5 ${ICON_TEXT_CLASSES[tag.accent]}`}
                    >
                      {tag.label}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        aria-labelledby="experience-cta-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:flex-row lg:items-center lg:p-section-sm">
            <div className="max-w-2xl space-y-gutter-sm">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                NEXT STEP
              </span>
              <h2
                id="experience-cta-heading"
                className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
              >
                See the Infrastructure Labs Behind the Experience
              </h2>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-gutter-md">
              <Link
                href="/projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-3 font-body text-label-lg font-medium text-on-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  className="h-[18px] w-[18px] stroke-[1.75]"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded border border-outline bg-surface px-gutter-lg py-3 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
              >
                <span>Contact Me</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
