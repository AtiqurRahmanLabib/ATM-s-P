import type { CaseStudyDetail } from "@/types/projects";

export const CASE_STUDIES: Readonly<Record<string, CaseStudyDetail>> = {
  "linux-web-server-wordpress-hosting": {
    slug: "linux-web-server-wordpress-hosting",
    categoryEyebrow: "LINUX & SERVERS",
    badges: [
      "Ubuntu / Debian",
      "Nginx / Apache",
      "PHP",
      "MariaDB / MySQL",
      "WordPress",
      "UFW Firewall",
    ],
    overview:
      "This lab focused on setting up a complete Linux web hosting stack from a base server installation to a functioning WordPress site. The goal was to practice web server configuration, PHP runtime integration, relational database administration, and host-level firewall management in a controlled environment.",
    objectives: [
      "Provision a Linux web server with Nginx or Apache and PHP support.",
      "Create an isolated MariaDB/MySQL database and dedicated user for WordPress.",
      "Configure virtual hosts, directory permissions, and UFW firewall rules.",
    ],
    technologies: [
      {
        icon: "terminal",
        name: "Ubuntu / Debian Linux",
        role: "Base server operating system",
      },
      {
        icon: "globe",
        name: "Nginx / Apache",
        role: "HTTP web server & virtual hosts",
      },
      {
        icon: "file-text",
        name: "PHP",
        role: "Server-side runtime & extensions",
      },
      {
        icon: "database",
        name: "MariaDB / MySQL",
        role: "WordPress relational database",
      },
      {
        icon: "server",
        name: "WordPress",
        role: "Content management platform",
      },
      {
        icon: "network",
        name: "UFW Firewall",
        role: "Port & access control rules",
      },
    ],
    responsibilities: [
      "Installed and configured the web server, PHP modules, and MariaDB/MySQL service.",
      "Set up virtual host configuration files and web root ownership/permissions.",
      "Applied UFW firewall policies to allow required HTTP/HTTPS and SSH traffic.",
    ],
    workflow: [
      {
        title: "Base System & Web Stack Installation",
        description:
          "Updated system packages and installed Nginx/Apache, PHP-FPM/modules, and MariaDB/MySQL.",
      },
      {
        title: "Database & User Provisioning",
        description:
          "Created a dedicated WordPress database and granted least-privilege access to a local service user.",
      },
      {
        title: "Virtual Host & WordPress Deployment",
        description:
          "Configured virtual host server blocks, file permissions, and completed wp-config setup.",
      },
      {
        title: "Firewall & Service Verification",
        description:
          "Enabled UFW rules for web traffic and verified service health with systemctl.",
      },
    ],
    features: [
      {
        title: "Virtual Host Routing",
        description:
          "Clean site configuration supporting domain-based HTTP serving.",
      },
      {
        title: "Isolated Database",
        description:
          "Dedicated MariaDB/MySQL schema and scoped user credentials.",
      },
      {
        title: "File Permissions",
        description:
          "Proper web-root ownership and directory permission boundaries.",
      },
      {
        title: "UFW Port Filtering",
        description:
          "Host firewall restricted to essential web and SSH ports.",
      },
    ],
    gallery: [
      {
        title: "Virtual Host & Web Server Configuration Placeholder",
        caption:
          "Placeholder for server configuration and virtual host verification screenshot.",
        thumb: "Web Server & Virtual Host",
      },
      {
        title: "MariaDB & WordPress Setup Placeholder",
        caption:
          "Placeholder for database provisioning and WordPress installation screenshot.",
        thumb: "MariaDB & WordPress Setup",
      },
      {
        title: "UFW Firewall Status Placeholder",
        caption:
          "Placeholder for UFW firewall rules and active service status screenshot.",
        thumb: "UFW Firewall Status",
      },
    ],
    learnings: [
      {
        label: "SERVICE INTEGRATION",
        text: "Understanding how Nginx/Apache, PHP, and MariaDB/MySQL interact as a unified Linux web stack.",
      },
      {
        label: "ACCESS & PERMISSIONS",
        text: "Managing Linux file ownership alongside database user privileges to avoid runtime permission errors.",
      },
      {
        label: "FIREWALL HYGIENE",
        text: "Applying UFW rules to expose only required HTTP/HTTPS and administrative ports.",
      },
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  "samba-nfs-file-sharing": {
    slug: "samba-nfs-file-sharing",
    categoryEyebrow: "LINUX & SERVERS // NETWORKING",
    badges: ["Samba (SMB)", "NFSv4", "Linux Permissions", "systemd"],
    overview:
      "This lab demonstrated centralized network storage on a Linux server supporting both Windows and Linux client workstations. It focused on configuring Samba (SMB) and NFS exports with consistent directory ownership and group-based access control.",
    objectives: [
      "Deploy a Linux file server supporting both SMB and NFS protocols.",
      "Enforce user and group-based directory permissions across shared folders.",
      "Verify persistent client mounting and read/write access on Windows and Linux.",
    ],
    technologies: [
      {
        icon: "folder-sync",
        name: "Samba (SMB)",
        role: "Cross-platform Windows file sharing",
      },
      {
        icon: "hard-drive",
        name: "NFSv4",
        role: "Native Linux network file exports",
      },
      {
        icon: "terminal",
        name: "Linux Permissions",
        role: "User/group ACLs and ownership",
      },
      {
        icon: "server",
        name: "systemd",
        role: "Service management and persistence",
      },
    ],
    responsibilities: [
      "Configured smb.conf share definitions and /etc/exports for NFS clients.",
      "Created shared Linux groups, Samba user accounts, and directory permissions.",
      "Tested client connectivity and mount persistence across reboots.",
    ],
    workflow: [
      {
        title: "Storage Directory & Group Setup",
        description:
          "Created shared directory paths and assigned group ownership and SGID permissions.",
      },
      {
        title: "Samba Share Configuration",
        description:
          "Installed Samba, defined share blocks in smb.conf, and added Samba user credentials.",
      },
      {
        title: "NFS Export Configuration",
        description:
          "Configured /etc/exports with subnet access rules and exported directories.",
      },
      {
        title: "Client Mount Verification",
        description:
          "Tested SMB access from Windows and NFS mounts from Linux clients.",
      },
    ],
    features: [
      {
        title: "Cross-Platform Shares",
        description:
          "Seamless file access for both Windows and Linux workstations.",
      },
      {
        title: "Group-Based ACLs",
        description:
          "Controlled read/write access mapped to Linux user groups.",
      },
      {
        title: "Persistent Exports",
        description: "Services managed via systemd for automatic startup.",
      },
      {
        title: "Isolated Access",
        description:
          "Subnet-restricted NFS exports and authenticated SMB shares.",
      },
    ],
    gallery: [
      {
        title: "Samba smb.conf Configuration Placeholder",
        caption:
          "Placeholder for Samba share definition and testparm verification screenshot.",
        thumb: "Samba Configuration",
      },
      {
        title: "NFS Exports & Client Mount Placeholder",
        caption:
          "Placeholder for /etc/exports and Linux client mount verification screenshot.",
        thumb: "NFS Exports & Mount",
      },
      {
        title: "Windows Network Share Access Placeholder",
        caption:
          "Placeholder for Windows SMB share mapping and permission test screenshot.",
        thumb: "Windows SMB Access",
      },
    ],
    learnings: [
      {
        label: "PROTOCOL SELECTION",
        text: "Knowing when to use Samba (SMB) for Windows clients versus NFS for Linux-to-Linux sharing.",
      },
      {
        label: "PERMISSION ALIGNMENT",
        text: "Aligning filesystem chmod/chown permissions with Samba and NFS export rules.",
      },
      {
        label: "TROUBLESHOOTING",
        text: "Diagnosing mount, firewall, and authentication issues using service logs.",
      },
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  "virtualization-networking-lab": {
    slug: "virtualization-networking-lab",
    categoryEyebrow: "VIRTUALIZATION & NETWORKING",
    badges: ["Proxmox VE", "KVM / LXC", "VLANs", "DNS / DHCP"],
    overview:
      "This lab simulated a multi-guest infrastructure environment using virtualization and virtual networking. The objective was to practice provisioning virtual machines and containers, segmenting traffic across virtual bridges, and managing core network services.",
    objectives: [
      "Deploy KVM virtual machines and lightweight LXC containers on a hypervisor host.",
      "Segment guest workloads across isolated virtual network bridges and VLANs.",
      "Configure internal DNS/DHCP services and practice VM snapshot backups.",
    ],
    technologies: [
      {
        icon: "boxes",
        name: "Proxmox VE",
        role: "Type-1 hypervisor management",
      },
      {
        icon: "server",
        name: "KVM / LXC",
        role: "Full VMs and Linux containers",
      },
      {
        icon: "network",
        name: "VLANs & Bridges",
        role: "Virtual network segmentation",
      },
      {
        icon: "router",
        name: "DNS / DHCP",
        role: "Internal name resolution & IP assignment",
      },
    ],
    responsibilities: [
      "Provisioned KVM virtual machines and LXC containers with allocated CPU/RAM/storage.",
      "Configured virtual network bridges and subnet isolation for lab guests.",
      "Created and tested VM snapshots before configuration changes.",
    ],
    workflow: [
      {
        title: "Hypervisor & Storage Setup",
        description:
          "Prepared host storage pools and ISO/container templates for guest deployment.",
      },
      {
        title: "Virtual Bridge & VLAN Configuration",
        description:
          "Set up Linux bridges and VLAN tagging for segmented lab networks.",
      },
      {
        title: "VM & Container Provisioning",
        description:
          "Deployed Linux guests and configured internal DNS and DHCP addressing.",
      },
      {
        title: "Snapshot & Connectivity Testing",
        description:
          "Verified inter-VM routing and tested snapshot creation and rollback.",
      },
    ],
    features: [
      {
        title: "KVM & LXC Guests",
        description:
          "Mixed virtual machines and containers for efficient resource use.",
      },
      {
        title: "Network Segmentation",
        description: "Isolated subnets using virtual bridges and VLANs.",
      },
      {
        title: "Core Lab Services",
        description:
          "Internal DNS and DHCP for predictable host addressing.",
      },
      {
        title: "Snapshot Recovery",
        description:
          "Point-in-time snapshots for safe lab experimentation.",
      },
    ],
    gallery: [
      {
        title: "Hypervisor Resource & Guest Overview Placeholder",
        caption:
          "Placeholder for Proxmox VE node summary and running VM/LXC list screenshot.",
        thumb: "Hypervisor Overview",
      },
      {
        title: "Virtual Bridge & VLAN Topology Placeholder",
        caption:
          "Placeholder for network bridge and VLAN configuration screenshot.",
        thumb: "Virtual Networking",
      },
      {
        title: "VM Snapshot & Console Placeholder",
        caption:
          "Placeholder for guest console and snapshot backup verification screenshot.",
        thumb: "Snapshots & Console",
      },
    ],
    learnings: [
      {
        label: "WORKLOAD ISOLATION",
        text: "Separating services into dedicated VMs and containers with controlled network paths.",
      },
      {
        label: "VIRTUAL NETWORKING",
        text: "Understanding how Linux bridges and VLANs connect virtual guests to physical or isolated subnets.",
      },
      {
        label: "SAFE CHANGE WORKFLOW",
        text: "Using snapshots before system updates or configuration changes to enable quick recovery.",
      },
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  "cctv-nvr-lab": {
    slug: "cctv-nvr-lab",
    categoryEyebrow: "IT INFRASTRUCTURE",
    badges: [
      "CCTV / IP Cameras",
      "NVR Configuration",
      "PoE Switching",
      "Static IP",
    ],
    overview:
      "This infrastructure lab focused on physical and network setup for an IP surveillance system. It covered powering IP cameras via Power over Ethernet (PoE), assigning static IP addresses, pairing streams with an NVR, and verifying storage recording.",
    objectives: [
      "Connect IP cameras to a PoE switch and NVR on a dedicated local network.",
      "Assign static IP addresses to cameras and the NVR for reliable stream discovery.",
      "Configure recording schedules, storage retention, and local monitoring.",
    ],
    technologies: [
      {
        icon: "video",
        name: "IP Cameras",
        role: "Networked surveillance endpoints",
      },
      {
        icon: "router",
        name: "PoE Switch",
        role: "Ethernet data & power delivery",
      },
      {
        icon: "hard-drive",
        name: "NVR Configuration",
        role: "Video recording & channel management",
      },
      {
        icon: "network",
        name: "Static IP Addressing",
        role: "Predictable LAN device addressing",
      },
    ],
    responsibilities: [
      "Connected IP cameras, PoE switch, and NVR over structured Ethernet cabling.",
      "Assigned static IP addresses and subnet settings to each camera channel.",
      "Configured NVR recording schedules and verified live and playback feeds.",
    ],
    workflow: [
      {
        title: "Physical PoE & Cabling Setup",
        description:
          "Connected IP cameras to PoE switch ports and linked the switch to the NVR.",
      },
      {
        title: "Static IP Assignment",
        description:
          "Assigned non-conflicting static IPs within the surveillance subnet.",
      },
      {
        title: "NVR Channel & Storage Setup",
        description:
          "Added camera streams to the NVR, initialized storage, and set recording schedules.",
      },
      {
        title: "Live View & Playback Check",
        description:
          "Verified continuous and motion-based recording playback on the local monitor.",
      },
    ],
    features: [
      {
        title: "PoE Power Delivery",
        description:
          "Single-cable power and data delivery from the PoE switch to cameras.",
      },
      {
        title: "Static LAN Addressing",
        description:
          "Fixed IP assignments preventing stream drops after reboots.",
      },
      {
        title: "Recording Schedules",
        description:
          "Configured storage retention and continuous/event recording modes.",
      },
      {
        title: "Local Monitoring",
        description: "Multi-channel live view and playback verification.",
      },
    ],
    gallery: [
      {
        title: "PoE Switch & Cabling Topology Placeholder",
        caption:
          "Placeholder for PoE switch port status and camera link diagram.",
        thumb: "PoE Switch & Links",
      },
      {
        title: "NVR Channel & Static IP List Placeholder",
        caption:
          "Placeholder for NVR camera channel registration and IP table screenshot.",
        thumb: "NVR Channel Setup",
      },
      {
        title: "Recording Schedule & Playback Placeholder",
        caption:
          "Placeholder for NVR recording schedule and playback verification screenshot.",
        thumb: "Playback & Schedule",
      },
    ],
    learnings: [
      {
        label: "PHYSICAL-TO-NETWORK LAYER",
        text: "Troubleshooting both PoE power/cabling links and IP/subnet configuration in hardware setups.",
      },
      {
        label: "ADDRESS STABILITY",
        text: "Why static IP addressing is essential for NVR-to-camera stream reliability.",
      },
      {
        label: "STORAGE PLANNING",
        text: "Balancing recording schedules and retention settings against available NVR disk capacity.",
      },
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
};
