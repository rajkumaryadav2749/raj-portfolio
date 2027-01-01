export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail' | 'globe';
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export type SkillLevel = 'EXPERT' | 'PRODUCTION' | 'INTERMEDIATE';

export type SkillAccent = 'ink' | 'blue' | 'cyan' | 'indigo' | 'violet' | 'emerald' | 'amber';

export interface SkillIndexItem {
  name: string;
  category: string;
  level: SkillLevel;
  percent: number;
  accent: SkillAccent;
  monogram: string;
  span?: 'tall' | 'wide' | 'normal';
}

export interface ResumeExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ResumeSkillRow {
  label: string;
  values: string;
}

export interface ResumeData {
  headline: string;
  summary: string;
  verifiedLabel: string;
  roleBadge: string;
  websiteLabel: string;
  coreSkills: ResumeSkillRow[];
  experience: ResumeExperienceItem[];
  education: {
    degree: string;
    institution: string;
    period: string;
  }[];
}

export type ProjectCategory =
  | 'all'
  | 'ecommerce'
  | 'ai-web'
  | 'mobile'
  | 'branding';

export interface ProjectStat {
  value: string;
  label: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  metricBadge: string;
  image?: string;
  layoutSpan?: 'wide' | 'narrow';
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  year?: string;
}

export interface MarqueeConfig {
  prefix: string;
  accent: string;
  suffix: string;
}

export interface PortfolioData {
  name: string;
  brandFirst: string;
  brandLast: string;
  role: string;
  location: string;
  availability: string;
  marquee: MarqueeConfig;
  heroSummaryLead: string;
  heroSummaryHighlight: string;
  heroSummaryRest: string;
  skillsHeadlineLeft: string[];
  skillsHeadlineRight: string[];
  skillsCaption: string;
  projectsHeadline: string[];
  projectsIntro: string;
  about: string[];
  highlights: { label: string; value: string }[];
  projectStats: ProjectStat[];
  skillStats: ProjectStat[];
  skillTicker: string[];
  skillIndex: SkillIndexItem[];
  skills: SkillGroup[];
  resume: ResumeData;
  projects: ProjectItem[];
  email: string;
  phone: string;
  timezone: string;
  locationLabel: string;
  statusLabel: string;
  resumeUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  copyrightYear: number;
  socials: SocialLink[];
}
