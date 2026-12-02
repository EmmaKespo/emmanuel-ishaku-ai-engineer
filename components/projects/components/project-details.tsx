// app/components/projects/components/project-details.tsx

"use client";

import React, { useEffect, useRef } from "react";
import { Project } from "../types/project";
import { DetailedWebTemplate } from "../project-template/web-development/detailed-template";
import { ShowcaseWebTemplate } from "../project-template/web-development/showcase-template";
import { AutomationTemplate } from "../project-template/automation/automation-template";

interface ProjectDetailsProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Automatic Template Selector:
 * Switches strictly on `project.template` so adding new projects with existing
 * templates requires zero edits to template selection logic.
 */
function renderProjectTemplate(project: Project) {
  switch (project.template) {
    case "detailed":
      return <DetailedWebTemplate project={project} />;
    case "showcase":
      return <ShowcaseWebTemplate project={project} />;
    case "automation":
      return <AutomationTemplate project={project} />;
    default: {
      // Exhaustiveness check guarantees compile-time safety if a template is added
      const _exhaustiveCheck: never = project;
      return _exhaustiveCheck;
    }
  }
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    // Store element that opened the modal so focus can return cleanly on close
    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    // Prevent background scrolling while modal is open
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Focus the close button for immediate keyboard accessibility
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);

      // Restore background scrolling and layout width when closed
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;

      previousActiveElementRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-xs sm:items-center sm:p-4 md:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-border bg-background shadow-2xl sm:max-h-[88vh] sm:rounded-2xl"
      >
        {/* Top Modal Bar with Visible Close Button */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-border bg-surface/95 px-4 py-3.5 backdrop-blur-xs sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Project Overview
            </p>
            <p className="truncate font-heading text-sm font-bold text-surface-foreground sm:text-base">
              {project.title}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-semibold text-foreground transition hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
          >
            <span>Close</span>
            <span aria-hidden="true" className="text-base leading-none">
              ×
            </span>
          </button>
        </div>

        {/* Scrollable Project Template Content */}
        <div className="overflow-y-auto overscroll-contain px-4 py-6 sm:px-8 sm:py-8">
          {renderProjectTemplate(project)}
        </div>
      </div>
    </div>
  );
}