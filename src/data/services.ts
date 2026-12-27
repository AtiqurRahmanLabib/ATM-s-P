import type {
  FullServiceItem,
  PreferredArea,
  ServiceItem,
  WorkProcessStep,
} from "@/types/services";

export const HOME_SERVICES: readonly ServiceItem[] = [
  {
    id: "it-support",
    title: "IT Support",
    description:
      "Tier 1–2 user assistance, OS setup, and daily incident resolution.",
    icon: "headphones",
    accent: "primary",
  },
  {
    id: "linux-administration",
    title: "Linux Administration",
    description:
      "User management, systemd services, firewall rules, and shell tasks.",
    icon: "terminal",
    accent: "primary",
  },
  {
    id: "server-setup",
    title: "Server Setup",
    description:
      "Web hosting stacks, Samba/NFS file shares, and database setup.",
    icon: "server",
    accent: "secondary",
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "LAN/VLAN configuration, DNS/DHCP, and connectivity diagnostics.",
    icon: "network",
    accent: "secondary",
  },
  {
    id: "virtualization",
    title: "Virtualization",
    description:
      "Proxmox VE, KVM/LXC provisioning, and isolated lab testing.",
    icon: "boxes",
    accent: "primary",
  },
  {
    id: "cctv-nvr",
    title: "CCTV/NVR",
    description:
      "IP camera setup, PoE switching, and NVR storage configuration.",
    icon: "video",
    accent: "secondary",
  },
  {
    id: "hardware-support",
    title: "Hardware Support",
    description:
      "Desktop/laptop diagnostics, component upgrades, peripheral setup, and preventive workstation maintenance.",
    icon: "wrench",
    accent: "primary",
    wide: true,
  },
] as const;

export const FULL_SERVICES: readonly FullServiceItem[] = [
  {
    id: "it-support-troubleshooting",
    category: "END-USER & DESKTOP",
    title: "IT Support & Troubleshooting",
    description:
      "Day-to-day desktop, software, peripheral, and connectivity troubleshooting for workstations and office environments.",
    icon: "headphones",
    accent: "primary",
    tags: ["Windows / Linux", "Drivers & Printers", "Mail & Office Tools"],
  },
  {
    id: "windows-install-config",
    category: "OS DEPLOYMENT",
    title: "Windows Installation & Configuration",
    description:
      "Clean Windows OS installation, disk partitioning, driver setup, user account configuration, and essential software provisioning.",
    icon: "laptop",
    accent: "secondary",
    tags: ["Windows 10 / 11", "Disk Partitioning", "System Drivers"],
  },
  {
    id: "linux-install-config",
    category: "LINUX WORKSTATIONS",
    title: "Linux Installation & Configuration",
    description:
      "Installation and initial configuration of Linux distributions including package management, users, groups, and shell environments.",
    icon: "terminal",
    accent: "primary",
    tags: ["Ubuntu / Debian", "RHEL / Rocky / Alma", "APT / DNF"],
  },
  {
    id: "linux-server-admin",
    category: "SYSTEM ADMINISTRATION",
    title: "Linux Server Setup & Administration",
    description:
      "Server provisioning, SSH access setup, systemd service management, storage/LVM basics, cron scheduling, and UFW firewall rules.",
    icon: "server",
    accent: "primary",
    tags: ["SSH", "systemd", "UFW / firewalld", "LVM"],
  },
  {
    id: "apache-wordpress-hosting",
    category: "WEB HOSTING STACK",
    title: "Apache Web Server & WordPress Hosting",
    description:
      "Setting up Apache or Nginx virtual hosts, PHP runtime modules, MariaDB/MySQL databases, and WordPress site deployments on Linux.",
    icon: "globe",
    accent: "primary",
    tags: ["Apache / Nginx", "PHP", "MariaDB / MySQL", "WordPress"],
  },
  {
    id: "samba-nfs-file-sharing",
    category: "FILE SERVICES",
    title: "Samba & NFS File Sharing",
    description:
      "Configuring centralized file shares on Linux for Windows and Linux clients with user and group permission controls.",
    icon: "folder-sync",
    accent: "secondary",
    tags: ["Samba (SMB)", "NFS", "Linux Permissions"],
  },
  {
    id: "network-setup-config",
    category: "LAN & CONNECTIVITY",
    title: "Network Setup & Configuration",
    description:
      "Local area network setup, static IP addressing, router and switch configuration, DNS/DHCP basics, and connectivity diagnostics.",
    icon: "network",
    accent: "primary",
    tags: ["TCP/IP", "DNS / DHCP", "LAN Switching"],
  },
  {
    id: "vm-setup-management",
    category: "VIRTUALIZATION",
    title: "Virtual Machine Setup & Management",
    description:
      "Creating and managing virtual machines and containers for testing, isolated lab networks, and snapshot-based recovery.",
    icon: "boxes",
    accent: "primary",
    tags: ["VMware / VirtualBox", "KVM / LXC", "Proxmox"],
  },
  {
    id: "cctv-nvr-setup",
    category: "SURVEILLANCE",
    title: "CCTV & NVR Setup",
    description:
      "Installing IP cameras over PoE switches, assigning static IP addresses, configuring NVR channels, and setting recording schedules.",
    icon: "video",
    accent: "secondary",
    tags: ["IP Cameras", "NVR", "PoE Switch"],
  },
  {
    id: "hardware-install-troubleshooting",
    category: "HARDWARE",
    title: "Computer Hardware Installation & Troubleshooting",
    description:
      "Desktop assembly, RAM and SSD/HDD upgrades, BIOS/UEFI checks, and diagnosing common hardware faults.",
    icon: "cpu",
    accent: "primary",
    tags: ["PC Assembly", "RAM / SSD Upgrades", "BIOS / UEFI"],
  },
] as const;

export const PREFERRED_TECHNICAL_AREAS: readonly PreferredArea[] = [
  {
    id: "linux-admin",
    title: "Linux Administration",
    description:
      "User management, permissions, systemd services, and shell administration.",
    icon: "terminal",
    accent: "primary",
    highlighted: true,
  },
  {
    id: "it-infrastructure",
    title: "IT Infrastructure",
    description:
      "Workstations, local networking, hardware, and office connectivity.",
    icon: "share",
    accent: "primary",
  },
  {
    id: "server-admin",
    title: "Server Administration",
    description:
      "Web servers, file sharing services, databases, and host firewalls.",
    icon: "server",
    accent: "secondary",
  },
  {
    id: "virtualization",
    title: "Virtualization",
    description:
      "Virtual machines, containers, virtual bridges, and lab snapshots.",
    icon: "boxes",
    accent: "primary",
  },
] as const;

export const WORK_PROCESS_STEPS: readonly WorkProcessStep[] = [
  {
    title: "Understand the technical requirement",
    description:
      "Clarify the goal, constraints, and scope of the issue or setup request.",
  },
  {
    title: "Assess the environment",
    description:
      "Review the existing OS, hardware, network settings, and service status.",
  },
  {
    title: "Configure or troubleshoot",
    description:
      "Apply clean configuration changes or isolate and resolve the root fault.",
  },
  {
    title: "Verify and document the result",
    description:
      "Test connectivity, permissions, and service health, and record key settings.",
  },
] as const;
