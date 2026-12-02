// app/components/projects/project-template/web-development/showcase-template.tsx

import React from "react";
import { ShowcaseWebProject } from "../../types/project";
import {
  ProjectScreenshotGallery,
  ProjectSingleImage,
} from "../../components/project-media";

interface ShowcaseTemplateProps {
  project: ShowcaseWebProject;
}

export function ShowcaseWebTemplate({ project }: ShowcaseTemplateProps) {
  return (
    <article className="space-y-7 text-foreground">
      {/* 1. Project Title, 2. Website Category, 3. Short Description & Optional Links */}
      <header className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
            {project.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            Website Showcase
          </span>
        </div>

        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {project.title}
        </h2>

        <p className="leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* 7 & 8. Optional Live Website & Source Code Links */}
        {(project.liveUrl || project.sourceCodeUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition hover:bg-secondary/90"
              >
                <span>Visit Live Website</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.sourceCodeUrl && (
              <a
                href={project.sourceCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-surface-foreground transition hover:border-secondary hover:text-secondary"
              >
                <span>Source Code</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </header>

      {/* 4. Cover Image */}
      <ProjectSingleImage
        asset={project.coverImage}
        aspectClassName="aspect-video"
      />

      {/* 6. Optional Technologies */}
      {project.technologies && project.technologies.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            Technologies
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="rounded-md border border-border bg-muted px-3 py-1 text-xs font-medium text-surface-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* 5. Optional Additional Screenshots */}
      <ProjectScreenshotGallery
        screenshots={project.screenshots}
        heading="Website Screenshots"
      />

      {/* Optional Testimonial */}
      {project.testimonial && (
        <section className="space-y-3">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            Client Feedback
          </h3>
          <blockquote className="rounded-xl border border-border bg-surface p-5">
            <p className="italic leading-relaxed text-foreground">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <footer className="mt-3 text-xs font-medium text-muted-foreground">
              — {project.testimonial.author}
              {project.testimonial.role && `, ${project.testimonial.role}`}
              {project.testimonial.company &&
                ` (${project.testimonial.company})`}
            </footer>
          </blockquote>
        </section>
      )}
    </article>
  );
}