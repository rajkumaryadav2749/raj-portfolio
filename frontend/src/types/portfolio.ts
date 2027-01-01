export interface NavItem {
  label: string;
  href: string;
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

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface PortfolioData {
  name: string;
  brandMark: string;
  role: string;
  location: string;
  availability: string;
  headline: string;
  subheadline: string;
  about: string[];
  highlights: { label: string; value: string }[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  email: string;
  socials: SocialLink[];
}
