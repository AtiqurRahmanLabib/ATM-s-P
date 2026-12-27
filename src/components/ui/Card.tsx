import { cn } from "@/lib/cn";

export type CardVariant = "default" | "interactive" | "highlighted" | "selected";

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  as?: "div" | "article" | "section" | "li";
  className?: string;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "border-outline bg-surface-container",
  interactive:
    "border-outline bg-surface-container transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary",
  highlighted: "border-primary/60 bg-surface-container-high",
  selected: "border-primary bg-surface-container-high",
};

export default function Card({
  children,
  variant = "default",
  as: Component = "div",
  className,
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-md border p-gutter-lg",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </Component>
  );
}
