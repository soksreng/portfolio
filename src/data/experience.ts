import type { ExperienceItem } from "../types/portfolio";

export const experience: ExperienceItem[] = [
  {
    role: "Technical Assistant",
    company: "Brooks Law",
    location: "Massachusetts",
    date: "Feb 2026 – Present",
    current: true,
    points: [
      "Administer IT operations and technical troubleshooting for ~90 users across Google Workspace, HubSpot, Filevine, Slack, 3CX, and Zoom — managing the full user lifecycle, access provisioning, platform integrations, and cross-platform automation.",
      "Built an automated content pipeline in Python (FastAPI, APScheduler, SQLite) that scrapes legal news, generates multilingual scripts via the Gemini/Claude APIs, and routes them to Slack for approval before producing avatar videos with HeyGen and ElevenLabs.",
      "Designed and built an internal web application that streamlines the firm's case and operational workflows, reducing manual steps and centralizing day-to-day tasks for staff.",
    ],
    tags: ["Python", "FastAPI", "LLM APIs", "Slack", "IT Operations", "Automation"],
  },
  {
    role: "Software Engineering Intern",
    company: "FUSEGAP",
    location: "Singapore",
    date: "Apr 2025 – Aug 2025",
    points: [
      "Developed and maintained a PHP-based system that parses Gmail emails and automatically extracts booking details, reducing manual work and improving efficiency.",
      "Built and supported backend APIs and database structures powering real-time scheduling across 100+ schools.",
      "Assisted with system documentation and testing to ensure reliable ongoing support and maintenance.",
    ],
    tags: ["PHP", "MySQL", "REST APIs", "Gmail API", "Documentation"],
  },
];
