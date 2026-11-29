export type Skill = { title: string; description: string };
export type SkillGroup = { name: string; items: string[] };

export type Project = {
  title: string;
  description: string;
  stack: string[];
  demo: string;
  repo: string;
};

export type Experience = {
  company: string;
  role: string;
  type: string;
  start: string;
  end: string | null;
  location: string;
  summary: string;
  skills: string[];
};

export type Education = { school: string; location: string; degree: string; years: string };

export type Certification = {
  title: string;
  issuer: string;
  detail: string;
  credentialId: string;
  credentialLabel?: string;
  proofLabel: string;
  proofUrl: string;
};
