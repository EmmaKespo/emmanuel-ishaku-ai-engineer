// app/components/projects/project-template/automation/automation-template.tsx

import React from "react";
import { AutomationProject } from "../../types/project";
import {
  ProjectDemoVideoPlayer,
  ProjectScreenshotGallery,
  ProjectSingleImage,
} from "../../components/project-media";

interface AutomationTemplateProps {
  project: AutomationProject;
}

export function AutomationTemplate({ project }: AutomationTemplateProps) {
  return (
    <article className="space-y-8 text-foreground">
      {/* 1. Project Category & 2. Project Title */}
      <header className="space-y-3 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
            {project.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            AI Workflow &amp; Automation
          </span>
        </div>

        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {project.title}
        </h2>
      </header>

      {/* 3. Project Introduction */}
      <section className="space-y-2.5">
        <h3 className="font-heading text-lg font-semibold text-surface-foreground">
          Introduction
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          {project.introduction}
        </p>
      </section>

      {/* 4. The Problem & 5. The Solution */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-xl border border-border bg-surface p-5 space-y-2.5">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            The Problem
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.problem}
          </p>
        </section>

        <section className="card-tertiary rounded-xl p-5 space-y-2.5">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            The Solution
          </h3>
          <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
            {project.solution}
          </p>
        </section>
      </div>

      {/* 6. Workflow Architecture (Visual Node Flow + Optional Diagram/Screenshots) */}
      <section className="space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            Workflow Architecture
          </h3>
          {project.workflowArchitecture.overview && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.workflowArchitecture.overview}
            </p>
          )}
        </div>

        {/* Visual Node-by-Node Workflow Flow */}
        <div className="bg-brand-grid rounded-2xl border border-border p-4 sm:p-6">
          <ol className="mx-auto flex max-w-2xl flex-col items-center">
            {project.workflowArchitecture.steps.map((node, index) => {
              const isLast =
                index === project.workflowArchitecture.steps.length - 1;

              return (
                <li
                  key={`${node.step}-${index}`}
                  className="flex w-full flex-col items-center"
                >
                  <div className="w-full rounded-xl border border-border bg-background p-4 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-display inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                          {index + 1}
                        </span>
                        <h4 className="font-heading text-base font-bold text-foreground">
                          {node.step}
                        </h4>
                      </div>
                      {node.branches && (
                        <span className="rounded-md bg-secondary/12 px-2 py-0.5 text-[11px] font-semibold text-secondary">
                          Decision Node
                        </span>
                      )}
                    </div>

                    {node.description && (
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {node.description}
                      </p>
                    )}

                    {/* Attached AI Agent Tools */}
                    {node.tools && node.tools.length > 0 && (
                      <div className="mt-3 rounded-lg border border-border bg-surface p-3">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Connected Tools &amp; Sub-Nodes
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {node.tools.map((tool, toolIdx) => (
                            <span
                              key={toolIdx}
                              className="rounded-md border border-tertiary/30 bg-background px-2.5 py-1 text-xs font-medium text-surface-foreground"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Conditional Branch Paths (e.g., IF: needs_human? YES / NO) */}
                    {node.branches && (
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        <div className="rounded-lg border border-amber-500/35 bg-amber-500/8 p-3">
                          <span className="inline-block rounded bg-amber-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            YES — Escalate
                          </span>
                          <p className="mt-1.5 text-xs font-semibold text-foreground sm:text-sm">
                            {node.branches.yesPath}
                          </p>
                        </div>

                        <div className="rounded-lg border border-primary/35 bg-primary/8 p-3">
                          <span className="inline-block rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                            NO — Automated
                          </span>
                          <p className="mt-1.5 text-xs font-semibold text-foreground sm:text-sm">
                            {node.branches.noPath}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Connector Arrow */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="flex flex-col items-center py-1 text-secondary"
                    >
                      <span className="h-4 w-0.5 bg-secondary/50" />
                      <span className="text-sm leading-none">↓</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 12. Optional Architecture Diagram */}
      <ProjectSingleImage
        asset={project.architectureDiagram}
        heading="Architecture Diagram"
        aspectClassName="aspect-video"
      />

      {/* 11. Optional Workflow Screenshots */}
      <ProjectScreenshotGallery
        screenshots={project.workflowScreenshots}
        heading="Workflow Screenshots"
      />

      {/* 7. What I Built / Key Features */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-surface-foreground">
            What I Built &amp; Key Features
          </h3>
          <span className="rounded-full bg-primary/12 px-2.5 py-0.5 text-xs font-semibold text-primary">
            Completed &amp; Live in System
          </span>
        </div>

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

      {/* 9. Results / Outcomes */}
      <section className="rounded-xl border border-primary/25 bg-primary/8 p-5 space-y-3">
        <h3 className="font-heading text-lg font-semibold text-surface-foreground">
          Results &amp; Outcomes
        </h3>
        <ul className="space-y-2 text-sm text-foreground/90 sm:text-base">
          {project.results.map((result, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
              />
              <span>{result}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 10. Improvements / Future Enhancements (Strictly separated from completed features) */}
      {project.futureEnhancements && project.futureEnhancements.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-dashed border-border bg-surface/70 p-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-heading text-lg font-semibold text-surface-foreground">
                Proposed Improvements &amp; Future Enhancements
              </h3>
              <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Planned Roadmap
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Proposed next-phase capabilities — separate from currently implemented features.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {project.futureEnhancements.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-background p-4 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="font-display inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-muted text-xs font-bold text-secondary">
                    {index + 1}
                  </span>
                  <h4 className="font-heading text-sm font-bold text-foreground">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 13. Optional Demo Video */}
      <ProjectDemoVideoPlayer
        video={project.demoVideo}
        heading="Workflow Demo Video"
      />

      {/* 14. Optional Testimonial */}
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