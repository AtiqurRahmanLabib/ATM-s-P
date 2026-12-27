import type { Project, ProjectFilterOption } from "@/types/projects";

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
  { value: "all", label: "All Projects" },
  { value: "linux-servers", label: "Linux & Servers" },
  { value: "networking", label: "Networking" },
  { value: "virtualization", label: "Virtualization" },
  { value: "it-infrastructure", label: "IT Infrastructure" },
] as const;

export const PROJECTS: readonly Project[] = [
  {
    slug: "linux-web-server-wordpress-hosting",
    codeLabel: "LAB_01 // WEB_STACK",
    shortLabel: "Web Server & WP",
    categoryLabel: "Linux & Servers",
    title: "Linux Web Server & WordPress Hosting",
    summary:
      "Configured a hardened Linux web server with Nginx/Apache, PHP-FPM, MariaDB, virtual hosts, and SSL/TLS to host WordPress reliably.",
    fullDescription:
      "Configured a Linux server environment to host WordPress websites using Nginx/Apache, PHP, and MariaDB/MySQL, including virtual hosts, database permissions, and UFW firewall rules.",
    placeholderLabel: "SCREENSHOT PLACEHOLDER · LEMP / LAMP STACK",
    screenshotSrc: null,
    icon: "globe",
    accent: "primary",
    categories: ["linux-servers", "it-infrastructure"],
    technologies: ["Ubuntu Server", "Nginx / Apache", "MariaDB", "WordPress"],
    detailedTechnologies: [
      "Ubuntu / Debian",
      "Nginx / Apache",
      "MariaDB",
      "WordPress",
      "UFW",
    ],
    metaLeft: "HOST: ubuntu-web-01",
    metaRight: "PORTS: 80 / 443",
    diagramNodes: [
      { label: "Nginx / Apache", icon: "globe", accent: "primary" },
      {
        label: "WordPress + PHP",
        icon: "file-text",
        accent: "primary",
        highlighted: true,
      },
      { label: "MariaDB / MySQL", icon: "database", accent: "secondary" },
    ],
    featured: true,
  },
  {
    slug: "samba-nfs-file-sharing",
    codeLabel: "LAB_02 // FILE_SERVICES",
    shortLabel: "Samba & NFS",
    categoryLabel: "Linux & Servers",
    title: "Samba & NFS File Sharing",
    summary:
      "Implemented centralized network file sharing across Windows and Linux clients using Samba SMB shares, NFSv4 exports, and role-based permissions.",
    fullDescription:
      "Built centralized network file sharing on Linux for mixed Windows and Linux clients using Samba (SMB) shares, NFS exports, and user/group directory permissions.",
    placeholderLabel: "SCREENSHOT PLACEHOLDER · SAMBA & NFS STORAGE",
    screenshotSrc: null,
    icon: "folder-sync",
    accent: "secondary",
    categories: ["linux-servers", "networking", "it-infrastructure"],
    technologies: ["Samba (SMB)", "NFSv4", "Linux ACLs"],
    detailedTechnologies: [
      "Samba (SMB)",
      "NFSv4",
      "Linux Permissions",
      "systemd",
    ],
    metaLeft: "PROTOCOLS: SMB / NFS",
    metaRight: "ACCESS: Group ACLs",
    diagramNodes: [
      { label: "Windows (SMB)", icon: "laptop", accent: "secondary" },
      {
        label: "Samba / NFS",
        icon: "folder-sync",
        accent: "secondary",
        highlighted: true,
      },
      { label: "Linux (NFSv4)", icon: "terminal", accent: "primary" },
    ],
    featured: true,
  },
  {
    slug: "virtualization-networking-lab",
    codeLabel: "LAB_03 // VIRTUAL_TOPOLOGY",
    shortLabel: "Virtualization Lab",
    categoryLabel: "Virtualization & Networking",
    title: "Virtualization & Networking Lab",
    summary:
      "Built a virtualized infrastructure lab with isolated subnets, DHCP/DNS services, and multi-VM/container topologies for testing server roles.",
    fullDescription:
      "Designed a virtualized lab environment to deploy KVM virtual machines and LXC containers across segmented subnets with internal DNS, DHCP, and snapshot backups.",
    placeholderLabel: "SCREENSHOT PLACEHOLDER · PROXMOX & VLAN LAB",
    screenshotSrc: null,
    icon: "network",
    accent: "primary",
    categories: ["virtualization", "networking"],
    technologies: ["Proxmox VE", "VLANs", "DNS / DHCP"],
    detailedTechnologies: ["Proxmox VE", "KVM / LXC", "VLANs", "DNS / DHCP"],
    metaLeft: "SUBNETS: Isolated VLANs",
    metaRight: "SERVICES: DNS / DHCP",
    diagramNodes: [
      {
        label: "Proxmox VE",
        icon: "boxes",
        accent: "primary",
        highlighted: true,
      },
      { label: "VLAN Bridges", icon: "network", accent: "secondary" },
      { label: "KVM & LXC VMs", icon: "server", accent: "primary" },
    ],
    featured: true,
  },
  {
    slug: "cctv-nvr-lab",
    codeLabel: "LAB_04 // SURVEILLANCE",
    shortLabel: "CCTV & NVR Lab",
    categoryLabel: "IT Infrastructure",
    title: "CCTV & NVR Lab",
    summary:
      "Configured IP camera addressing, PoE switch connectivity, NVR storage retention schedules, and local/remote monitoring access.",
    fullDescription:
      "Set up IP surveillance cameras connected over a PoE switch to a Network Video Recorder (NVR), configuring static IP addressing, recording schedules, and local monitoring.",
    placeholderLabel: "SCREENSHOT PLACEHOLDER · CCTV & NVR TOPOLOGY",
    screenshotSrc: null,
    icon: "video",
    accent: "secondary",
    categories: ["it-infrastructure", "networking"],
    technologies: ["NVR Setup", "IP Cameras", "PoE Networking"],
    detailedTechnologies: [
      "CCTV / IP Cameras",
      "NVR Configuration",
      "PoE Switching",
      "Static IP",
    ],
    metaLeft: "LINK: PoE Ethernet",
    metaRight: "STREAM: RTSP / LAN",
    diagramNodes: [
      { label: "IP Cameras", icon: "video", accent: "secondary" },
      {
        label: "PoE Switch",
        icon: "router",
        accent: "secondary",
        highlighted: true,
      },
      { label: "NVR Storage", icon: "hard-drive", accent: "primary" },
    ],
    featured: true,
  },
] as const;

export const FEATURED_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => project.featured,
);
