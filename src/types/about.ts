export type FocusIconName =
  | "terminal"
  | "network-hub"
  | "server"
  | "lan"
  | "boxes"
  | "headphones";

export type FocusAccentTone = "primary" | "secondary";

export interface ProfileField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  icon: FocusIconName;
  accent: FocusAccentTone;
}

export interface TrainingCourse {
  id: string;
  provider: string;
  badge: string;
  title: string;
  description: string;
}

export interface LearningTrack {
  id: string;
  title: string;
  description: string;
}
