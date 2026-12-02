// app/components/projects/data/projects.ts

import { Project } from "../types/project";

/**
 * CENTRAL PROJECTS REGISTRY — BUILDWITHEMMA
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. Add a new object to the `projects` array below.
 * 2. Give it a unique `id` (e.g., "my-new-project").
 * 3. Choose `template`:
 *    - "detailed"   -> SaaS platforms, dashboards, complex web apps
 *    - "showcase"   -> Landing pages, blogs, business/e-commerce websites
 *    - "automation" -> AI agents, n8n/workflow automation, CRM & support systems
 * 4. Fill in required fields and add optional media paths under `/public/images/projects/<id>/`.
 * 5. Save this file — cards, template routing, and modals update automatically.
 */
export const projects: Project[] = [
  {
    id: "dropflow",
    title: "DropFlow",
    subtitle: "Smart Delivery & Logistics Management Platform",
    category: "Web Development",
    template: "detailed",
    summary:
      "A modern logistics platform built to simplify delivery operations, real-time dispatching, and rider tracking for businesses and customers.",
    introduction:
      "DropFlow is a modern logistics platform built to simplify delivery operations for businesses, riders, and customers. It streamlines dispatching, delivery tracking, and communication through a real-time dashboard.",
    problem:
      "Many small and medium-sized businesses rely on manual phone calls, spreadsheets, and messaging apps to coordinate deliveries. This leads to delays, poor visibility, and a frustrating customer experience.",
    solution: {
      overview:
        "I built DropFlow to centralize the entire delivery process into one platform where businesses can:",
      highlights: [
        "Create and manage deliveries",
        "Track delivery status in real time",
        "Manage riders from a central dashboard",
        "Send automated delivery updates",
        "Monitor every delivery from dispatch to completion",
      ],
    },
    keyFeatures: [
      "Secure user authentication",
      "Admin dashboard",
      "Delivery tracking",
      "Real-time status updates",
      "Rider management",
      "Customer tracking links",
      "AI-ready architecture",
      "Responsive design",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Authentication",
      "Real-time Database",
      "Twilio",
      "Vercel",
    ],
    outcome:
      "A scalable SaaS-ready logistics platform designed to reduce manual work, improve delivery visibility, and create a smoother experience for businesses, riders, and customers.",
    // Optional media fields — uncomment and point to /public/images/projects/dropflow/ when ready:
    // coverImage: {
    //   src: "/images/projects/dropflow/cover.png",
    //   alt: "DropFlow logistics management dashboard",
    // },
    // screenshots: [
    //   {
    //     src: "/images/projects/dropflow/dashboard.png",
    //     alt: "DropFlow real-time dispatch view",
    //     caption: "Real-time delivery dispatch and status overview",
    //   },
    // ],
    // architectureDiagram: {
    //   src: "/images/projects/dropflow/architecture.png",
    //   alt: "DropFlow system architecture diagram",
    // },
    // demoVideo: {
    //   url: "https://www.loom.com/embed/your-video-id",
    //   title: "DropFlow Walkthrough",
    //   type: "loom",
    // },
    // liveUrl: "https://...",
    // sourceCodeUrl: "https://github.com/...",
  },

  {
    id: "pharmaguard",
    title: "PharmaGuard",
    subtitle: "AI-Powered Pharmacy Inventory & Expiry Management",
    category: "Web Development",
    template: "detailed",
    summary:
      "An intelligent pharmacy inventory system that tracks medicine stock levels, monitors expiry dates, and prevents losses before medications expire.",
    introduction:
      "PharmaGuard helps pharmacies manage medicine inventory, monitor stock levels, and prevent losses caused by expired medications through intelligent tracking and automation.",
    problem:
      "Many pharmacies still monitor inventory manually, making it easy to miss expiring medicines, overstock products, or lose revenue due to poor inventory visibility.",
    solution: {
      overview:
        "PharmaGuard provides an intelligent inventory system that automatically tracks medicines, monitors expiry dates, and alerts pharmacy staff before products expire.",
    },
    keyFeatures: [
      "Medicine inventory management",
      "Expiry tracking",
      "Low-stock monitoring",
      "Dashboard analytics",
      "Smart notifications",
      "Secure authentication",
      "Role-based access",
      "Subscription-ready architecture",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Authentication",
      "Storage",
      "AI-ready architecture",
    ],
    outcome:
      "A scalable SaaS platform that helps pharmacies reduce waste, improve inventory management, and operate more efficiently.",
    // Optional media fields — uncomment and point to /public/images/projects/pharmaguard/ when ready:
    // coverImage: {
    //   src: "/images/projects/pharmaguard/cover.png",
    //   alt: "PharmaGuard pharmacy inventory dashboard",
    // },
    // screenshots: [],
    // architectureDiagram: undefined,
    // demoVideo: undefined,
    // liveUrl: "https://...",
    // sourceCodeUrl: "https://github.com/...",
  },

  {
    id: "primehomes",
    title: "AI Customer Support Automation for PrimeHomes Real Estate",
    category: "AI Automation",
    template: "automation",
    summary:
      "An AI-powered customer support agent that answers property and policy questions via Supabase and RAG, escalating complex cases to human agents.",
    introduction:
      "An AI-powered customer support system that understands customer messages, searches property data and company knowledge, answers questions automatically, and escalates requests that require human assistance.",
    problem:
      "Customer inquiries about properties, company policies, and support were handled manually, making it difficult to respond quickly and consistently.",
    solution:
      "Built an AI-powered customer support system that understands customer messages, searches property data and company knowledge, answers questions automatically, and escalates requests that require human assistance.",
    workflowArchitecture: {
      overview:
        "Incoming customer messages are captured via webhook, normalized, processed by an AI Agent equipped with structured property lookup and RAG policy search, and routed dynamically based on whether human review is required.",
      steps: [
        {
          step: "Customer",
          description: "Submits an inquiry regarding properties, policies, or support.",
        },
        {
          step: "Webhook",
          description: "Captures incoming customer messages and triggers the n8n workflow.",
        },
        {
          step: "Edit Fields",
          description: "Normalizes payload data, customer metadata, and message context.",
        },
        {
          step: "AI Agent",
          description:
            "Analyzes intent, retrieves property listings or company policies, and structures a response.",
          tools: [
            "Gemini Chat Model",
            "Memory",
            "Structured Output Parser",
            "Supabase Properties Tool",
            "RAG / Policy Search Tool",
          ],
        },
        {
          step: "IF: needs_human?",
          description:
            "Evaluates confidence, complexity, and escalation rules to route the conversation.",
          branches: {
            condition: "needs_human?",
            yesPath: "Gmail → Human Approval",
            noPath: "Return AI Answer",
          },
        },
      ],
    },
    keyFeatures: [
      "AI customer support agent",
      "Property search from Supabase",
      "RAG-based policy search",
      "Conversation memory",
      "Structured AI responses",
      "Intent and priority detection",
      "Human escalation",
      "Automated email notification",
    ],
    technologies: [
      "n8n",
      "Gemini 2.5 Flash",
      "Supabase",
      "Supabase Vector Database",
      "Gemini Embeddings",
      "Gmail",
      "Webhooks",
    ],
    results: [
      "Automated customer support responses",
      "Faster access to property and policy information",
      "Reduced need for manual responses",
      "Intelligent human escalation for complex requests",
      "Created a scalable foundation for real-estate customer automation",
    ],
    futureEnhancements: [
      {
        title: "Omnichannel Expansion",
        description:
          "Connect the n8n workflow beyond email and webhooks to WhatsApp Business API, Instagram DMs and SMS using Twilio.",
      },
      {
        title: "Proactive Follow-ups",
        description:
          "Use scheduled n8n triggers to check back with users after 24–48 hours if a question was answered or an escalation was resolved.",
      },
      {
        title: "Agent Copilot Mode",
        description:
          "When needs_human = YES, pre-draft the recommended answer inside Gmail or a CRM so the agent can approve or edit it.",
      },
      {
        title: "Rich Media Support",
        description:
          "Integrate multimodal image capabilities so buyers can upload screenshots of floor plans, property photos or street views.",
      },
      {
        title: "Sentiment & Urgency Scoring",
        description:
          "Add an intent parser step that flags high-value buyers or angry tenants so they bypass standard queues.",
      },
      {
        title: "Viewing Booking",
        description:
          "Extend the agent to help customers arrange property viewings.",
      },
    ],
    // Optional media fields — uncomment and point to /public/images/projects/primehomes/ when ready:
    // coverImage: {
    //   src: "/images/projects/primehomes/cover.png",
    //   alt: "PrimeHomes AI customer support automation workflow",
    // },
    // workflowScreenshots: [
    //   {
    //     src: "/images/projects/primehomes/workflow.png",
    //     alt: "n8n workflow nodes for PrimeHomes AI Agent",
    //     caption: "n8n AI Agent workflow with Supabase and RAG tools",
    //   },
    // ],
    // architectureDiagram: {
    //   src: "/images/projects/primehomes/architecture.png",
    //   alt: "PrimeHomes AI support architecture diagram",
    // },
    // demoVideo: {
    //   url: "https://www.loom.com/embed/your-video-id",
    //   title: "PrimeHomes AI Support Demo",
    //   type: "loom",
    // },
  },
];