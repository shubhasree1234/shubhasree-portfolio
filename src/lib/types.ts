import type { LucideIcon } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  icon?: LucideIcon;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: LucideIcon;
};

export type Stat = {
  value: string;
  label:string;
};

export type Project = {
  slug: string;
  title: string;
  category: 'All' | 'Academic' | 'Hackathon';
  duration: string;
  image: string;
  featured?: boolean;
  description: string;
  tags?: string[];
  tools?: string;
  details?: ProjectDetails;
};

export type AccordionItemData = {
  title: string;
  subtitle: string;
  icon: 'Search' | 'Users' | 'AlertTriangle' | 'Rocket' | 'DraftingCompass' | 'BarChart3' | 'Map' | 'Lightbulb';
  content: string;
};

export type Recommendation = {
  title: string;
  type: string;
  tags: string[];
  problem: string;
  solution: string;
  impact: string;
  extra: {
    type: string;
    value: string;
  }
};

export type Metric = {
  title: string;
  details: string;
  value: string;
  subValue?: string;
};

export type Tradeoff = {
  title: string;
  pitfall: string;
  mitigation: string;
};

export type ProjectDetails = {
  logo?: string;
  subtitle: string;
  challenge: string;
  briefDescription: string;
  summary: string;
  skillsDemonstrated: string[];
  toolsUsed: string[];
  accordion: AccordionItemData[];
  discoveries: {
    title: string;
    points: {
      title: string;
      description: string;
    }[];
  }[];
  recommendations: Recommendation[];
  metrics: {
    primary: Metric[];
    secondary: Metric[];
  };
  tradeoffs: Tradeoff[];
  ctaUrl: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string[];
  skills?: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  description: string;
  url: string;
};

export type Certification = {
  name: string;
  issuer: string;
  url: string;
  period?: string;
  description?: string;
  topics?: string[];
  programmingLanguages?: string[];
  visualizationTools?: string[];
};

export type ResearchPublication = {
  title: string;
  journal: string;
  description: string;
  citation: string;
  url: string;
  peerReviewed: boolean;
};

export type Skill = {
  name: string;
  icon: LucideIcon;
};

    