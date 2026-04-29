export type SocialLink = {
  label: "Email" | "LinkedIn" | "GitHub";
  href: string;
  external: boolean;
};

export type CareerMetric = {
  value: string;
  label: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Profile = {
  language: "en";
  name: string;
  location: string;
  availability: string;
  headline: string;
  summary: string;
  industries: string[];
  metrics: CareerMetric[];
  skillGroups: SkillGroup[];
};

export type PortfolioCase = {
  slug: string;
  company: string;
  project: string;
  role: string;
  industry: string;
  period: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  url?: string;
  accessLabel?: string;
};

export type RecommendationState = {
  status: "coming-soon";
  title: string;
  description: string;
  items: [];
};
