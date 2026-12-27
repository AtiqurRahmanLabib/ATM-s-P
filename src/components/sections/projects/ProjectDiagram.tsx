import {
  Boxes,
  Database,
  FileText,
  FolderSync,
  Globe,
  HardDrive,
  Laptop,
  Network,
  Router,
  Server,
  Terminal,
  Video,
} from "lucide-react";
import type {
  Project,
  ProjectAccentTone,
  ProjectIconName,
} from "@/types/projects";

export const ACCENT_TEXT: Record<ProjectAccentTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

export const ACCENT_BORDER: Record<ProjectAccentTone, string> = {
  primary: "border-primary",
  secondary: "border-secondary",
};

export function ProjectIcon({
  name,
  className,
}: {
  name: ProjectIconName;
  className: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "file-text":
      return <FileText className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={className} aria-hidden="true" />;
    case "folder-sync":
      return <FolderSync className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "video":
      return <Video className={className} aria-hidden="true" />;
    case "router":
      return <Router className={className} aria-hidden="true" />;
    case "hard-drive":
      return <HardDrive className={className} aria-hidden="true" />;
    default: {
      const _exhaustive: never = name;
      return _exhaustive;
    }
  }
}

interface ProjectDiagramProps {
  project: Pick<
    Project,
    "accent" | "codeLabel" | "diagramNodes" | "metaLeft" | "metaRight"
  >;
}

export default function ProjectDiagram({ project }: ProjectDiagramProps) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
        <span
          className={`font-label text-label-sm ${ACCENT_TEXT[project.accent]}`}
        >
          {project.codeLabel}
        </span>
        <span className="rounded-sm border border-outline bg-surface-container px-2 py-0.5 font-label text-label-sm text-on-surface-variant">
          Screenshot placeholder
        </span>
      </div>

      <div className="my-auto grid grid-cols-3 items-center gap-gutter-xs py-gutter-md sm:gap-gutter-sm">
        {project.diagramNodes.map((node) => (
          <div
            key={node.label}
            className={`min-w-0 rounded border bg-surface-container p-2 text-center sm:p-3 ${
              node.highlighted ? ACCENT_BORDER[node.accent] : "border-outline"
            }`}
          >
            <ProjectIcon
              name={node.icon}
              className={`mx-auto mb-1 h-[22px] w-[22px] stroke-[1.75] ${ACCENT_TEXT[node.accent]}`}
            />
            <span className="block break-words font-label text-label-sm leading-tight text-on-surface">
              {node.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-xs font-label text-label-sm text-on-surface-variant">
        <span>{project.metaLeft}</span>
        <span>{project.metaRight}</span>
      </div>
    </>
  );
}
