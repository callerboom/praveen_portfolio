export type HatId = 'red' | 'blue' | 'grey' | 'white';

export interface HatProfile {
  id: HatId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  accentGlow: string;
  accentInk: string;
  badgeText: string;
  keywords: string[];
  focusAreas: string[];
}

export interface GitHubRepoRaw {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  topics?: string[];
  updated_at: string;
  created_at: string;
  default_branch?: string;
}

export interface PortfolioRepo extends GitHubRepoRaw {
  displayName: string;
  resolvedDescription: string;
  hats: HatId[];
  highlights?: string[];
  isAutoDescription: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expires?: string;
  credentialId?: string;
  verifyUrl?: string;
  imagePath: string;
  kind: 'certificate' | 'badge';
  hats: HatId[];
  summary: string;
  accentTone: string;
}

export interface HackathonAward {
  id: string;
  title: string;
  organizer: string;
  date: string;
  badge: string;
  eventType: string;
  description: string;
  team?: string;
  problemStatement?: string;
  credentialId?: string;
  verifyUrl?: string;
  hats: HatId[];
  galleryImages?: Array<{
    src: string;
    caption: string;
    alt: string;
  }>;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  via: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  certificateImage?: string;
  description: string;
  hats: HatId[];
}

export interface SkillItem {
  name: string;
  category: string;
  level: number; // Self-assessed familiarity for visual meter (0-100)
  hat: HatId;
  note: string;
}
