import type {
  CareerFocusTag,
  ExperienceItem,
  PracticalWorkArea,
} from "@/types/experience";

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: "shohoz-it-support-intern",
    role: "IT Support Intern",
    organization: "Shohoz.com",
    period: "October 2026 – December 2026",
    type: "Internship",
    location: "Dhaka, Bangladesh",
    mode: "On-site IT Operations",
    summary:
      "Supported day-to-day IT operations, workstation readiness, hardware and peripheral troubleshooting, and local network connectivity for internal teams at Shohoz.com in Dhaka.",
    responsibilities: [
      {
        id: "end-user-support",
        text: "End-user technical support and day-to-day IT issue troubleshooting for internal staff.",
        icon: "headphones",
        accent: "primary",
      },
      {
        id: "os-workstation",
        text: "Operating system installation, software configuration, and workstation setup.",
        icon: "monitor",
        accent: "primary",
      },
      {
        id: "hardware-diagnostics",
        text: "Hardware diagnostics, peripheral setup, and basic preventive maintenance.",
        icon: "wrench",
        accent: "primary",
      },
      {
        id: "network-checks",
        text: "Local network connectivity checks, LAN cabling, and Wi-Fi troubleshooting.",
        icon: "network",
        accent: "secondary",
      },
      {
        id: "email-access",
        text: "Email client configuration, user account assistance, and basic access support.",
        icon: "mail",
        accent: "secondary",
      },
      {
        id: "documentation-escalation",
        text: "Issue documentation, escalation coordination, and IT asset tracking.",
        icon: "clipboard-list",
        accent: "secondary",
      },
    ],
  },
] as const;

export const PRACTICAL_WORK_AREAS: readonly PracticalWorkArea[] = [
  {
    id: "workstation-os",
    title: "Workstation & OS Readiness",
    description:
      "Preparing laptops and desktops with clean OS installs, required software, and user account access.",
    icon: "laptop",
    accent: "primary",
  },
  {
    id: "hardware-peripherals",
    title: "Hardware & Peripherals",
    description:
      "Diagnosing hardware faults, setting up printers and peripherals, and performing preventive checks.",
    icon: "cpu",
    accent: "primary",
  },
  {
    id: "local-networking",
    title: "Local Network Troubleshooting",
    description:
      "Checking LAN cabling, verifying IP/DNS connectivity, and resolving office Wi-Fi issues.",
    icon: "router",
    accent: "secondary",
  },
  {
    id: "support-documentation",
    title: "Support & Documentation",
    description:
      "Logging technical issues clearly, tracking IT assets, and escalating complex faults when needed.",
    icon: "file-text",
    accent: "secondary",
  },
] as const;

export const NEXT_FOCUS_TAGS: readonly CareerFocusTag[] = [
  { label: "Linux Administration", accent: "primary" },
  { label: "IT Infrastructure", accent: "primary" },
  { label: "Server Management", accent: "secondary" },
  { label: "Virtualization", accent: "secondary" },
] as const;
