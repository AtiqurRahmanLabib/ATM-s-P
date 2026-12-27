import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import SectionHeader from "@/components/ui/SectionHeader";
import ProjectFilterGrid from "@/components/sections/projects/ProjectFilterGrid";
import { PROJECT_FILTERS, PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Hands-on infrastructure and lab projects covering Linux web hosting, Samba/NFS file sharing, Proxmox virtualization, networking, and CCTV/NVR systems.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Page Header & Breadcrumb */}
      <section className="border-b border-outline bg-surface">
        <div className="mx-auto max-w-7xl space-y-gutter-lg px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Projects" }]}
          />

          <SectionHeader
            as="h1"
            eyebrow="HANDS-ON EXPERIENCE"
            title="Projects & Technical Labs."
            description="A collection of practical projects demonstrating Linux administration, server configuration, file sharing, virtualization, networking and surveillance systems."
            className="max-w-3xl"
          />
        </div>
      </section>

      {/* Filter Bar & Project Grid */}
      <section
        aria-label="Project listings"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <ProjectFilterGrid projects={PROJECTS} filters={PROJECT_FILTERS} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        aria-labelledby="projects-cta-heading"
        className="border-b border-outline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:flex-row lg:items-center lg:p-section-sm">
            <div className="max-w-2xl space-y-gutter-sm">
              <span className="block font-label text-label-md uppercase tracking-wider text-primary">
                GET IN TOUCH
              </span>
              <h2
                id="projects-cta-heading"
                className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
              >
                Interested in my practical work?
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
