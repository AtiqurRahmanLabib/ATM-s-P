import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MediaFrame from "@/components/ui/MediaFrame";

export default function AboutPreviewSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-preview-heading"
      className="border-b border-outline bg-surface"
    >
      <div className="mx-auto max-w-7xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          {/* Portrait */}
          <div className="lg:col-span-4">
            <MediaFrame
              src="/images/profile/atikur-rahman.jpeg"
              alt="Portrait of Atikur Rahman, IT Support & Junior System Engineer"
              aspect="portrait"
              placeholderTitle="ATIKUR RAHMAN"
              placeholderLabel="Portrait placeholder · Photo pending"
              className="mx-auto max-w-xs lg:mx-0"
            />
          </div>

          {/* About Copy */}
          <div className="space-y-gutter-md lg:col-span-8">
            <div>
              <span className="mb-gutter-sm block font-label text-label-md uppercase tracking-wider text-primary">
                01 // ABOUT_ME
              </span>
              <h2
                id="about-preview-heading"
                className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
              >
                Practical Systems Thinking, Grounded in Real Support
              </h2>
            </div>

            <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">
              I am a final-semester Diploma in Engineering student in Computer
              Science and Technology at Infra Polytechnic Institute, Barisal,
              with practical IT Support experience from my internship at
              Shohoz.com in Dhaka.
            </p>

            <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">
              Outside day-to-day user and hardware troubleshooting, I build and
              document self-hosted Linux servers, file-sharing environments,
              virtualized network labs, and CCTV/NVR setups to sharpen my system
              administration skills.
            </p>

            <div className="pt-gutter-sm">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded border border-outline bg-surface-container px-gutter-lg py-3 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>Read More About Me</span>
                <ArrowRight
                  className="h-[18px] w-[18px] stroke-[1.75]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
