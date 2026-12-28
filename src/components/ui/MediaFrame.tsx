import Image from "next/image";
import { User } from "lucide-react";
import { cn } from "@/lib/cn";

interface MediaFrameProps {
  src?: string | null;
  alt: string;
  aspect?: "portrait" | "video" | "wide";
  placeholderTitle?: string;
  placeholderLabel: string;
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<MediaFrameProps["aspect"]>, string> = {
  portrait: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[16/9]",
};

export default function MediaFrame({
  src,
  alt,
  aspect = "portrait",
  placeholderTitle,
  placeholderLabel,
  className,
}: MediaFrameProps) {
  if (src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border border-outline bg-surface-container",
          ASPECT_CLASSES[aspect],
          className,
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-outline bg-surface-container p-gutter-lg text-center transition-colors duration-[var(--duration-state-change)] ease-out hover:border-outline-variant",
        ASPECT_CLASSES[aspect],
        className,
      )}
      role="img"
      aria-label={alt}
    >
      <div className="mb-gutter-md flex h-20 w-20 items-center justify-center rounded-full border border-outline bg-surface text-primary">
        <User className="h-9 w-9 stroke-[1.75]" aria-hidden="true" />
      </div>
      {placeholderTitle && (
        <span className="font-label text-label-md text-on-surface">
          {placeholderTitle}
        </span>
      )}
      <span className="mt-1 font-label text-label-sm text-on-surface-variant">
        {placeholderLabel}
      </span>
    </div>
  );
}
