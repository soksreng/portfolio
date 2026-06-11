export type Profile = {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone?: string;
  github?: string;
  linkedin?: string;
  summary: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type SkillGroup = {
  title: string;
  icon: "code" | "layers" | "database" | "sparkles" | "lifebuoy" | "briefcase" | "wrench";
  skills: string[];
};

export type EducationItem = {
  school: string;
  location: string;
  degree: string;
  date: string;
  gpa?: string;
  coursework: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  location?: string;
  date: string;
  current?: boolean;
  points: string[];
  tags?: string[];
};

export type ProjectMedia = {
  src: string; // can be /images/... or full https url
  alt: string;
};

export type ProjectItem = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights?: string[];
  role?: string;
  timeline?: string;
  featured?: boolean;
  note?: string;
  repoUrl?: string;
  liveUrl?: string;
  media?: ProjectMedia[];
  sections?: Array<{ title: string; body: string[] }>;
};
