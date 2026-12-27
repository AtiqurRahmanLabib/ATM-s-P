import type { EducationItem } from "@/types/education";

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    id: "diploma-cse",
    degree: "Diploma in Engineering: Computer Science and Technology",
    institutionOrGroup: "Infra Polytechnic Institute, Barisal",
    badgeLabel: "Final Semester",
    badgeVariant: "primary",
    metaText: "STATUS: FINAL SEMESTER",
    metaTone: "primary",
    icon: "graduation-cap",
    accent: "primary",
  },
  {
    id: "ssc-science",
    degree: "Secondary School Certificate (SSC)",
    institutionOrGroup: "Science Group",
    badgeLabel: "Completed 2022",
    badgeVariant: "neutral",
    metaText: "RESULT: GPA 4.86 / 5.00",
    metaTone: "default",
    icon: "book-open",
    accent: "secondary",
  },
] as const;
