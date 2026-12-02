// app/components/projects/types/project.ts

/**
 * Supported template identifiers for BuildWithEmma projects.
 * Adding a new template starts by extending this union and adding a matching interface below.
 */
export type ProjectTemplateType = "detailed" | "showcase" | "automation";

/**
 * Shared testimonial structure for projects that include client or stakeholder feedback.
 */
export interface ProjectTestimonial {
  quote: string;
  author: string;
  role?: string;
  company?: string;
}

/**
 * Shared screenshot / diagram media item.
 */
export interface ProjectImageAsset {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Shared demo video configuration supporting both self-hosted videos and Loom embeds.
 */
export interface ProjectDemoVideo {
  url: string;
  title?: string;
  type?: "loom" | "video" | "youtube";
}

/**
 * Represents a single node or branching step in an AI automation workflow.
 * Allows rendering a clean visual workflow even when no diagram image is uploaded yet.
 */
export interface AutomationWorkflowStep {
  step: string;
  description?: string;
  tools?: string[];
  branches?: {
    condition: string;
    yesPath: string;
    noPath: string;
  };
}

/**
 * Represents a proposed future improvement separate from completed features.
 */
export interface ProjectFutureEnhancement {
  title: string;
  description: string;
}

/**
 * Base properties shared across every project card and modal header.
 */
interface BaseProject {
  id: string;
  title: string;
  category: string;
  /** Short summary displayed on the project card */
  summary: string;
  /** Optional cover image path inside /public/images/projects/<id>/ */
  coverImage?: ProjectImageAsset;
  /** Optional client/user testimonial */
  testimonial?: ProjectTestimonial;
}

/**
 * TEMPLATE 01: "detailed"
 * Best for SaaS platforms, management systems, dashboards, and complex web applications.
 */
export interface DetailedWebProject extends BaseProject {
  template: "detailed";
  subtitle: string;
  introduction: string;
  problem: string;
  solution: {
    overview: string;
    highlights?: string[];
  };
  keyFeatures: string[];
  technologies: string[];
  outcome: string;
  screenshots?: ProjectImageAsset[];
  architectureDiagram?: ProjectImageAsset;
  demoVideo?: ProjectDemoVideo;
  liveUrl?: string;
  sourceCodeUrl?: string;
}

/**
 * TEMPLATE 02: "showcase"
 * Best for blogs, landing pages, business websites, e-commerce sites, and straightforward web builds.
 */
export interface ShowcaseWebProject extends BaseProject {
  template: "showcase";
  description: string;
  technologies?: string[];
  screenshots?: ProjectImageAsset[];
  liveUrl?: string;
  sourceCodeUrl?: string;
}

/**
 * TEMPLATE 03: "automation"
 * Best for AI agents, customer support automation, CRM workflows, and business process automation.
 */
export interface AutomationProject extends BaseProject {
  template: "automation";
  introduction: string;
  problem: string;
  solution: string;
  workflowArchitecture: {
    overview?: string;
    steps: AutomationWorkflowStep[];
  };
  keyFeatures: string[];
  technologies: string[];
  results: string[];
  futureEnhancements?: ProjectFutureEnhancement[];
  workflowScreenshots?: ProjectImageAsset[];
  architectureDiagram?: ProjectImageAsset;
  demoVideo?: ProjectDemoVideo;
}

/**
 * Discriminated union of all supported project types.
 * TypeScript automatically narrows fields based on `project.template`.
 */
export type Project =
  | DetailedWebProject
  | ShowcaseWebProject
  | AutomationProject;