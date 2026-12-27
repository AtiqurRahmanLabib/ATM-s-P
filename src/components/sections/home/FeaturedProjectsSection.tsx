import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ProjectCard from "@/components/sections/projects/ProjectCard";
import { FEATURED_PROJECTS } from "@/data/projects";

export default function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="border-b border-outline bg-surface"
    >
      <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
          <SectionHeader
            id="featured-projects-heading"
            eyebrow="03 // FEATURED_PROJECTS"
            title="Hands-On Infrastructure & Lab Projects"
            description="Practical deployments covering Linux web hosting, network file sharing, virtualized networking, and CCTV/NVR systems."
          />

          <Link
            href="/projects"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-gutter-xs self-start rounded border border-outline bg-surface-container px-gutter-lg py-2.5 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowRight
              className="h-[18px] w-[18px] stroke-[1.75]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
