import { Router, Server, Terminal, Video } from "lucide-react";

interface TopologyNode {
  id: "server" | "network" | "surveillance";
  title: string;
  stack: string;
  badge: string;
  badgeTone: "primary" | "secondary" | "neutral";
}

const TOPOLOGY_NODES: readonly TopologyNode[] = [
  {
    id: "server",
    title: "Linux Web & File Server",
    stack: "Nginx · Samba · NFSv4",
    badge: "systemd",
    badgeTone: "primary",
  },
  {
    id: "network",
    title: "Virtualization & Switching",
    stack: "Proxmox VE · 802.1Q · Firewall",
    badge: "KVM/LXC",
    badgeTone: "secondary",
  },
  {
    id: "surveillance",
    title: "CCTV & NVR Surveillance",
    stack: "IP Cameras · PoE · RTSP",
    badge: "VLAN 30",
    badgeTone: "neutral",
  },
] as const;

const BADGE_CLASSES: Record<TopologyNode["badgeTone"], string> = {
  primary: "bg-primary-container text-on-primary-container",
  secondary: "bg-secondary-container text-on-secondary-container",
  neutral: "border border-outline bg-surface text-on-surface-variant",
};

function NodeIcon({ id }: { id: TopologyNode["id"] }) {
  const iconClass = "h-[18px] w-[18px] shrink-0 stroke-[1.75]";
  switch (id) {
    case "server":
      return <Server className={`${iconClass} text-primary`} aria-hidden="true" />;
    case "network":
      return <Router className={`${iconClass} text-secondary`} aria-hidden="true" />;
    case "surveillance":
      return <Video className={`${iconClass} text-primary`} aria-hidden="true" />;
  }
}

export default function TopologyMonitor() {
  return (
    <div
      role="region"
      className="overflow-hidden rounded-lg border border-outline bg-surface-container shadow-[0_0_0_1px_rgba(29,41,59,0.2)]"
      aria-label="Infrastructure lab topology overview"
    >
      {/* Console Title Bar */}
      <div className="flex items-center justify-between gap-gutter-sm border-b border-outline bg-surface-container-high px-gutter-md py-3">
        <div className="flex min-w-0 items-center gap-gutter-sm">
          <Terminal
            className="h-4 w-4 shrink-0 text-primary stroke-[1.75]"
            aria-hidden="true"
          />
          <span className="truncate font-label text-label-sm text-on-surface-variant">
            infra-lab // topology-monitor
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-label text-label-sm text-success">
          <span
            className="h-1.5 w-1.5 rounded-full bg-success motion-safe:animate-pulse"
            aria-hidden="true"
          />
          ONLINE
        </span>
      </div>

      {/* Visual Body */}
      <div className="space-y-gutter-md bg-surface p-gutter-md sm:p-gutter-lg">
        <div className="space-y-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-primary">
              Infrastructure Nodes
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">
              VLAN 10 / 20 / 30
            </span>
          </div>

          <ul className="grid grid-cols-1 gap-gutter-sm">
            {TOPOLOGY_NODES.map((node) => (
              <li
                key={node.id}
                className="flex flex-wrap items-center justify-between gap-gutter-sm rounded border border-outline bg-surface-container p-3 transition-colors duration-[var(--duration-state-change)] ease-out hover:border-outline-variant hover:bg-surface-container-high"
              >
                <div className="flex min-w-0 items-center gap-gutter-sm">
                  <NodeIcon id={node.id} />
                  <div className="min-w-0">
                    <p className="font-title text-title-md leading-tight text-on-surface">
                      {node.title}
                    </p>
                    <p className="font-label text-label-sm text-on-surface-variant">
                      {node.stack}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-sm px-2 py-0.5 font-label text-label-sm ${BADGE_CLASSES[node.badgeTone]}`}
                >
                  {node.badge}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Status Readout */}
        <div className="space-y-1 rounded border border-outline bg-surface-container p-gutter-md font-label text-label-sm">
          <p className="break-words text-on-surface">
            <span className="text-primary" aria-hidden="true">
              $
            </span>{" "}
            systemctl status nginx smbd nfs-server
          </p>
          <p className="text-success">
            ● active (running) — all core lab services verified
          </p>
          <p className="text-on-surface-variant">
            env: Ubuntu Server / Debian · Proxmox VE · Cisco/MikroTik
          </p>
        </div>
      </div>
    </div>
  );
}
