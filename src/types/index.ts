export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  logo: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  tool?: string;
  liveUrl?: string;
  githubUrl?: string;
  images?: string[];
  techStack?: { name: string; icon: string }[];
  liveDemo?: string;
  github?: string;
  features?: string[];
  totalTech?: number;
  mainFeatures?: number;
  liveDemoLabel?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  category: string;
  year: string;
  description: string;
  credentialUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface AboutInfo {
  label: string;
  value: string;
  icon: string;
}

export interface CanvaSkillDetail {
  slug: string;
  name: string;
  logo: string;
  description: string;
  tags: string[];
  gallery: string[];
  relatedTools: string[];
  relatedProjects: string[];
}

export interface VSCodeSkillDetail {
  slug: string;
  name: string;
  logo: string;
  description: string;
  programmingLanguages: string[];
  frameworks: string[];
  tools: string[];
  projects: string[];
}

export interface GenericSkillDetail {
  slug: string;
  name: string;
  logo: string;
  description: string;
  tags: string[];
  highlights: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
