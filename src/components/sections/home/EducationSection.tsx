import { BookOpen, GraduationCap } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { EDUCATION_ITEMS } from "@/data/education";
import type { EducationAccentTone, EducationIconName } from "@/types/education";

const ICON_CONTAINER_CLASSES: Record<EducationAccentTone, string> = {
  primary: "bg-primary-container text-primary",
  secondary: "bg-secondary-container text-secondary",
};

function EducationIcon({ name }: { name: EducationIconName }) {
  const iconClass = "h-5 w-5 stroke-[1.75]";
  switch (name) {
    case "graduation-cap":
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case "book-open":
      return <BookOpen className={iconClass} aria-hidden="true" />;
  }
}

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-outline bg-surface"
    >
      <div className="mx-auto max-w-7xl space-y-gutter-xl px-gutter-md py-section-sm sm:px-gutter-lg lg:px-gutter-xl lg:py-section-md">
        <SectionHeader
          id="education-heading"
          eyebrow="05 // EDUCATION"
          title="Education Timeline"
        />

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
          {EDUCATION_ITEMS.map((item) => (
            <Card
              key={item.id}
              as="article"
              variant="interactive"
              className="flex h-full flex-col justify-between"
            >
              <div>
                <div className="mb-gutter-md flex items-center justify-between gap-gutter-sm">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline ${ICON_CONTAINER_CLASSES[item.accent]}`}
                  >
                    <EducationIcon name={item.icon} />
                  </div>
                  <Badge
                    variant={item.badgeVariant}
                    className="rounded-full py-0.5"
                  >
                    {item.badgeLabel}
                  </Badge>
                </div>

                <h3 className="mb-1 font-title text-title-lg text-on-surface">
                  {item.degree}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {item.institutionOrGroup}
                </p>
              </div>

              <p
                className={`mt-gutter-md border-t border-outline pt-gutter-md font-label text-label-sm ${
                  item.metaTone === "primary"
                    ? "text-primary"
                    : "text-on-surface"
                }`}
              >
                {item.metaText}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
