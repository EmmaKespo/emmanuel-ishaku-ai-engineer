// app/components/projects/components/project-card.tsx

"use client";

import React from "react";
import Image from "next/image";
import { Project, ProjectTemplateType } from "../types/project";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const TEMPLATE_LABELS: Record<ProjectTemplateType, string> = {
  detailed: "Case Study",
  showcase: "Website Showcase",
  automation: "AI Workflow",
};

/**
 * Extracts up to 3 technologies to preview on the card without cluttering mobile layouts.
 */
function getPreviewTechnologies(project: Project): string[] {
  if ("technologies" in project && Array.isArray(project.technologies)) {
    return project.technologies.slice(0, 3);
  }
  return [];
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const hasCoverImage = Boolean(project.coverImage?.src?.trim());
  const previewTech = getPreviewTechnologies(project);
  const templateBadge = TEMPLATE_LABELS[project.template];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition duration-200 hover:-translate-y-1 hover:border-secondary hover:shadow-lg">
      {/* Media / Visual Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
        {hasCoverImage && project.coverImage ? (
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="bg-brand-grid flex h-full w-full flex-col justify-between p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-xs">
                {project.category}
              </span>
              <span className="rounded-full border border-border bg-background/90 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {templateBadge}
              </span>
            </div>

            <div className="space-y-1">
              <p className="font-heading text-lg font-bold leading-snug text-surface-foreground line-clamp-2">
                {project.title}
              </p>
              {project.template === "detailed" && (
                <p className="text-xs font-medium text-secondary line-clamp-1">
                  {project.subtitle}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Overlay Category Badge when Cover Image IS present */}
        {hasCoverImage && (
          <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
              {project.category}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2.5">
          {hasCoverImage && (
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              {templateBadge}
            </p>
          )}

          <h3 className="font-heading text-xl font-bold leading-snug text-surface-foreground transition-colors group-hover:text-secondary">
            {/* Full-card accessible click/keyboard target */}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left focus:outline-none before:absolute before:inset-0 before:z-10"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {project.summary}
          </p>
        </div>

        {/* Footer: Tech Tags + Read More Action */}
        <div className="mt-5 space-y-4 pt-3 border-t border-border/70">
          {previewTech.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {previewTech.map((tech, idx) => (
                <span
                  key={idx}
                  className="rounded-md border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-transform group-hover:translate-x-0.5">
              <span>Read More</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}