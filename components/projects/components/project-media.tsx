// app/components/projects/components/project-media.tsx

"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ProjectDemoVideo,
  ProjectImageAsset,
} from "../types/project";

interface SingleImageBlockProps {
  asset?: ProjectImageAsset;
  heading?: string;
  aspectClassName?: string;
  allowZoom?: boolean;
}

/**
 * Renders a single image or architecture diagram using Next.js Image.
 * Automatically renders nothing if `asset` or `asset.src` is missing.
 */
export function ProjectSingleImage({
  asset,
  heading,
  aspectClassName = "aspect-video",
  allowZoom = true,
}: SingleImageBlockProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  if (!asset || !asset.src.trim()) {
    return null;
  }

  return (
    <section className="space-y-3">
      {heading && (
        <h3 className="font-heading text-lg font-semibold text-surface-foreground">
          {heading}
        </h3>
      )}

      <figure className="overflow-hidden rounded-xl border border-border bg-surface">
        <div
          className={`relative w-full overflow-hidden bg-muted ${aspectClassName}`}
        >
          <Image
            src={asset.src}
            alt={asset.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 900px"
            className="object-contain"
          />

          {allowZoom && (
            <button
              type="button"
              onClick={() => setIsZoomed(true)}
              aria-label={`Inspect ${asset.alt} full size`}
              className="absolute bottom-3 right-3 rounded-lg border border-border bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-sm transition hover:bg-secondary hover:text-secondary-foreground"
            >
              Expand View
            </button>
          )}
        </div>

        {asset.caption && (
          <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
            {asset.caption}
          </figcaption>
        )}
      </figure>

      {/* Lightweight Full-Size Lightbox for Architecture Diagrams & Detailed Shots */}
      {isZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={asset.alt}
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl border border-border bg-background p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between gap-4 px-1">
              <p className="text-xs font-medium text-muted-foreground">
                {asset.caption || asset.alt}
              </p>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="rounded-lg border border-border bg-surface px-3 py-1 text-xs font-medium text-surface-foreground transition hover:bg-secondary hover:text-secondary-foreground"
              >
                Close Preview
              </button>
            </div>
            <div className="relative h-[75vh] w-full overflow-hidden rounded-xl bg-muted">
              <Image
                src={asset.src}
                alt={asset.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface ScreenshotGalleryProps {
  screenshots?: ProjectImageAsset[];
  heading?: string;
}

/**
 * Renders a responsive gallery of project or workflow screenshots.
 * Safely hides itself when `screenshots` is undefined or empty.
 */
export function ProjectScreenshotGallery({
  screenshots,
  heading = "Project Screenshots",
}: ScreenshotGalleryProps) {
  const [activeShot, setActiveShot] = useState<ProjectImageAsset | null>(null);

  const validScreenshots =
    screenshots?.filter((item) => Boolean(item?.src?.trim())) ?? [];

  if (validScreenshots.length === 0) {
    return null;
  }

  return (
    <section className="space-y-3">
      <h3 className="font-heading text-lg font-semibold text-surface-foreground">
        {heading}
      </h3>

      <div
        className={`grid gap-4 ${
          validScreenshots.length === 1
            ? "grid-cols-1"
            : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {validScreenshots.map((shot, index) => (
          <figure
            key={`${shot.src}-${index}`}
            className="group overflow-hidden rounded-xl border border-border bg-surface transition hover:border-secondary"
          >
            <button
              type="button"
              onClick={() => setActiveShot(shot)}
              className="relative block aspect-video w-full overflow-hidden bg-muted text-left"
              aria-label={`View screenshot: ${shot.alt}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-2.5 right-2.5 rounded-md border border-border bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground opacity-90 shadow-sm transition group-hover:bg-secondary group-hover:text-secondary-foreground">
                View Larger
              </span>
            </button>

            {shot.caption && (
              <figcaption className="border-t border-border px-3.5 py-2 text-xs text-muted-foreground">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Screenshot Lightbox */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.alt}
          onClick={() => setActiveShot(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl border border-border bg-background p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between gap-4 px-1">
              <p className="text-xs font-medium text-muted-foreground">
                {activeShot.caption || activeShot.alt}
              </p>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                className="rounded-lg border border-border bg-surface px-3 py-1 text-xs font-medium text-surface-foreground transition hover:bg-secondary hover:text-secondary-foreground"
              >
                Close Preview
              </button>
            </div>
            <div className="relative h-[75vh] w-full overflow-hidden rounded-xl bg-muted">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface DemoVideoProps {
  video?: ProjectDemoVideo;
  heading?: string;
}

/**
 * Normalizes Loom share links into embeddable URLs when needed.
 */
function normalizeEmbedUrl(url: string): string {
  if (url.includes("loom.com/share/")) {
    return url.replace("loom.com/share/", "loom.com/embed/");
  }
  return url;
}

/**
 * Renders Loom embeds, YouTube embeds, or native HTML5 videos.
 * Safely hides itself when `video` or `video.url` is missing.
 */
export function ProjectDemoVideoPlayer({
  video,
  heading = "Demo Video",
}: DemoVideoProps) {
  if (!video || !video.url.trim()) {
    return null;
  }

  const normalizedUrl = normalizeEmbedUrl(video.url.trim());
  const isLoom =
    video.type === "loom" || normalizedUrl.includes("loom.com/embed/");
  const isYouTube =
    video.type === "youtube" ||
    normalizedUrl.includes("youtube.com/embed/") ||
    normalizedUrl.includes("youtu.be");

  const isIframeEmbed = isLoom || isYouTube;

  return (
    <section className="space-y-3">
      <h3 className="font-heading text-lg font-semibold text-surface-foreground">
        {heading}
      </h3>

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="relative aspect-video w-full bg-muted">
          {isIframeEmbed ? (
            <iframe
              src={normalizedUrl}
              title={video.title || heading}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <video
              src={normalizedUrl}
              controls
              preload="metadata"
              className="h-full w-full object-contain"
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {video.title && (
          <p className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
            {video.title}
          </p>
        )}
      </div>
    </section>
  );
}