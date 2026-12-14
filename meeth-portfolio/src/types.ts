export type SectionId =
  | 'intro'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'opensource'
  | 'publications'
  | 'contact'
  | 'blogs';

export interface Track {
  id: SectionId;
  number: string;
  catalogNumber: string;    // e.g. "MR-001"
  title: string;
  duration: string;         // e.g. "1:12"
  shortcut: string;
  accentColor: string;      // per-section CSS hex
  drumKey: string;          // kept for compat, unused
}

export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  city: string;
  period: string;
  startMonth: number;
  durationMonths: number;
  tags: string[];
  bullets: string[];
  type: 'job' | 'opensource';
  venue?: string;           // "stage" description for tour dates
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  catalogNumber: string;    // e.g. "MR-003"
  tags: string[];
  description: string;      // first-person, plain copy
  highlights: string[];
  links: { label: string; url: string }[];
  isGraceNote?: boolean;
  year: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  channel: number;
  skills: string[];
  relatedProjectIds: string[];
  color: string;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  year: string;
  rank: string;
  rankShort: string;        // "1st" "2nd"
  teams: string;            // "300+" teams
  detail: string;
  isGold: boolean;
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: string;
  description: string;
  link?: string;
}

/** Blog links can start as URL-only entries and gain metadata over time. */
export interface BlogEntry {
  url: string;
  title?: string;
  date?: string;
  excerpt?: string;
}

export interface PersonInfo {
  name: string;
  handle: string;
  tagline: string;
  degree: string;
  college: string;
  cgpa: string;
  minor: string;
  years: string;
  targeting: string;
  interests: string[];
  email: string;
  github: string;
  linkedin: string;
  leetcode: string;
  leetcodeRating: number;
}
