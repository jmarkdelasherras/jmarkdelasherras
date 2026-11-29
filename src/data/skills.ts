import type { Skill, SkillGroup } from "@/types";

export const focusAreas: Skill[] = [
  { title: "Frontend", description: "Fast, accessible, responsive interfaces built with Next.js." },
  { title: "Backend", description: "Clean, testable services and APIs written in Python." },
  { title: "Cloud & Infrastructure", description: "AWS provisioned as code with CloudFormation." },
  { title: "Automation", description: "GitHub Actions pipelines from commit to deploy." },
  { title: "Cloud Operations", description: "Keeping AWS resources healthy, secure and cost-aware." },
];

export const skillGroups: SkillGroup[] = [
  { name: "Frontend", items: ["HTML", "CSS", "TypeScript", "shadcn/ui"] },
  { name: "Framework", items: ["Next.js", "Laravel", "CodeIgniter", "React Native", "Flutter"] },
  { name: "Backend", items: ["Python", "Node.js", "PHP", "APIs"] },
  { name: "Cloud", items: ["AWS", "Azure", "Google Cloud"] },
  { name: "DevOps", items: ["GitHub Actions", "CI/CD", "CloudFormation", "Terraform"] },
];
