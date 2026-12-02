// app/components/projects/project-template/web-development/detailed-template.tsx

import React from "react";
import { DetailedWebProject } from "../../types/project";
import {
  ProjectDemoVideoPlayer,
  ProjectScreenshotGallery,
  ProjectSingleImage,
} from "../../components/project-media";

interface DetailedTemplateProps {
  project: DetailedWebProject;
}

export function DetailedWebTemplate({ project }: DetailedTemplateProps) {
  return (
    <article className="space-y-8 text-foreground">
      {/* 1. Category, 2. Title, 3. Subtitle & Optional Action Links */}
      <header className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
            {project.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            Detailed Case Study
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            {project.title}
          </h2>
          <p className="text-base font-medium text-secondary sm:text-lg">
            {project.subtitle}
          </p>
        </div>

        {/* 14 & 15. Optional Live Project & Source Code Links */}
        {(project.liveUrl || project.sourceCodeUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition hover:bg-secondary/90"
              >
                <span>Live Project</span>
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

      {/* Optional Cover Image */}
      <ProjectSingleImage
        asset={project.coverImage}
        aspectClassName="aspect-video"
      />

      {/* 4. Introduction */}
      <section className="space-y-2.5">
        <h3 className="font-heading text-lg font-semibold text-surface-foreground">
          Introduction
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          {project.introduction}
        </p>
      </section>

      {/* 5. The Problem & 6. The Solution */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-xl border border-border bg-surface p-5 space-y-2.5">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            The Problem
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.problem}
          </p>
        </section>

        <section className="card-tertiary rounded-xl p-5 space-y-3">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            The Solution
          </h3>
          <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
            {project.solution.overview}
          </p>
          {project.solution.highlights &&
            project.solution.highlights.length > 0 && (
              <ul className="space-y-1.5 pt-1 text-sm text-foreground/90">
                {project.solution.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
        </section>
      </div>

      {/* 7. Key Features */}
      <section className="space-y-3">
        <h3 className="font-heading text-lg font-semibold text-surface-foreground">
          Key Features
        </h3>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {project.keyFeatures.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-2.5 rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-surface-foreground"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 font-bold text-primary"
              >
                ✓
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Technologies */}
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

      {/* 9. Outcome */}
      <section className="rounded-xl border border-primary/25 bg-primary/8 p-5 space-y-2">
        <h3 className="font-heading text-lg font-semibold text-surface-foreground">
          Outcome
        </h3>
        <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
          {project.outcome}
        </p>
      </section>

      {/* 12. Optional Architecture Diagram */}
      <ProjectSingleImage
        asset={project.architectureDiagram}
        heading="Architecture Diagram"
        aspectClassName="aspect-video"
      />

      {/* 11. Optional Project Screenshots */}
      <ProjectScreenshotGallery
        screenshots={project.screenshots}
        heading="Project Screenshots"
      />

      {/* 13. Optional Demo Video */}
      <ProjectDemoVideoPlayer
        video={project.demoVideo}
        heading="Demo Video"
      />

      {/* 10. Optional Testimonial */}
      {project.testimonial && (
        <section className="space-y-3">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            Testimonial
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