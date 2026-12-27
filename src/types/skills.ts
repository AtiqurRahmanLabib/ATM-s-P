export type SkillIconName =
  | "monitor"
  | "terminal"
  | "network"
  | "server"
  | "boxes"
  | "wrench"
  | "database"
  | "mail"
  | "router"
  | "shield"
  | "settings"
  | "search"
  | "message-square"
  | "file-text"
  | "clock"
  | "users"
  | "book-open";

export type SkillAccentTone = "primary" | "secondary";

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: SkillIconName;
  accent: SkillAccentTone;
  skills: readonly string[];
}

export interface FullSkillCategory {
  id: string;
  code: string;
  title: string;
  icon: SkillIconName;
  skills: readonly string[];
}

export interface StudyTrack {
  id: string;
  title: string;
  description: string;
  icon: SkillIconName;
}

export interface ProfessionalSkill {
  id: string;
  label: string;
  icon: SkillIconName;
}
