import type {
  FullSkillCategory,
  ProfessionalSkill,
  SkillCategory,
  StudyTrack,
} from "@/types/skills";

export const CORE_SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "operating-systems",
    title: "Operating Systems",
    description:
      "Installation, configuration, and day-to-day administration across desktop and server operating systems.",
    icon: "monitor",
    accent: "primary",
    skills: [
      "Ubuntu / Debian",
      "RHEL / CentOS",
      "Windows 10/11",
      "Windows Server",
    ],
  },
  {
    id: "linux-administration",
    title: "Linux System Administration",
    description:
      "CLI administration, service management, user permissions, firewalling, and task automation.",
    icon: "terminal",
    accent: "primary",
    skills: ["systemd", "SSH & UFW", "Bash / Cron", "Storage & Permissions"],
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "IP addressing, LAN/VLAN segmentation, routing fundamentals, and connectivity diagnostics.",
    icon: "network",
    accent: "secondary",
    skills: [
      "TCP/IP & Subnetting",
      "DNS / DHCP",
      "VLANs",
      "Routing & Switching",
    ],
  },
  {
    id: "server-web-technologies",
    title: "Server & Web Technologies",
    description:
      "Deploying web stacks, reverse proxies, databases, and cross-platform network file shares.",
    icon: "server",
    accent: "primary",
    skills: ["Nginx / Apache", "MySQL / MariaDB", "Samba / NFS", "WordPress"],
  },
  {
    id: "virtualization",
    title: "Virtualization",
    description:
      "Provisioning virtual machines, containers, virtual bridges, and lab snapshots for isolated testing.",
    icon: "boxes",
    accent: "secondary",
    skills: ["Proxmox VE", "KVM / LXC", "VMware / VirtualBox"],
  },
  {
    id: "it-support-hardware",
    title: "IT Support & Hardware",
    description:
      "Workstation setup, hardware diagnostics, peripheral troubleshooting, and surveillance NVR configuration.",
    icon: "wrench",
    accent: "primary",
    skills: ["Hardware Diagnostics", "OS Deployment", "CCTV & NVR"],
  },
] as const;

export const FULL_SKILL_CATEGORIES: readonly FullSkillCategory[] = [
  {
    id: "operating-systems",
    code: "CATEGORY // 01",
    title: "Operating Systems",
    icon: "monitor",
    skills: [
      "Ubuntu",
      "Debian",
      "RHEL / CentOS",
      "Windows 10 / 11",
      "Windows Server",
    ],
  },
  {
    id: "linux-administration",
    code: "CATEGORY // 02",
    title: "Linux System Administration",
    icon: "terminal",
    skills: [
      "Command Line (CLI)",
      "systemd Services",
      "User & Group Permissions",
      "SSH & Key Management",
      "UFW / iptables Firewall",
      "Cron Automation",
      "Storage & File Systems",
    ],
  },
  {
    id: "networking",
    code: "CATEGORY // 03",
    title: "Networking",
    icon: "network",
    skills: [
      "TCP/IP & Subnetting",
      "DNS & DHCP",
      "VLANs (802.1Q)",
      "Routing & Switching",
      "VPN & Remote Access",
      "Network Troubleshooting",
    ],
  },
  {
    id: "server-web-technologies",
    code: "CATEGORY // 04",
    title: "Server & Web Technologies",
    icon: "server",
    skills: [
      "Nginx",
      "Apache HTTP Server",
      "WordPress Hosting",
      "Samba (SMB)",
      "NFS File Sharing",
      "SSL/TLS Basics",
    ],
  },
  {
    id: "virtualization",
    code: "CATEGORY // 05",
    title: "Virtualization",
    icon: "boxes",
    skills: [
      "Proxmox VE",
      "KVM",
      "LXC Containers",
      "VMware",
      "VirtualBox",
      "Snapshots & Backups",
    ],
  },
  {
    id: "it-support-hardware",
    code: "CATEGORY // 06",
    title: "IT Support & Hardware",
    icon: "wrench",
    skills: [
      "Hardware Diagnostics",
      "OS Deployment",
      "End-User Troubleshooting",
      "Peripherals & Printers",
      "Remote Support",
      "CCTV & NVR Setup",
    ],
  },
  {
    id: "database",
    code: "CATEGORY // 07",
    title: "Database",
    icon: "database",
    skills: ["MySQL", "MariaDB"],
  },
  {
    id: "productivity-mail",
    code: "CATEGORY // 08",
    title: "Productivity & Mail Tools",
    icon: "mail",
    skills: [
      "Microsoft Office",
      "LibreOffice",
      "Email Client Setup (IMAP / SMTP)",
      "Documentation & Ticket Logging",
    ],
  },
] as const;

export const ONGOING_STUDY_TRACKS: readonly StudyTrack[] = [
  {
    id: "ccna",
    title: "CCNA",
    description:
      "Routing, switching, VLANs, and enterprise network fundamentals.",
    icon: "router",
  },
  {
    id: "mikrotik-routeros",
    title: "MikroTik RouterOS",
    description:
      "RouterOS firewalling, NAT, queues, and VPN configuration.",
    icon: "shield",
  },
  {
    id: "proxmox",
    title: "Proxmox",
    description:
      "Advanced clustering, storage replication, and backup workflows.",
    icon: "boxes",
  },
  {
    id: "ansible",
    title: "Red Hat Service Automation with Ansible",
    description:
      "Playbooks, inventories, and automated server provisioning.",
    icon: "settings",
  },
] as const;

export const PROFESSIONAL_SKILLS: readonly ProfessionalSkill[] = [
  {
    id: "problem-solving",
    label: "Problem Solving & Root Cause Analysis",
    icon: "search",
  },
  {
    id: "communication",
    label: "Clear Technical Communication",
    icon: "message-square",
  },
  {
    id: "documentation",
    label: "Documentation & SOP Writing",
    icon: "file-text",
  },
  {
    id: "time-management",
    label: "Time Management & Prioritization",
    icon: "clock",
  },
  {
    id: "collaboration",
    label: "Team Collaboration",
    icon: "users",
  },
  {
    id: "self-learning",
    label: "Continuous Self-Learning",
    icon: "book-open",
  },
] as const;
