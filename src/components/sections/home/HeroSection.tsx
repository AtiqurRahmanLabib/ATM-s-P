import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TopologyMonitor from "./TopologyMonitor";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-outline bg-surface"
    >
      {/* Subtle dark-tech background grid & restrained ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(29,41,59,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,41,59,0.28)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-primary/[0.06] blur-3xl lg:h-96 lg:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-secondary/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          {/* Left Column: Introduction & CTAs */}
          <div className="space-y-gutter-md lg:col-span-7">
            <div className="inline-flex items-center gap-gutter-sm rounded-sm border border-outline bg-surface-container px-3 py-1">
              <span
                className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse"
                aria-hidden="true"
              />
              <span className="font-label text-label-md uppercase tracking-wider text-primary">
                IT SUPPORT / SYSTEM ENGINEERING
              </span>
            </div>

            <div className="space-y-gutter-sm">
              <h1
                id="hero-heading"
                className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg"
              >
                Atikur Rahman
              </h1>
              <p className="font-title text-title-lg text-primary">
                IT Support &amp; Junior System Engineer
              </p>
            </div>

            <p className="max-w-2xl text-pretty font-headline text-headline-md text-on-surface">
              Building practical skills in Linux System Administration, IT
              Infrastructure, Virtualization, and Technical Support.
            </p>

            <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">
              Computer Science and Technology student with hands-on IT support
              and infrastructure experience—focused on reliable Linux server
              administration, segmented networking, and practical enterprise
              troubleshooting.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link
                href="/projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-3 font-body text-label-lg font-medium text-on-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded border border-outline bg-surface-container px-gutter-lg py-3 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>Contact Me</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Infrastructure Topology Monitor */}
          <div className="lg:col-span-5">
            <TopologyMonitor />
          </div>
        </div>
      </div>
    </section>
  );
}
