import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Clock,
  GraduationCap,
  Headphones,
  Info,
  Network,
  Server,
  Share2,
  Terminal,
} from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  COMPLETED_TRAINING_COURSES,
  CURRENT_LEARNING_TRACKS,
  PROFESSIONAL_INTERESTS,
  PROFILE_SUMMARY_FIELDS,
} from "@/data/about";
import { EDUCATION_ITEMS } from "@/data/education";
import type { FocusAccentTone, FocusIconName } from "@/types/about";
import type { EducationAccentTone, EducationIconName } from "@/types/education";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, completed online training, current learning, and career direction of Atikur Rahman — IT Support & Junior System Engineer.",
};

const FOCUS_ICON_CONTAINER: Record<FocusAccentTone, string> = {
  primary: "bg-primary-container text-primary",
  secondary: "bg-secondary-container text-secondary",
};

const EDU_ICON_CONTAINER: Record<EducationAccentTone, string> = {
  primary: "bg-primary-container text-primary",
  secondary: "bg-secondary-container text-secondary",
};

function FocusIcon({ name }: { name: FocusIconName }) {
  const iconClass = "h-5 w-5 stroke-[1.75]";
  switch (name) {
    case "terminal":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "network-hub":
      return <Share2 className={iconClass} aria-hidden="true" />;
    case "server":
      return <Server className={iconClass} aria-hidden="true" />;
    case "lan":
      return <Network className={iconClass} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={iconClass} aria-hidden="true" />;
    case "headphones":
      return <Headphones className={iconClass} aria-hidden="true" />;
  }
}

function EducationIcon({ name }: { name: EducationIconName }) {
  const iconClass = "h-5 w-5 stroke-[1.75]";
  switch (name) {
    case "graduation-cap":
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case "book-open":
      return <BookOpen className={iconClass} aria-hidden="true" />;
  }
}

