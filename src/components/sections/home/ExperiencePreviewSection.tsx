import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";
import { EXPERIENCES } from "@/data/experience";

export default function ExperiencePreviewSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-preview-heading"
      className="border-b border-outline bg-surface"
    >
      <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
          <SectionHeader
            id="experience-preview-heading"
            eyebrow="04 // EXPERIENCE"
            title="Practical Industry Experience"
          />

          <Link
            href="/experience"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-gutter-xs self-start rounded-sm font-body text-label-lg font-medium text-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:self-auto"
          >
            <span>View Experience</span>
            <ArrowRight
              className="h-[18px] w-[18px] stroke-[1.75]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="space-y-gutter-lg">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-outline bg-surface-container p-gutter-lg transition-colors duration-[var(--duration-state-change)] ease-out hover:border-outline-variant sm:p-gutter-xl"
            >
              <div className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-md md:flex-row md:items-center">
                <div>
                  <div className="mb-gutter-xs flex flex-wrap items-center gap-gutter-sm">
                    <span className="font-label text-label-md uppercase text-primary">
                      {item.period}
                    </span>
                    <Badge variant="primary" className="rounded-full py-0.5">
                      {item.type}
                    </Badge>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {item.role} — {item.organization}
                  </h3>
                </div>

                <div className="flex items-center gap-gutter-xs text-on-surface-variant">
                  <MapPin
                    className="h-[18px] w-[18px] shrink-0 text-primary stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <span className="font-body text-body-md">{item.location}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-gutter-lg pt-gutter-md md:grid-cols-3">
                <p className="text-pretty text-body-lg text-on-surface-variant md:col-span-2">
                  {item.summary}
                </p>

                <div className="flex items-start md:justify-end">
                  <Link
                    href="/experience"
                    className="inline-flex min-h-[44px] items-center gap-gutter-sm rounded border border-outline bg-surface px-gutter-md py-2.5 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
                  >
                    <span>View Experience</span>
                    <ArrowRight
                      className="h-[18px] w-[18px] stroke-[1.75]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
