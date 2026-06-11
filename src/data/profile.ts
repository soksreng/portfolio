import type { Profile, Stat, SkillGroup, EducationItem } from "../types/portfolio";

export const profile: Profile = {
  name: "Sok Sreng Chan",
  title: "Software Engineer & Technical Assistant",
  tagline: "I build full-stack products and AI-powered automation.",
  location: "Massachusetts",
  email: "csoksreng@gmail.com",
  github: "https://github.com/soksreng",
  linkedin: "https://www.linkedin.com/in/sok-sreng-chan-7766bb23a/",
  summary:
    "Computer Science grad who likes shipping end-to-end: mobile fintech apps, backend APIs, and AI pipelines that turn manual work into automated workflows. Currently at Brooks Law, where I run IT operations for ~90 users and build internal tools — including a Python pipeline that turns legal news into multilingual avatar videos.",
};

export const stats: Stat[] = [
  { value: "90+", label: "users supported in IT ops" },
  { value: "100+", label: "schools served by APIs I built" },
  { value: "6+", label: "projects shipped end-to-end" },
  { value: "3.58", label: "GPA — B.S. Computer Science" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "code",
    skills: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks",
    icon: "layers",
    skills: ["React", "React Native", "Next.js", "Express", "Tailwind CSS", "FastAPI"],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["MySQL", "MongoDB", "Supabase", "Firebase", "SQLite"],
  },
  {
    title: "AI & Automation",
    icon: "sparkles",
    skills: [
      "LLM API integration",
      "Prompt engineering",
      "AI workflow automation",
      "Make.com",
      "Google Apps Script",
    ],
  },
  {
    title: "IT & Support",
    icon: "lifebuoy",
    skills: [
      "Technical troubleshooting",
      "End-user support",
      "Access control & auth",
      "System setup & config",
      "Ticket-based issue tracking",
    ],
  },
  {
    title: "Platforms",
    icon: "briefcase",
    skills: ["Google Workspace", "HubSpot", "Microsoft 365", "Slack", "Filevine", "3CX"],
  },
  {
    title: "DevOps & Tools",
    icon: "wrench",
    skills: ["Git & GitHub", "Docker", "Postman", "VS Code"],
  },
];

export const education: EducationItem[] = [
  {
    school: "Fort Hays State University",
    location: "Hays, Kansas",
    degree: "B.S. in Computer Science",
    date: "Dec 2025",
    gpa: "3.58",
    coursework: [
      "Software Engineering",
      "Cloud Computing",
      "Computer Networks",
      "Database Systems",
    ],
  },
];
