import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Headphones,
  Network,
  Server,
  Terminal,
  Video,
  Wrench,
} from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { HOME_SERVICES } from "@/data/services";
import type { ServiceAccentTone, ServiceIconName } from "@/types/services";

const ICON_COLOR_CLASSES: Record<ServiceAccentTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

function ServiceIcon({
  name,
  accent,
}: {
  name: ServiceIconName;
  accent: ServiceAccentTone;
}) {
  const iconClass = `h-6 w-6 shrink-0 stroke-[1.75] ${ICON_COLOR_CLASSES[accent]}`;
  switch (name) {
    case "headphones":
      return <Headphones className={iconClass} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "server":
      return <Server className={iconClass} aria-hidden="true" />;
    case "network":
      return <Network className={iconClass} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={iconClass} aria-hidden="true" />;
    case "video":
      return <Video className={iconClass} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export default function ServicesPreviewSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-preview-heading"
      className="border-b border-outline bg-surface"
    >
      <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
          <SectionHeader
            id="services-preview-heading"
            eyebrow="06 // SERVICES"
            title="Areas Where I Can Contribute"
            description="Available for entry-level IT support, junior system administration, and infrastructure assistance roles."
          />

          <Link
            href="/services"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-gutter-xs self-start rounded border border-outline bg-surface-container px-gutter-lg py-2.5 font-body text-label-lg font-medium text-on-surface transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:self-auto"
          >
            <span>View All Services</span>
            <ArrowRight
              className="h-[18px] w-[18px] stroke-[1.75]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
          {HOME_SERVICES.map((service) => (
            <Card
              key={service.id}
              as="article"
              variant="interactive"
              className={`flex h-full flex-col gap-gutter-sm ${
                service.wide ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <ServiceIcon name={service.icon} accent={service.accent} />
              <h3 className="font-title text-title-md text-on-surface">
                {service.title}
              </h3>
              <p className="text-body-md text-on-surface-variant">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
