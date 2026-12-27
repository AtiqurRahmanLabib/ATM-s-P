import type {
  FocusArea,
  LearningTrack,
  ProfileField,
  TrainingCourse,
} from "@/types/about";

export const PROFILE_SUMMARY_FIELDS: readonly ProfileField[] = [
  { label: "Full Name", value: "Atikur Rahman" },
  {
    label: "Professional Title",
    value: "IT Support & Junior System Engineer",
  },
  { label: "Location", value: "Dhaka, Bangladesh" },
  {
    label: "Education",
    value: "Diploma in Engineering, Computer Science & Technology",
  },
  { label: "Institution", value: "Infra Polytechnic Institute, Barisal" },
  { label: "Academic Status", value: "Final semester", highlight: true },
] as const;

export const PROFESSIONAL_INTERESTS: readonly FocusArea[] = [
  {
    id: "linux-administration",
    title: "Linux System Administration",
    description:
      "CLI operations, systemd services, user permissions, and shell automation.",
    icon: "terminal",
    accent: "primary",
  },
  {
    id: "it-infrastructure",
    title: "IT Infrastructure",
    description:
      "End-to-end workstation, server, storage, and local network readiness.",
    icon: "network-hub",
    accent: "secondary",
  },
  {
    id: "server-administration",
    title: "Server Administration",
    description:
      "Web stacks, file sharing protocols (Samba/NFS), and service uptime.",
    icon: "server",
    accent: "primary",
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "IP subnetting, VLANs, DNS/DHCP, routing, and connectivity diagnostics.",
    icon: "lan",
    accent: "secondary",
  },
  {
    id: "virtualization",
    title: "Virtualization",
    description:
      "Proxmox VE, KVM virtual machines, LXC containers, and lab snapshots.",
    icon: "boxes",
    accent: "primary",
  },
  {
    id: "technical-support",
    title: "Technical Support",
    description:
      "Hardware diagnostics, OS troubleshooting, and clear user communication.",
    icon: "headphones",
    accent: "secondary",
  },
] as const;

export const COMPLETED_TRAINING_COURSES: readonly TrainingCourse[] = [
  {
    id: "csl-rhcsa",
    provider: "CSL ACADEMY · ONLINE COURSE",
    badge: "Completed Training",
    title: "Red Hat Certified System Administrator (RHCSA)",
    description:
      "Completed online training course covering RHEL administration, storage, permissions, and service management.",
  },
  {
    id: "csl-it-essentials",
    provider: "CSL ACADEMY · ONLINE COURSE",
    badge: "Completed Training",
    title: "IT Essentials",
    description:
      "Completed online training course covering computer hardware, operating systems, networking fundamentals, and troubleshooting.",
  },
] as const;

export const CURRENT_LEARNING_TRACKS: readonly LearningTrack[] = [
  {
    id: "ccna",
    title: "CCNA",
    description: "Enterprise routing, switching, VLANs, and IP services.",
  },
  {
    id: "mikrotik-routeros",
    title: "MikroTik RouterOS",
    description: "Firewall rules, NAT, bandwidth queues, and VPN tunnels.",
  },
  {
    id: "proxmox",
    title: "Proxmox",
    description: "Cluster management, ZFS storage, and VM/LXC backups.",
  },
  {
    id: "ansible",
    title: "Red Hat Service Automation with Ansible",
    description:
      "Playbooks, inventory management, and configuration automation.",
  },
] as const;
