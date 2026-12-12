import React from "react";
// components\projects\project-template\web-development\showcase-template.tsx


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
    <article className="space-y-7 text-[#1F2937]">
      {/* 1. Project Title, 2. Website Category, 3. Short Description & Optional Links */}
      <header className="space-y-4 border-b border-[#E2E8F0] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-[#177E89] px-3 py-1 text-xs font-semibold tracking-wide text-[#FFFFFF]">
            {project.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F7FAFA] px-2.5 py-0.5 text-xs font-medium text-[#2A7F82]">
            Website Showcase
          </span>
        </div>

        <h2 className="font-heading text-2xl font-bold text-[#1F2937] sm:text-3xl">
          {project.title}
        </h2>

        <p className="leading-relaxed text-[#64748B]">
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#167C80] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#177E89]"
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
                className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7FAFA] px-4 py-2 text-sm font-semibold text-[#1F2937] transition hover:border-[#177E89] hover:text-[#177E89]"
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
      )}

      {/* 5. Optional Additional Screenshots */}
      <ProjectScreenshotGallery
        screenshots={project.screenshots}
        heading="Website Screenshots"
      />

      {/* Optional Testimonial */}
      {project.testimonial && (
        <section className="space-y-3">
          <h3 className="font-heading text-lg font-semibold text-[#1F2937]">
            Client Feedback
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
