import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
}

export default function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <span className="mb-gutter-sm block font-label text-label-md uppercase tracking-wider text-primary">
          {eyebrow}
        </span>
      )}
      <Heading
        id={id}
        className={cn(
          "text-on-surface",
          Heading === "h1"
            ? "font-display text-display-lg-mobile md:text-display-lg"
            : "font-headline text-headline-lg-mobile md:text-headline-lg",
          description && "mb-gutter-sm",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="text-body-lg text-on-surface-variant">{description}</p>
      )}
    </div>
  );
}
