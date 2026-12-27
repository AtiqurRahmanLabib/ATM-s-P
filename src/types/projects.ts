export type ProjectCategory =
  | "linux-servers"
  | "networking"
  | "virtualization"
  | "it-infrastructure";

export type ProjectFilterValue = "all" | ProjectCategory;

export type ProjectIconName =
  | "globe"
  | "folder-sync"
  | "network"
  | "video"
  | "file-text"
  | "database"
  | "laptop"
  | "terminal"
  | "boxes"
  | "server"
  | "router"
  | "hard-drive";

export type ProjectAccentTone = "primary" | "secondary";

export interface DiagramNode {
  label: string;
  icon: ProjectIconName;
  accent: ProjectAccentTone;
  highlighted?: boolean;
}

export interface ProjectFilterOption {
  value: ProjectFilterValue;
  label: string;
}

export interface Project {
  slug: string;
  codeLabel: string;
  shortLabel: string;
  categoryLabel: string;
  title: string;
  summary: string;
  fullDescription: string;
  placeholderLabel: string;
  screenshotSrc: string | null;
  icon: ProjectIconName;
  accent: ProjectAccentTone;
  categories: readonly ProjectCategory[];
  technologies: readonly string[];
  detailedTechnologies: readonly string[];
  metaLeft: string;
  metaRight: string;
  diagramNodes: readonly [DiagramNode, DiagramNode, DiagramNode];
  featured: boolean;
}

export interface CaseStudyTechItem {
  name: string;
  role: string;
  icon: ProjectIconName;
}

export interface CaseStudyWorkflowStep {
  title: string;
  description: string;
}

export interface CaseStudyFeatureItem {
  title: string;
  description: string;
}

export interface CaseStudyGallerySlide {
  title: string;
  caption: string;
  thumb: string;
  imageSrc?: string | null;
}

export interface CaseStudyLearningItem {
  label: string;
  text: string;
}

export interface CaseStudyDetail {
  slug: string;
  categoryEyebrow: string;
  badges: readonly string[];
  overview: string;
  objectives: readonly string[];
  technologies: readonly CaseStudyTechItem[];
  responsibilities: readonly string[];
  workflow: readonly CaseStudyWorkflowStep[];
  features: readonly CaseStudyFeatureItem[];
  gallery: readonly CaseStudyGallerySlide[];
  learnings: readonly CaseStudyLearningItem[];
  githubUrl?: string | null;
  liveDemoUrl?: string | null;
}
