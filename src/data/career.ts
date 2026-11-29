import type { Certification, Education, Experience } from "@/types";

export const experience: Experience[] = [
  {
    company: "Cloud Ready Technologies Corp.",
    role: "Software Engineer",
    type: "Full-time",
    start: "2023-04-01",
    end: null,
    location: "Taguig, Philippines · Hybrid",
    summary: "Software engineer working on full-stack development and Software as a Service (SaaS) products.",
    skills: ["Full-Stack Development", "SaaS", "AWS", "DevOps"],
  },
];

export const education: Education[] = [
  {
    school: "Naga College Foundation",
    location: "Naga City",
    degree: "Bachelor of Science in Computer Science",
    years: "2018 – 2022",
  },
];

export const certifications: Certification[] = [
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services (AWS)",
    detail: "Issued Mar 2026 · Expires Mar 2029",
    credentialId: "5e56bc0a87c74d5098af937f4927b248",
    proofLabel: "Verify on Credly",
    proofUrl: "https://www.credly.com/badges/1a6ba404-c47e-4437-b3f1-abac7348256c/linked_in_profile",
  },
  {
    title: "IT Passport (IP) Examination",
    issuer: "PhilNITS / ITPEC",
    detail: "Passed April 2023",
    credentialId: "IP07‐0027",
    credentialLabel: "Examinee code",
    proofLabel: "View ITPEC passers list",
    proofUrl: "https://www.itpec.org/statsandresults/all-passers-information/Philippines/2023S_IP_rev.pdf",
  },
];
