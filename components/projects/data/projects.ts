// app/components/projects/data/projects.ts

import { Project } from "../types/project";
//import Image from "next/image";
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
    id: "whatsapp-ai-sales-order-automation",
    title: "WhatsApp AI Sales & Order Automation",
    category: "AI Automation",
    template: "automation",
    summary:
      "A 24/7 WhatsApp AI sales assistant built across three connected n8n workflows that answers product inquiries, analyzes customer photos, manages dynamic shopping carts, verifies Paystack payments via API, and automates delivery confirmations and live sales reporting.",
    introduction:
      "An end-to-end conversational commerce system built from three connected n8n workflows that operates entirely inside WhatsApp. Powered by Google Gemini, Twilio, Google Sheets, and Paystack, the system answers product questions, recognizes returning buyers, manages multi-item carts, generates a single verified payment link per order, and tracks fulfillment through to delivery—eliminating manual order entry and fake payment receipt risks.",
    problem:
      "Online sellers spend hours answering repetitive price, stock, size, and colour questions on WhatsApp while missing off-hour leads. Manually copying order details into spreadsheets leads to fulfillment errors, multi-item buyers make fragmented transfers, confirming payments via screenshots is slow and vulnerable to fake receipts, and owners lack a real-time view of paid, pending, and delivered orders.",
    solution:
      "Built a three-workflow n8n automation architecture that turns WhatsApp into a complete storefront. A Google Gemini AI agent answers questions from a live Google Sheets catalog, inspects product photos, maintains a persistent shopping cart per customer, and issues one Paystack payment link for the entire order. A dedicated webhook workflow verifies payments directly against Paystack's API before marking orders PAID, while an operations workflow alerts the owner, updates a live dashboard, and processes one-message WhatsApp delivery confirmations.",
    workflowArchitecture: {
      overview:
        "Three interconnected n8n workflows coordinate customer sales conversations, cryptographic/API payment verification, and owner operations using Google Sheets as a live database and dashboard.",
      steps: [
        {
          step: "Workflow 1: WhatsApp AI Sales Assistant (Inbound & Cart)",
          description:
            "Captures customer WhatsApp messages and photos via Twilio webhook, identifies returning customers by phone number, queries live catalog/photo sheets with Google Gemini, updates the customer's active cart in Google Sheets, and generates a single Paystack checkout link upon confirmation.",
          tools: [
            "Twilio WhatsApp API",
            "n8n Webhook",
            "Google Gemini (Vision & Chat)",
            "Google Sheets (Products, Images, Orders)",
            "Paystack API",
          ],
        },
        {
          step: "Workflow 2: Paystack Webhook Verification",
          description:
            "Receives Paystack payment notifications, verifies transaction reference, amount, and currency directly with Paystack's API (ignoring duplicate webhooks or unverified screenshots), and marks all line items for the order as PAID.",
          tools: ["Paystack Webhook", "Paystack Verify API", "Google Sheets"],
        },
        {
          step: "Workflow 3: Owner Ops, Alerts & Delivery Confirmation",
          description:
            "Sends instant WhatsApp alerts to the store owner upon verified payment, handles 'DELIVERED ORD-xxxx' messages from the owner or driver to notify the customer, updates the live revenue dashboard, sends a daily 18:00 paid-orders summary, and logs workflow errors.",
          tools: ["Twilio WhatsApp API", "n8n Schedule Trigger", "Google Sheets Dashboard & Logs"],
        },
      ],
    },
    keyFeatures: [
      "Live catalog Q&A (price, stock, sizes, colours, wholesale, pre-order, and store policies)",
      "Multimodal photo and screenshot recognition for product matching (rejects payment screenshots as proof)",
      "Dynamic WhatsApp shopping cart (add, remove, or update quantities before checkout)",
      "Single open-order consolidation per customer with one combined Paystack payment link and single delivery fee",
      "Direct Paystack API verification (reference, amount, currency) with duplicate webhook protection",
      "Returning customer memory using WhatsApp number lookup and order history greeting",
      "One-message WhatsApp delivery confirmation ('DELIVERED ORD-xxxx') by owner or driver with automatic customer thank-you",
      "Self-updating Google Sheets live dashboard (revenue, total/paid/pending orders, units sold) and 18:00 daily owner summary",
      "Centralized error logging tab for operational monitoring",
    ],
    technologies: [
      "n8n",
      "Google Gemini",
      "Twilio WhatsApp API",
      "Paystack API & Webhooks",
      "Google Sheets",
      "ngrok",
    ],
    results: [
      "Instant 24/7 customer response times inside WhatsApp, capturing after-hours sales",
      "Reduced order fulfillment errors by validating item specs and delivery details before order creation",
      "Eliminated fake receipt fraud and manual screenshot checking through direct Paystack API verification",
      "Consolidated multi-item purchases into a single checkout link and one-time delivery fee",
      "Provided real-time visibility across draft, pending, paid, and delivered order states without manual spreadsheet updates",
    ],
    futureEnhancements: [
      {
        title: "Production WhatsApp Sender & Rich Media Replies",
        description:
          "Migrate from the Twilio Sandbox to an approved Meta/Twilio WhatsApp Business sender and send product images directly as native WhatsApp media attachments.",
      },
      {
        title: "Automated Inventory Deduction & Dynamic Fee Tables",
        description:
          "Automatically decrement product stock counts upon verified payment and move state/area delivery fee rules from the AI prompt into a dedicated Google Sheets lookup tab.",
      },
      {
        title: "Paystack Webhook Signature Validation & Refunds",
        description:
          "Add HMAC-SHA512 Paystack webhook signature verification as an extra security layer and build automated workflows for order cancellations and refunds.",
      },
      {
        title: "Dispatch Tracking & Post-Delivery Reviews",
        description:
          "Introduce granular fulfillment stages (such as 'Out for Delivery' with driver assignment) and trigger automated customer feedback requests after delivery.",
      },
      {
        title: "Multilingual Local Support & Database Scaling",
        description:
          "Add conversational support for Nigerian Pidgin, Yoruba, and Hausa, and migrate from Google Sheets to PostgreSQL/Supabase with visual analytics for high-volume stores.",
      },
    ],
    // Optional media fields — uncomment and update paths when ready:
    // coverImage: {
    //   src: "/images/projects/whatsapp-ai-sales/cover.png",
    //   alt: "WhatsApp AI Sales and Order Automation system",
    // },
     workflowScreenshots: [
       {
         src: "/whatsappsalesassistanceworkflow.jpg",
         alt: "Three connected n8n workflows for WhatsApp AI sales, Paystack verification, and owner ops",
         caption: "n8n 3-workflow architecture integrating Twilio, Google Gemini, Paystack, and Google Sheets",
       },
    ],
    // architectureDiagram: {
    //   src: "/images/projects/whatsapp-ai-sales/architecture.png",
    //   alt: "WhatsApp AI Sales & Order Automation architecture diagram",
    // },
    // demoVideo: {
    //   url: "https://loom.com",
    //   title: "WhatsApp AI Sales & Order Automation Demo",
    //   type: "loom",
    // },
  },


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
     coverImage: {
       src: "/Dropflowpics.jpg",
      alt: "DropFlow logistics management dashboard",
    },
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
     liveUrl: "https://pharmaguard-theta.vercel.app",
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
    coverImage: {
       src: "/PharmaGuard.jpg",
      alt: "PharmaGuard pharmacy inventory dashboard",
     },
    // screenshots: [],
    // architectureDiagram: undefined,
    // demoVideo: undefined,
     liveUrl: "https://pharmaguard-theta.vercel.app",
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

    {
    id: "order-payment-reconciliation",
    title: "E-Commerce Order & Payment Reconciliation Automation",
    category: "Workflow Automation",
    template: "automation",
    summary:
      "An automated n8n reconciliation pipeline that cross-checks e-commerce order records against payment gateway transactions to detect revenue leaks, flag discrepancies, and email audit reports to store owners.",
    introduction:
      "An automated financial reconciliation workflow built in n8n that extracts store orders and payment gateway records, normalizes transaction data, flags payment anomalies, and delivers actionable discrepancy reports for review. Designed as an early-warning audit tool to surface potential mismatches for human verification rather than serving as standalone proof of fraud.",
    problem:
      "E-commerce businesses can lose money through missed payments, duplicate transactions, underpayments, and mismatched order records. Manually checking orders against payment records takes time and makes it harder to spot issues early.",
    solution:
      "Built an n8n workflow that pulls order records and payment transactions, normalizes both datasets using JavaScript, matches records by transaction reference, flags potential mismatches, and emails the store owner a structured reconciliation report for investigation.",
    workflowArchitecture: {
      overview:
        "Triggered manually on demand, the workflow fetches order data from Google Sheets and settlement records from a payment provider API, normalizes formats in JavaScript, cross-references transaction IDs to detect anomalies, emails a summary report via Gmail, and logs audit outcomes.",
      steps: [
        {
          step: "Manual Trigger",
          description:
            "Initiates an on-demand reconciliation run whenever the store owner or operator wants to audit orders.",
        },
        {
          step: "Get Orders (Google Sheets)",
          description:
            "Fetches store order records, totals, and transaction references from the configured Google Sheets ledger.",
        },
        {
          step: "Get Payment Transactions (Payment API)",
          description:
            "Retrieves settled and attempted payment transaction records from the payment provider's API.",
        },
        {
          step: "Normalize Order & Payment Data",
          description:
            "Standardizes currency amounts, timestamps, and reference IDs using JavaScript so both datasets share a consistent structure.",
          tools: ["JavaScript Code Node"],
        },
        {
          step: "Match Orders with Payments",
          description:
            "Cross-references normalized store orders against gateway transactions using unique transaction reference IDs.",
          tools: ["JavaScript Matching Logic"],
        },
        {
          step: "Detect Payment Issues",
          description:
            "Evaluates matched and unmatched records to flag unpaid orders, underpayments, overpayments, duplicate charges, and orphan payments.",
          tools: ["JavaScript Reconciliation Rules"],
        },
        {
          step: "Generate Reconciliation Report",
          description:
            "Compiles total orders audited, matched totals, and an itemized breakdown of flagged transactions requiring investigation.",
        },
        {
          step: "Send Report to Store Owner (Gmail)",
          description:
            "Emails the formatted reconciliation summary and flagged discrepancy list directly to the store owner.",
        },
        {
          step: "Log Results",
          description:
            "Records reconciliation outcomes and flagged issues to maintain an ongoing audit trail for review.",
        },
      ],
    },
    keyFeatures: [
      "Reference-based order and payment matching",
      "Unpaid order detection",
      "Underpayment and overpayment flagging",
      "Duplicate transaction detection",
      "Unmatched gateway payment identification",
      "Automated reconciliation summary report",
      "Automated Gmail alert delivery",
      "Configurable data sources and manual execution",
      "Persistent audit logging for issue tracking",
    ],
    technologies: [
      "n8n",
      "JavaScript",
      "Google Sheets",
      "Payment Provider REST API",
      "Gmail",
    ],
    results: [
      "Eliminated repetitive manual order-to-payment spreadsheet cross-checking",
      "Accelerated early detection of missed, partial, and duplicate payments",
      "Provided store owners with clear visibility into transactions requiring review",
      "Established a repeatable, auditable foundation for e-commerce financial monitoring",
    ],
    futureEnhancements: [
      {
        title: "Scheduled Daily Reconciliation",
        description:
          "Add a scheduled Cron trigger in n8n to run automated end-of-day reconciliation checks alongside manual execution.",
      },
      {
        title: "Two-Way Sheet Status Sync",
        description:
          "Write reconciliation statuses (Matched, Underpaid, Duplicate, Unpaid) directly back to each order row in Google Sheets.",
      },
      {
        title: "Real-Time High-Value Alerts",
        description:
          "Integrate Slack or WhatsApp notifications to immediately alert store owners when high-value discrepancies or duplicate charges occur.",
      },
      {
        title: "Multi-Gateway & Storefront Connectors",
        description:
          "Extend data ingestion beyond Google Sheets to connect directly with Shopify, WooCommerce, and multiple payment processors.",
      },
    ],
    // Optional media fields — uncomment and point to /public/images/projects/order-payment-reconciliation/ when ready:
    // coverImage: {
    //   src: "/images/projects/order-payment-reconciliation/cover.png",
    //   alt: "E-Commerce Order and Payment Reconciliation n8n workflow",
    // },
     workflowScreenshots: [
       {
         src: "/reconsilationworkflow.jpg",
        alt: "n8n workflow nodes for order and payment reconciliation",
        caption: "n8n reconciliation pipeline connecting Google Sheets, Payment API, and Gmail",
       },
     ],
    // architectureDiagram: {
    //   src: "/images/projects/order-payment-reconciliation/architecture.png",
    //   alt: "Order and payment reconciliation architecture diagram",
    // },
    // demoVideo: {
    //   url: "https://www.loom.com/embed/your-video-id",
    //   title: "Order & Payment Reconciliation Demo",
    //   type: "loom",
    // },
  },

];

