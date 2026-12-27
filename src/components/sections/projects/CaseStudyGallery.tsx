"use client";

import { useState } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import type { CaseStudyGallerySlide } from "@/types/projects";

interface CaseStudyGalleryProps {
  slides: readonly CaseStudyGallerySlide[];
  projectTitle: string;
}

export default function CaseStudyGallery({
  slides,
  projectTitle,
}: CaseStudyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  if (!activeSlide) return null;

  const handleThumbKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((index + 1) % slides.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((index - 1 + slides.length) % slides.length);
    }
  };

  return (
    <div className="space-y-gutter-md">
      <p className="sr-only" aria-live="polite">
        Showing slide {activeIndex + 1} of {slides.length}: {activeSlide.title}
      </p>
      {/* Main Viewer */}
      <div className="relative aspect-video overflow-hidden rounded-lg border border-outline bg-surface-container">
        {activeSlide.imageSrc ? (
          <Image
            src={activeSlide.imageSrc}
            alt={`${projectTitle} — ${activeSlide.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1216px"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center p-gutter-lg text-center"
            role="img"
            aria-label={`${projectTitle} — ${activeSlide.title}`}
          >
            <ImageIcon
              className="mb-gutter-sm h-10 w-10 text-primary stroke-[1.75]"
              aria-hidden="true"
            />
            <h3 className="font-title text-title-lg text-on-surface">
              {activeSlide.title}
            </h3>
            <p className="mt-1 max-w-md text-body-md text-on-surface-variant">
              {activeSlide.caption}
            </p>
            <span className="mt-gutter-md rounded-sm border border-outline bg-surface px-2.5 py-1 font-label text-label-sm text-on-surface-variant">
              Screenshot placeholder
            </span>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      <div
        role="group"
        aria-label="Gallery view selector"
        className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-3"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={`${slide.thumb}-${index}`}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleThumbKeyDown(e, index)}
              className={`min-h-[64px] rounded border bg-surface p-gutter-md text-left transition-colors duration-[var(--duration-state-change)] ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                isActive
                  ? "border-primary"
                  : "border-outline hover:border-primary"
              }`}
            >
              <span
                className={`mb-1 block font-label text-label-sm ${
                  isActive ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                VIEW 0{index + 1}
              </span>
              <span className="block font-title text-title-md text-on-surface">
                {slide.thumb}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