export default function AboutPage() {
  return (
    <>
      {/* Page Header & Breadcrumb */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />

          <SectionHeader
            as="h1"
            eyebrow="ABOUT ME"
            title="The Person Behind the Systems."
            description="Computer Science and Technology student, IT Support intern, and aspiring System Engineer focused on Linux administration, networking, server operations, and virtualization."
            className="max-w-3xl"
          />
        </div>
      </section>

      {/* 01 // INTRODUCTION & PROFILE SUMMARY */}
      <section
        aria-labelledby="about-intro-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            {/* Professional Background */}
            <div className="space-y-gutter-md lg:col-span-7">
              <SectionHeader
                id="about-intro-heading"
                eyebrow="01 // INTRODUCTION"
                title="Professional Background"
              />
              <div className="max-w-prose space-y-gutter-md text-pretty text-body-lg text-on-surface-variant">
                <p>
                  I am Atikur Rahman, an IT Support &amp; Junior System Engineer
                  based in Dhaka, Bangladesh. I am currently in the final
                  semester of my Diploma in Engineering in Computer Science and
                  Technology at Infra Polytechnic Institute, Barisal.
                </p>
                <p>
                  My practical experience includes an IT Support Internship at
                  Shohoz.com in Dhaka (October–December 2026), where I supported
                  everyday IT operations, workstation setup, and hardware and
                  network troubleshooting.
                </p>
                <p>
                  Alongside academic coursework and technical support, I build
                  hands-on lab environments covering Linux web servers, Samba
                  and NFS file sharing, Proxmox virtualization, segmented
                  networking, and CCTV/NVR systems.
                </p>
              </div>
            </div>

            {/* Profile Summary Card */}
            <div className="lg:col-span-5">
              <aside
                aria-label="Professional Profile"
                className="space-y-gutter-lg rounded-lg border border-outline bg-surface-container p-gutter-lg"
              >
                <div className="flex items-center gap-gutter-md border-b border-outline pb-gutter-md">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-outline bg-surface">
                    <Image
                      src="/images/profile/atikur-rahman.jpeg"
                      alt="Portrait of Atikur Rahman"
                      fill
                      className="object-cover object-top"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-label text-label-sm uppercase text-primary">
                      PROFILE_SUMMARY
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">
                      Atikur Rahman
                    </h3>
                    <p className="font-label text-label-sm text-on-surface-variant">
                      IT Support &amp; Junior System Engineer
                    </p>
                  </div>
                </div>

                <dl className="space-y-gutter-md">
                  {PROFILE_SUMMARY_FIELDS.map((field, idx) => {
                    const isLast = idx === PROFILE_SUMMARY_FIELDS.length - 1;
                    return (
                      <div
                        key={field.label}
                        className={`flex flex-col gap-1 sm:flex-row sm:justify-between ${
                          !isLast ? "border-b border-outline pb-gutter-sm" : ""
                        }`}
                      >
                        <dt className="shrink-0 font-label text-label-sm uppercase text-on-surface-variant">
                          {field.label}
                        </dt>
                        <dd
                          className={
                            field.highlight
                              ? "font-label text-label-sm text-primary"
                              : "font-body text-body-md text-on-surface sm:text-right"
                          }
                        >
                          {field.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* 02 // FOCUS_AREAS */}
      <section
        aria-labelledby="about-interests-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="about-interests-heading"
            eyebrow="02 // FOCUS_AREAS"
            title="Professional Interests"
            description="Core infrastructure domains where I focus my daily study, lab builds, and technical support work."
          />

          <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
            {PROFESSIONAL_INTERESTS.map((area) => (
              <Card
                key={area.id}
                as="article"
                variant="interactive"
                className="flex h-full items-start gap-gutter-md"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline ${FOCUS_ICON_CONTAINER[area.accent]}`}
                >
                  <FocusIcon name={area.icon} />
                </div>
                <div>
                  <h3 className="mb-1 font-title text-title-md text-on-surface">
                    {area.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {area.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 03 // EDUCATION */}
      <section
        aria-labelledby="about-education-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="about-education-heading"
            eyebrow="03 // EDUCATION"
            title="Education Timeline"
          />

          <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
            {EDUCATION_ITEMS.map((item) => (
              <Card
                key={item.id}
                as="article"
                variant="interactive"
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="mb-gutter-md flex items-center justify-between gap-gutter-sm">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline ${EDU_ICON_CONTAINER[item.accent]}`}
                    >
                      <EducationIcon name={item.icon} />
                    </div>
                    <Badge
                      variant={item.badgeVariant}
                      className="rounded-full py-0.5"
                    >
                      {item.badgeLabel}
                    </Badge>
                  </div>
                  <h3 className="mb-1 font-title text-title-lg text-on-surface">
                    {item.degree}
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {item.institutionOrGroup}
                  </p>
                </div>

                <p
                  className={`mt-gutter-md border-t border-outline pt-gutter-md font-label text-label-sm ${
                    item.metaTone === "primary"
                      ? "text-primary"
                      : "text-on-surface"
                  }`}
                >
                  {item.metaText}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 04 // TRAINING_&_DEVELOPMENT & 05 // IN_PROGRESS */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            {/* Completed Training Courses */}
            <div className="space-y-gutter-lg lg:col-span-6">
              <div className="space-y-gutter-sm">
                <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                  04 // TRAINING_&amp;_DEVELOPMENT
                </span>
                <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Completed Training Courses
                </h2>
                <div className="flex items-start gap-gutter-sm rounded-md border border-outline bg-surface-container p-gutter-md">
                  <Info
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-warning stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <p className="text-body-md text-on-surface-variant">
                    These are completed online training courses from CSL
                    Academy, not verified official vendor certifications.
                  </p>
                </div>
              </div>

              <div className="space-y-gutter-md">
                {COMPLETED_TRAINING_COURSES.map((course) => (
                  <Card key={course.id} as="article" variant="default">
                    <div className="mb-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm uppercase text-primary">
                        {course.provider}
                      </span>
                      <Badge variant="neutral" className="rounded-full py-0.5">
                        {course.badge}
                      </Badge>
                    </div>
                    <h3 className="mb-1 font-title text-title-md text-on-surface">
                      {course.title}
                    </h3>
                    <p className="text-body-md text-on-surface-variant">
                      {course.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Current Learning */}
            <div className="space-y-gutter-lg lg:col-span-6">
              <div className="space-y-gutter-sm">
                <span className="block font-label text-label-md uppercase tracking-wider text-secondary">
                  05 // IN_PROGRESS
                </span>
                <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Current Learning
                </h2>
                <div className="flex items-start gap-gutter-sm rounded-md border border-outline bg-surface-container p-gutter-md">
                  <Clock
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-secondary stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <p className="text-body-md text-on-surface-variant">
                    Active study tracks currently in progress—not yet completed
                    qualifications.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2">
                {CURRENT_LEARNING_TRACKS.map((track) => (
                  <Card
                    key={track.id}
                    as="article"
                    variant="default"
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <span className="mb-gutter-xs block font-label text-label-sm uppercase text-secondary">
                        CURRENTLY LEARNING
                      </span>
                      <h3 className="font-title text-title-md text-on-surface">
                        {track.title}
                      </h3>
                    </div>
                    <p className="mt-gutter-sm text-body-md text-on-surface-variant">
                      {track.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 // CAREER_DIRECTION CTA */}
      <section
        aria-labelledby="career-direction-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 items-center gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:grid-cols-12 lg:p-section-sm">
            <div className="space-y-gutter-md lg:col-span-8">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                06 // CAREER_DIRECTION
              </span>
              <h2
                id="career-direction-heading"
                className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
              >
                Growing Toward System &amp; Infrastructure Engineering
              </h2>
              <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">
                My goal is to contribute in IT Support and Junior System
                Engineer roles where I can apply and deepen my skills in Linux
                administration, IT infrastructure, server management, and
                virtualization while supporting reliable operations.
              </p>
            </div>

            <div className="flex flex-wrap gap-gutter-md lg:col-span-4 lg:justify-end">
              <Link
                href="/projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-3 font-body text-label-lg font-medium text-on-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
              >
                <span>View Projects</span>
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
