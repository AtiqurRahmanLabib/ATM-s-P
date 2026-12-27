import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Boxes,
  Clock,
  Database,
  FileText,
  Mail,
  MessageSquare,
  Monitor,
  Network,
  Router,
  Search,
  Server,
  Settings,
  Shield,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  FULL_SKILL_CATEGORIES,
  ONGOING_STUDY_TRACKS,
  PROFESSIONAL_SKILLS,
} from "@/data/skills";
import type { SkillIconName } from "@/types/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Organized technical skills across operating systems, Linux administration, networking, servers, virtualization, databases, and IT support, separated from ongoing learning tracks.",
};

function SkillsPageIcon({
  name,
  className,
}: {
  name: SkillIconName;
  className: string;
}) {
  switch (name) {
    case "monitor":
      return <Monitor className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "mail":
      return <Mail className={className} aria-hidden="true" />;
    case "router":
      return <Router className={className} aria-hidden="true" />;
    case "shield":
      return <Shield className={className} aria-hidden="true" />;
    case "settings":
      return <Settings className={className} aria-hidden="true" />;
    case "search":
      return <Search className={className} aria-hidden="true" />;
    case "message-square":
      return <MessageSquare className={className} aria-hidden="true" />;
    case "file-text":
      return <FileText className={className} aria-hidden="true" />;
    case "clock":
      return <Clock className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "book-open":
      return <BookOpen className={className} aria-hidden="true" />;
  }
}

export default function SkillsPage() {
  return (
    <>
      {/* Page Header & Breadcrumb */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Skills" }]}
          />

          <SectionHeader
            as="h1"
            eyebrow="TECHNICAL EXPERTISE"
            title="Tools, Technologies & Technical Skills."
            description="An organized overview of practical technical knowledge across operating systems, Linux administration, networking, servers, virtualization, and IT support, separated clearly from ongoing learning tracks."
            className="max-w-3xl"
          />
        </div>
      </section>

      {/* Practical Technical Skills */}
      <section
        aria-labelledby="practical-skills-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="practical-skills-heading"
            eyebrow="PRACTICAL SKILLS"
            title="Core Infrastructure & Support Categories"
          />

          <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
            {FULL_SKILL_CATEGORIES.map((category) => (
              <Card
                key={category.id}
                as="article"
                variant="interactive"
                className="flex h-full flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-primary bg-primary-container text-primary">
                    <SkillsPageIcon
                      name={category.icon}
                      className="h-5 w-5 stroke-[1.75]"
                    />
                  </div>
                  <div>
                    <span className="block font-label text-label-sm uppercase text-primary">
                      {category.code}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <ul
                  aria-label={`${category.title} skills`}
                  className="flex flex-wrap gap-gutter-sm"
                >
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <Badge
                        variant="neutral"
                        className="px-3 text-on-surface"
                      >
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Currently Learning (Separated Section) */}
      <section
        aria-labelledby="ongoing-study-heading"
        className="border-b border-outline bg-surface-container"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
            <div>
              <Badge
                variant="secondary"
                className="mb-gutter-sm rounded-full px-3 py-1 uppercase"
              >
                Currently Learning
              </Badge>
              <h2
                id="ongoing-study-heading"
                className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
              >
                Ongoing Technical Study
              </h2>
            </div>

            <p className="max-w-md text-body-md text-on-surface-variant">
              Separated from practical production skills—these tracks are
              actively in progress and not yet completed qualifications.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {ONGOING_STUDY_TRACKS.map((track) => (
              <article
                key={track.id}
                className="flex h-full flex-col justify-between rounded-md border border-outline bg-surface p-gutter-lg"
              >
                <div>
                  <div className="mb-gutter-sm flex items-center justify-between gap-gutter-sm">
                    <SkillsPageIcon
                      name={track.icon}
                      className="h-5 w-5 shrink-0 text-secondary stroke-[1.75]"
                    />
                    <span className="font-label text-label-sm text-secondary">
                      Currently Learning
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">
                    {track.title}
                  </h3>
                </div>
                <p className="mt-gutter-sm text-body-md text-on-surface-variant">
                  {track.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Skills */}
      <section
        aria-labelledby="professional-skills-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <SectionHeader
            id="professional-skills-heading"
            eyebrow="INTERPERSONAL & WORKFLOW"
            title="Professional Skills"
          />

          <ul className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
            {PROFESSIONAL_SKILLS.map((skill) => (
              <li
                key={skill.id}
                className="flex h-full items-center gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg"
              >
                <SkillsPageIcon
                  name={skill.icon}
                  className="h-[22px] w-[22px] shrink-0 text-primary stroke-[1.75]"
                />
                <span className="font-title text-title-md text-on-surface">
                  {skill.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        aria-labelledby="skills-cta-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:flex-row lg:items-center lg:p-section-sm">
            <div className="max-w-2xl space-y-gutter-sm">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                NEXT STEP
              </span>
              <h2
                id="skills-cta-heading"
                className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
              >
                Have an IT infrastructure or technical support opportunity?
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
