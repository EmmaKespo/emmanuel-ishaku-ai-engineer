// app/components/projects/projects.tsx

"use client";

import React, { useMemo, useState } from "react";
import { projects } from "./data/projects";
import { Project } from "./types/project";
import { ProjectCard } from "./components/project-card";
import { ProjectDetails } from "./components/project-details";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Automatically derives filter tabs from whatever categories exist in projects.ts
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(projects.map((project) => project.category))
    );
    return ["All", ...uniqueCategories];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
            Featured Work
          </p>
          <h2
            id="projects-heading"
            className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
          >
            Projects &amp; Automation Systems
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Explore full-stack web applications, SaaS platforms, and AI-driven
            workflow automations built to solve real operational bottlenecks.
          </p>
        </div>

        {/* Dynamic Category Filter Pills (auto-updates from projects.ts) */}
        {categories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                    isSelected
                      ? "bg-secondary text-secondary-foreground shadow-xs"
                      : "border border-border bg-surface text-surface-foreground hover:border-secondary hover:text-secondary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Responsive Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-border bg-surface p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No projects found in this category yet.
            </p>
          </div>
        )}
      </div>

      {/* Modal / Overlay with Automatic Template Routing */}
      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}