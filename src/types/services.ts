export type ServiceIconName =
  | "headphones"
  | "terminal"
  | "server"
  | "network"
  | "boxes"
  | "video"
  | "wrench"
  | "laptop"
  | "globe"
  | "folder-sync"
  | "cpu"
  | "share";

export type ServiceAccentTone = "primary" | "secondary";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  accent: ServiceAccentTone;
  wide?: boolean;
}

export interface FullServiceItem {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  accent: ServiceAccentTone;
  tags: readonly string[];
}

export interface PreferredArea {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  accent: ServiceAccentTone;
  highlighted?: boolean;
}

export interface WorkProcessStep {
  title: string;
  description: string;
}
