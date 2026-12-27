import {
  Boxes,
  Monitor,
  Network,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { CORE_SKILL_CATEGORIES } from "@/data/skills";
import type { SkillAccentTone, SkillIconName } from "@/types/skills";

const ICON_CONTAINER_CLASSES: Record<SkillAccentTone, string> = {
  primary: "bg-primary-container text-primary",
  secondary: "bg-secondary-container text-secondary",
};

function SkillIcon({ name }: { name: SkillIconName }) {
  const iconClass = "h-5 w-5 stroke-[1.75]";
  switch (name) {
    case "monitor":
      return <Monitor className={iconClass} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "network":
      return <Network className={iconClass} aria-hidden="true" />;
    case "server":
      return <Server className={iconClass} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={iconClass} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export default function SkillsOverviewSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-overview-heading"
      className="border-b border-outline bg-surface"
    >
      <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <SectionHeader
          id="skills-overview-heading"
          eyebrow="02 // TECHNICAL_EXPERTISE"
          title="Core Infrastructure & Support Capabilities"
          description="Categorized technical competencies across operating systems, Linux administration, networking, servers, virtualization, and hardware support."
        />

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
          {CORE_SKILL_CATEGORIES.map((category) => (
            <Card
              key={category.id}
              as="article"
              variant="interactive"
              className="flex h-full flex-col"
            >
              <div className="mb-gutter-md flex items-center gap-gutter-md">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline ${ICON_CONTAINER_CLASSES[category.accent]}`}
                >
                  <SkillIcon name={category.icon} />
                </div>
                <h3 className="font-title text-title-lg text-on-surface">
                  {category.title}
                </h3>
              </div>

              <p className="mb-gutter-md flex-1 text-body-md text-on-surface-variant">
                {category.description}
              </p>

              <ul
                aria-label={`${category.title} technologies`}
                className="flex flex-wrap gap-gutter-sm"
              >
                {category.skills.map((skill) => (
                  <li key={skill}>
                    <Badge variant="neutral">{skill}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
