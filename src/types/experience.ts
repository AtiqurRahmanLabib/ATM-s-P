export type ExperienceAccentTone = "primary" | "secondary";

export type ExperienceIconName =
  | "headphones"
  | "monitor"
  | "wrench"
  | "network"
  | "mail"
  | "clipboard-list"
  | "laptop"
  | "cpu"
  | "router"
  | "file-text";

export interface ExperienceResponsibility {
  id: string;
  text: string;
  icon: ExperienceIconName;
  accent: ExperienceAccentTone;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  location: string;
  mode: string;
  summary: string;
  responsibilities: readonly ExperienceResponsibility[];
}

export interface PracticalWorkArea {
  id: string;
  title: string;
  description: string;
  icon: ExperienceIconName;
  accent: ExperienceAccentTone;
}

export interface CareerFocusTag {
  label: string;
  accent: ExperienceAccentTone;
}
