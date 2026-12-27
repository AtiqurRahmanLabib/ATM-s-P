export type EducationIconName = "graduation-cap" | "book-open";
export type EducationAccentTone = "primary" | "secondary";

export interface EducationItem {
  id: string;
  degree: string;
  institutionOrGroup: string;
  badgeLabel: string;
  badgeVariant: "primary" | "neutral";
  metaText: string;
  metaTone: "primary" | "default";
  icon: EducationIconName;
  accent: EducationAccentTone;
}
