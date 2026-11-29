import type { Project } from "@/types";

// Mockup projects: placeholders to be replaced with real work.
export const projects: Project[] = [
  {
    title: "TaskFlow",
    description: "Team task board with real-time updates, roles and a clean kanban workflow.",
    stack: ["Next.js", "Python", "PostgreSQL"],
    demo: "#",
    repo: "#",
  },
  {
    title: "CloudDeck",
    description: "AWS cost and resource dashboard that surfaces idle resources and spend trends.",
    stack: ["Next.js", "boto3", "CloudFormation"],
    demo: "#",
    repo: "#",
  },
  {
    title: "ShipIt Pipeline",
    description: "Reusable GitHub Actions CI/CD template: lint, test, build and deploy in one workflow.",
    stack: ["GitHub Actions", "AWS", "Docker"],
    demo: "#",
    repo: "#",
  },
  {
    title: "InvoiceHub",
    description: "SaaS billing app with recurring invoices, payments and PDF receipts.",
    stack: ["Next.js", "Stripe", "DynamoDB"],
    demo: "#",
    repo: "#",
  },
  {
    title: "LogLens",
    description: "Serverless log analyzer that ingests, indexes and visualises application logs.",
    stack: ["Lambda", "Python", "OpenSearch"],
    demo: "#",
    repo: "#",
  },
  {
    title: "DevNotes API",
    description: "Authenticated REST API for notes with JWT, rate limiting and OpenAPI docs.",
    stack: ["Python", "JWT", "API Gateway"],
    demo: "#",
    repo: "#",
  },
];
