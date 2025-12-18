export type Profile = {
  name: string;
  title: string;
  location: string;
  email: string;
  phone?: string;
  github?: string;
  linkedin?: string;
  summary: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  location?: string;
  date: string;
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
  repoUrl?: string;
  liveUrl?: string;
  media?: ProjectMedia[];
  sections?: Array<{ title: string; body: string[] }>;
};
