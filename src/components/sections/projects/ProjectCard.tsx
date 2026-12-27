import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderSync, Globe, Network, Video } from "lucide-react";
import Badge from "@/components/ui/Badge";
import type {
  Project,
  ProjectAccentTone,
  ProjectIconName,
} from "@/types/projects";

interface ProjectCardProps {
  project: Project;
}

const ACCENT_ICON_CLASSES: Record<ProjectAccentTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

function ProjectPreviewIcon({
  name,
  accent,
}: {
  name: ProjectIconName;
  accent: ProjectAccentTone;
}) {
  const iconClass = `mb-gutter-sm h-9 w-9 stroke-[1.75] ${ACCENT_ICON_CLASSES[accent]}`;
  switch (name) {
    case "globe":
      return <Globe className={iconClass} aria-hidden="true" />;
    case "folder-sync":
      return <FolderSync className={iconClass} aria-hidden="true" />;
    case "network":
      return <Network className={iconClass} aria-hidden="true" />;
    case "video":
      return <Video className={iconClass} aria-hidden="true" />;
  }
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-outline bg-surface-container transition-colors duration-[var(--duration-state-change)] ease-out hover:border-primary">
      {/* Preview Image / Placeholder Frame */}
      <div className="relative aspect-video overflow-hidden border-b border-outline bg-surface">
        {project.screenshotSrc ? (
          <Image
            src={project.screenshotSrc}
            alt={`${project.title} preview screenshot`}
            fill
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center p-gutter-lg text-center"
            role="img"
            aria-label={`${project.title} screenshot placeholder`}
          >
            <ProjectPreviewIcon name={project.icon} accent={project.accent} />
            <span className="font-label text-label-sm text-on-surface-variant">
              {project.placeholderLabel}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-gutter-lg">
        <h3 className="mb-gutter-sm font-title text-title-lg text-on-surface">
          {project.title}
        </h3>
        <p className="mb-gutter-md flex-1 text-body-md text-on-surface-variant">
          {project.summary}
        </p>

        <ul
          aria-label={`${project.title} technologies`}
          className="mb-gutter-lg flex flex-wrap gap-gutter-sm"
        >
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge variant="neutral">{tech}</Badge>
            </li>
          ))}
        </ul>

        <div className="border-t border-outline pt-gutter-md">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[36px] items-center gap-gutter-xs rounded-sm font-body text-label-lg font-medium text-primary transition-colors duration-[var(--duration-state-change)] ease-out hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container"
          >
            <span>View Details</span>
            <ArrowRight
              className="h-[18px] w-[18px] stroke-[1.75] transition-transform duration-[var(--duration-state-change)] ease-out group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
