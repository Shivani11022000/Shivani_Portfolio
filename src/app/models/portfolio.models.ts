/** Names of the icons available in IconComponent. */
export type IconName =
  | 'arrow-right' | 'arrow-up' | 'bolt' | 'briefcase' | 'check' | 'chevron-down' | 'close' | 'code' | 'compass' | 'database'
  | 'document' | 'download' | 'github' | 'graph' | 'layers' | 'layout' | 'link' | 'linkedin' | 'mail'
  | 'menu' | 'moon' | 'phone' | 'plant' | 'server' | 'shield' | 'sun' | 'terminal';

export interface NavItem {
  /** Matches a path in app.routes.ts. */
  path: string;
  label: string;
}

/** One layer of the full-stack diagram in the hero. */
export interface StackLayer {
  icon: IconName;
  name: string;
  detail: string;
  /** How this layer talks to the next one. Omitted for the last layer. */
  linkToNext?: string;
}

export interface Profile {
  fullName: string;
  displayName: string;
  initials: string;
  role: string;
  location: string;
  shortIntro: string;
  stackLayers: StackLayer[];
}

export interface AboutContent {
  paragraphs: string[];
  highlights: { icon: IconName; title: string; text: string }[];
}

export interface PrimarySkill {
  name: string;
  icon: IconName;
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  skills: string[];
}

export interface MonthYear {
  label: string;
  /** Machine-readable form for the <time> element, for example '2024-11'. */
  iso: string;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  start: MonthYear;
  /** null means this is the current role. */
  end: MonthYear | null;
  summary: string;
  technologies: string[];
  /** The title is optional: shorter roles use a single untitled group. */
  responsibilities: { title?: string; items: string[] }[];
}

export interface Domain {
  title: string;
  icon: IconName;
  description: string;
  /** Short label that qualifies the level of experience. */
  note?: string;
  topics: string[];
  documentTypes?: string[];
  technologies: string[];
}

export interface ContactConfig {
  linkedin: string;
  /** null until provided. The UI hides anything that is null. */
  email: string | null;
  github: string | null;
  /** File name inside /public, for example 'resume.pdf'. */
  resumeFile: string | null;
  phone: { display: string; href: string } | null;
  showPhone: boolean;
}

export interface ContactMethod {
  label: string;
  /** Text shown on the Contact page. */
  value: string;
  href: string;
  icon: IconName;
  external: boolean;
}
