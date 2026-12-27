import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <section className="border-b border-outline bg-surface">
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-gutter-md py-section-lg text-center sm:px-gutter-lg">
        <div className="mb-gutter-lg flex h-16 w-16 items-center justify-center rounded-lg border border-outline bg-surface-container text-primary">
          <FolderOpen className="h-8 w-8 stroke-[1.75]" aria-hidden="true" />
        </div>
        <span className="mb-gutter-xs font-label text-label-md uppercase tracking-wider text-primary">
          404 // CASE_STUDY_NOT_FOUND
        </span>
        <h1 className="mb-gutter-sm font-display text-display-lg-mobile text-on-surface md:text-display-lg">
          Case Study Not Found
        </h1>
        <p className="mb-gutter-xl max-w-prose text-body-lg text-on-surface-variant">
          The requested project case study does not exist or may have been
          moved. Browse the available infrastructure and lab projects below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-gutter-md">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-3 font-body text-label-lg font-medium text-on-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <ArrowLeft className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded border border-outline bg-surface-container px-gutter-lg py-3 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
