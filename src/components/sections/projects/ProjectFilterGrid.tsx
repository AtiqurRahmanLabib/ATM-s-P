"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Badge from "@/components/ui/Badge";
import type {
  Project,
  ProjectFilterOption,
  ProjectFilterValue,
} from "@/types/projects";
import ProjectDiagram, { ACCENT_TEXT } from "./ProjectDiagram";

interface ProjectFilterGridProps {
  projects: readonly Project[];
  filters: readonly ProjectFilterOption[];
}

export default function ProjectFilterGrid({
  projects,
  filters,
}: ProjectFilterGridProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterValue>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  return (
    <div className="space-y-gutter-xl">
      {/* Category Filter Bar */}
      <div className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.value)}
                className={`min-h-[40px] rounded px-gutter-md py-2 font-body text-label-lg font-medium transition-colors duration-[var(--duration-state-change)] ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                  isActive
                    ? "bg-primary text-on-primary"
                    : "border border-outline bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="shrink-0 font-label text-label-sm uppercase text-on-surface-variant"
        >
          SHOWING {filteredProjects.length} OF {projects.length} LABS
        </p>
      </div>

      {/* Filtered Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-outline bg-surface-container transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary"
            >
              {/* Infrastructure Diagram / Screenshot Placeholder */}
              <div className="relative flex min-h-[210px] flex-col justify-between border-b border-outline bg-surface p-gutter-md sm:aspect-video sm:p-gutter-lg">
                {project.screenshotSrc ? (
                  <Image
                    src={project.screenshotSrc}
                    alt={`${project.title} screenshot`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <ProjectDiagram project={project} />
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-gutter-lg">
                <div className="mb-gutter-sm">
                  <span
                    className={`mb-1 block font-label text-label-sm uppercase ${ACCENT_TEXT[project.accent]}`}
                  >
                    {project.categoryLabel}
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {project.title}
                  </h2>
                </div>

                <p className="mb-gutter-md flex-1 text-body-md text-on-surface-variant">
                  {project.fullDescription}
                </p>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mb-gutter-lg flex flex-wrap gap-gutter-sm"
                >
                  {project.detailedTechnologies.map((tech) => (
                    <li key={tech}>
                      <Badge variant="neutral">{tech}</Badge>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline pt-gutter-md">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Case study ready
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-gutter-xs rounded bg-primary px-gutter-md py-2 font-body text-label-lg font-medium text-on-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
                  >
                    <span>View Details</span>
                    <ArrowRight
                      className="h-[18px] w-[18px] stroke-[1.75] transition-transform duration-[var(--duration-state-change)] ease-out group-hover:translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-md border border-outline bg-surface-container p-gutter-xl text-center">
          <span className="mb-1 font-label text-label-sm uppercase text-primary">
            0 MATCHES_FOUND
          </span>
          <p className="mb-gutter-md text-body-md text-on-surface-variant">
            No projects match the selected category.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className="min-h-[40px] rounded border border-outline bg-surface px-gutter-md py-2 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
