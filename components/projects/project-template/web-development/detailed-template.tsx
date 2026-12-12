// components\projects\project-template\web-development\detailed-template.tsx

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
    <article className="space-y-8 text-[#1F2937]">
      {/* 1. Category, 2. Title, 3. Subtitle & Optional Action Links */}
      <header className="space-y-4 border-b border-[#E2E8F0] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-[#177E89] px-3 py-1 text-xs font-semibold tracking-wide text-[#FFFFFF]">
            {project.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F7FAFA] px-2.5 py-0.5 text-xs font-medium text-[#2A7F82]">
            Detailed Case Study
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-heading text-2xl font-bold text-[#1F2937] sm:text-3xl">
            {project.title}
          </h2>
          <p className="text-base font-medium text-[#2A7F82] sm:text-lg">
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#167C80] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#177E89]"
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
                className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7FAFA] px-4 py-2 text-sm font-semibold text-[#1F2937] transition hover:border-[#177E89] hover:text-[#177E89]"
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
        <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
          Introduction
        </h3>
        <p className="leading-relaxed text-[#64748B]">
          {project.introduction}
        </p>
      </section>

      {/* 5. The Problem & 6. The Solution */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-[#F7FAFA] p-5">
          <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
            The Problem
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] sm:text-base">
            {project.problem}
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-[#177E89]/25 bg-[#E6F3F3]/60 p-5">
          <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
            The Solution
          </h3>
          <p className="text-sm leading-relaxed text-[#1F2937]/90 sm:text-base">
            {project.solution.overview}
          </p>
          {project.solution.highlights &&
            project.solution.highlights.length > 0 && (
              <ul className="space-y-1.5 pt-1 text-sm text-[#1F2937]/90">
                {project.solution.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#177E89]"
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
        <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
          Key Features
        </h3>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {project.keyFeatures.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F7FAFA] px-3.5 py-2.5 text-sm text-[#1F2937]"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 font-bold text-[#177E89]"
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
        <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
          Technologies
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="rounded-md border border-[#E6F3F3] bg-[#F7FAFA] px-3 py-1 text-xs font-medium text-[#2A7F82]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 9. Outcome */}
      <section className="space-y-2 rounded-xl border border-[#177E89]/25 bg-[#E6F3F3]/60 p-5">
        <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
          Outcome
        </h3>
        <p className="text-sm leading-relaxed text-[#1F2937]/90 sm:text-base">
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
          <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
            Testimonial
          </h3>
          <blockquote className="rounded-xl border border-[#E2E8F0] bg-[#F7FAFA] p-5">
            <p className="italic leading-relaxed text-[#1F2937]">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <footer className="mt-3 text-xs font-medium text-[#64748B]">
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
