import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  FileText,
  FolderSync,
  Globe,
  HardDrive,
  Laptop,
  LayoutGrid,
  Mail,
  Network,
  Router,
  Server,
  Terminal,
  Video,
  Wrench,
} from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import CaseStudyGallery from "@/components/sections/projects/CaseStudyGallery";
import { CASE_STUDIES } from "@/data/caseStudies";
import { PROJECTS } from "@/data/projects";
import type { ProjectAccentTone, ProjectIconName } from "@/types/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

const ACCENT_TEXT: Record<ProjectAccentTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

const ACCENT_BORDER: Record<ProjectAccentTone, string> = {
  primary: "border-primary",
  secondary: "border-secondary",
};

function ProjectIcon({
  name,
  className,
}: {
  name: ProjectIconName;
  className: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "file-text":
      return <FileText className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={className} aria-hidden="true" />;
    case "folder-sync":
      return <FolderSync className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "video":
      return <Video className={className} aria-hidden="true" />;
    case "router":
      return <Router className={className} aria-hidden="true" />;
    case "hard-drive":
      return <HardDrive className={className} aria-hidden="true" />;
  }
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: project.title,
    description: project.fullDescription,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;
  const detail = CASE_STUDIES[slug];

  if (!project || !detail) {
    notFound();
  }

  const prevProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <>
      {/* Secondary Case Study Switcher Bar */}
      <div className="border-b border-outline bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-sm px-gutter-md py-3 sm:px-gutter-lg lg:flex-row lg:items-center lg:justify-between lg:px-gutter-xl">
          <span className="shrink-0 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
            CASE STUDY TEMPLATE // SELECT PROJECT
          </span>
          <nav
            aria-label="Select project case study"
            className="flex items-center gap-gutter-xs overflow-x-auto pb-1 lg:pb-0"
          >
            {PROJECTS.map((item) => {
              const active = item.slug === project.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 rounded-sm px-3 py-1.5 font-label text-label-sm transition-colors duration-[var(--duration-state-change)] ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? "bg-primary text-on-primary"
                      : "border border-outline bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface"
                  }`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Breadcrumb & Project Header */}
      <section className="border-b border-outline bg-surface-container">
        <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Projects", href: "/projects" },
              { label: project.title },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            <div className="space-y-gutter-md lg:col-span-7">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                {detail.categoryEyebrow}
              </span>
              <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                {project.title}
              </h1>
              <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">
                {project.fullDescription}
              </p>

              <ul
                aria-label={`${project.title} technologies`}
                className="flex flex-wrap gap-gutter-sm pt-gutter-xs"
              >
                {detail.badges.map((badge) => (
                  <li key={badge}>
                    <Badge variant="neutral">{badge}</Badge>
                  </li>
                ))}
              </ul>

              {(detail.githubUrl || detail.liveDemoUrl) && (
                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                  {detail.githubUrl && (
                    <a
                      href={detail.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-gutter-sm rounded border border-outline bg-surface px-gutter-md py-2 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <Code2 className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  )}
                  {detail.liveDemoUrl && (
                    <a
                      href={detail.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-gutter-sm rounded bg-primary px-gutter-md py-2 font-body text-label-lg font-medium text-on-primary transition-colors duration-[var(--duration-state-change)] hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ExternalLink className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Infrastructure Diagram Visual */}
            <div className="lg:col-span-5">
              <div className="flex min-h-[210px] flex-col justify-between rounded-lg border border-outline bg-surface p-gutter-md sm:aspect-video sm:p-gutter-lg">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-label text-label-sm ${ACCENT_TEXT[project.accent]}`}
                  >
                    {project.codeLabel}
                  </span>
                  <span className="rounded-sm border border-outline bg-surface-container px-2 py-0.5 font-label text-label-sm text-on-surface-variant">
                    Screenshot placeholder
                  </span>
                </div>

                <div className="my-auto grid grid-cols-3 items-center gap-gutter-xs py-gutter-md sm:gap-gutter-sm">
                  {project.diagramNodes.map((node) => (
                    <div
                      key={node.label}
                      className={`min-w-0 rounded border bg-surface-container p-2 text-center sm:p-3 ${
                        node.highlighted
                          ? ACCENT_BORDER[node.accent]
                          : "border-outline"
                      }`}
                    >
                      <ProjectIcon
                        name={node.icon}
                        className={`mx-auto mb-1 h-[22px] w-[22px] stroke-[1.75] ${ACCENT_TEXT[node.accent]}`}
                      />
                      <span className="block break-words font-label text-[11px] leading-tight text-on-surface sm:text-label-sm">
                        {node.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm text-on-surface-variant">
                  <span>{project.metaLeft}</span>
                  <span>{project.metaRight}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose & Objectives */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
            <div className="space-y-gutter-md lg:col-span-7">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                PROJECT OVERVIEW
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Purpose &amp; Background
              </h2>
              <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">
                {detail.overview}
              </p>
            </div>

            <div className="space-y-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-lg lg:col-span-5">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                OBJECTIVES
              </span>
              <ul className="space-y-gutter-sm">
                {detail.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-gutter-sm">
                    <CheckCircle2
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary stroke-[1.75]"
                      aria-hidden="true"
                    />
                    <span className="text-body-md text-on-surface">
                      {objective}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="border-b border-outline bg-surface-container">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="space-y-gutter-xs">
            <span className="block font-label text-label-md uppercase tracking-wider text-primary">
              STACK &amp; TOOLING
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Technologies Used
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
            {detail.technologies.map((tech) => (
              <div
                key={tech.name}
                className="flex h-full items-center gap-gutter-md rounded border border-outline bg-surface p-gutter-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline bg-surface-container text-primary">
                  <ProjectIcon
                    name={tech.icon}
                    className="h-5 w-5 stroke-[1.75]"
                  />
                </div>
                <div>
                  <p className="font-title text-title-md text-on-surface">
                    {tech.name}
                  </p>
                  <p className="text-body-md text-on-surface-variant">
                    {tech.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hands-On Responsibilities & Technical Workflow */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
            <div className="space-y-gutter-md lg:col-span-5">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                MY CONTRIBUTION
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Hands-On Responsibilities
              </h2>
              <ul className="space-y-gutter-sm">
                {detail.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-gutter-sm rounded border border-outline bg-surface-container p-gutter-md"
                  >
                    <Wrench
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary stroke-[1.75]"
                      aria-hidden="true"
                    />
                    <span className="text-body-md text-on-surface">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-gutter-md lg:col-span-7">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                IMPLEMENTATION
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Technical Workflow
              </h2>
              <ol className="space-y-gutter-sm">
                {detail.workflow.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex items-start gap-gutter-md rounded border border-outline bg-surface-container p-gutter-md"
                  >
                    <span className="shrink-0 rounded-sm border border-outline bg-surface px-2 py-0.5 font-label text-label-sm text-primary">
                      STEP {index + 1}
                    </span>
                    <div className="space-y-1">
                      <p className="font-title text-title-md text-on-surface">
                        {step.title}
                      </p>
                      <p className="text-body-md text-on-surface-variant">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="border-b border-outline bg-surface-container">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="space-y-gutter-xs">
            <span className="block font-label text-label-md uppercase tracking-wider text-primary">
              CAPABILITIES
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Key Features
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {detail.features.map((feature) => (
              <div
                key={feature.title}
                className="h-full space-y-gutter-xs rounded-lg border border-outline bg-surface p-gutter-lg"
              >
                <CheckCircle2
                  className="h-5 w-5 text-primary stroke-[1.75]"
                  aria-hidden="true"
                />
                <h3 className="font-title text-title-md text-on-surface">
                  {feature.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Project Gallery */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-sm sm:flex-row sm:items-end">
            <div className="space-y-gutter-xs">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                SCREENSHOT GALLERY
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Project Gallery
              </h2>
            </div>
            <span className="font-label text-label-sm text-on-surface-variant">
              Labeled placeholders · Actual screenshots pending
            </span>
          </div>

          <CaseStudyGallery
            slides={detail.gallery}
            projectTitle={project.title}
          />
        </div>
      </section>

      {/* Project Learnings */}
      <section className="border-b border-outline bg-surface-container">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="space-y-gutter-xs">
            <span className="block font-label text-label-md uppercase tracking-wider text-primary">
              TAKEAWAYS
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Project Learnings
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3">
            {detail.learnings.map((learning) => (
              <div
                key={learning.label}
                className="h-full space-y-gutter-xs rounded-lg border border-outline bg-surface p-gutter-lg"
              >
                <span className="font-label text-label-sm uppercase text-primary">
                  {learning.label}
                </span>
                <p className="text-body-md text-on-surface">{learning.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prev / Back / Next Navigation */}
      <section
        aria-label="Project navigation"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col items-stretch justify-between gap-gutter-md sm:flex-row sm:items-center">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="flex min-h-[56px] items-center gap-gutter-sm rounded border border-outline bg-surface-container px-gutter-lg py-3 transition-colors duration-[var(--duration-state-change)] hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:max-w-xs"
            >
              <ArrowLeft
                className="h-[18px] w-[18px] shrink-0 text-primary stroke-[1.75]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                  Previous Project
                </span>
                <span className="block truncate font-title text-title-md text-on-surface">
                  {prevProject.shortLabel}
                </span>
              </div>
            </Link>

            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-gutter-xs rounded border border-outline bg-surface-container px-gutter-lg py-3 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <LayoutGrid className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="flex min-h-[56px] items-center justify-end gap-gutter-sm rounded border border-outline bg-surface-container px-gutter-lg py-3 text-right transition-colors duration-[var(--duration-state-change)] hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:max-w-xs"
            >
              <div className="min-w-0">
                <span className="block font-label text-label-sm uppercase text-on-surface-variant">
                  Next Project
                </span>
                <span className="block truncate font-title text-title-md text-on-surface">
                  {nextProject.shortLabel}
                </span>
              </div>
              <ArrowRight
                className="h-[18px] w-[18px] shrink-0 text-primary stroke-[1.75]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:flex-row lg:items-center lg:p-section-sm">
            <div className="max-w-2xl space-y-gutter-sm">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                GET IN TOUCH
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Interested in similar IT infrastructure work?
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
