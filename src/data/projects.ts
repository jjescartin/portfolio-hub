// data/projects.ts
// Array order = display order (best / newest first).
// Adding a project is a data-only edit: append it to the right list.

export type PersonalProject = {
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  caseStudyUrl: string;
  demoUrl: string;
  githubUrl: string;
  screenshot?: string; // one composite device mockup in /public
};

// Professional work: no screenshots or links.
export type CompanyProject = {
  title: string; // project name, e.g. "GamesMatrix"
  type: string; // what kind of product, e.g. "Online Gaming Hub"
  company: string; // who I built it with/for, shown next to the type
  description: string;
  responsibilities: string[]; // full list; the panel previews the first few, the modal shows all
  stack: string[];
};

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    title: "ESCend",
    subtitle: "Kanban Application",
    description:
      "A task management application built with Laravel, React, and TypeScript.",
    stack: ["Laravel", "React", "TypeScript", "SQLite", "Tailwind CSS"],
    caseStudyUrl: "https://github.com/jjescartin/ESCend/blob/main/CASE_STUDY.md",
    demoUrl: "https://escend.onrender.com/",
    githubUrl: "https://github.com/jjescartin/ESCend",
    screenshot: "/ESC.jpg",
  },
];

// Newest first. Source: the owner's project details notes.
export const COMPANY_PROJECTS: CompanyProject[] = [
  {
    // Jun 2026 – Present
    title: "Social Media Mobile Application",
    type: "Cross-Platform Social Networking App",
    company: "Independent Software Consultant",
    description:
      "A social networking app that helps adults build new friendships and stay connected, with iOS and Android apps, a Supabase backend and an internal web admin portal.",
    responsibilities: [
      "End-to-end paid feature: backend, mobile and admin portal",
      "React Native and Expo mobile app development",
      "Auth, JWT validation, RLS and role-based access",
      "Supabase Edge Functions and PostgreSQL RPCs",
      "Database migrations and query optimization",
      "Test-first unit, database and E2E testing",
      "AI-assisted and manual code reviews",
      "Spec-driven delivery with OpenSpec and Claude Code",
      "Mobile onboarding and UI improvements",
      "UX recommendations and interaction flow refinement",
    ],
    stack: [
      "React Native", "Expo", "TypeScript", "React", "Vite", "Supabase", "PostgreSQL", "Deno",
      "Zustand", "Tailwind CSS", "Jest", "pgTAP", "Maestro", "Playwright", "Docker",
    ],
  },
  {
    // Jul 2024 – Sep 2025
    title: "GamesMatrix",
    type: "Online Gaming Hub",
    company: "8Bacus",
    description:
      "An online gaming platform that gives users access to third-party providers' games through provider authentication and API token exchange, plus an admin dashboard for users, games and transactions.",
    responsibilities: [
      "Tech stack and architecture decisions",
      "Game provider API integration and token exchange",
      "Technical direction for the team",
      "Staging-to-production releases",
      "UI/UX direction for the platform",
      "REST API design in PHP and Laravel",
      "Player-facing platform in React, TypeScript and Inertia.js",
      "Admin dashboard and data monitoring",
      "User and game management",
      "User transaction monitoring",
      "MySQL management and CTE-based query optimization",
    ],
    stack: ["React.js", "TypeScript", "Inertia.js", "PHP", "Laravel", "MySQL", "REST APIs"],
  },
  {
    // Apr 2021 – Jun 2022
    title: "Electronic Medical Record (EMR) Systems",
    type: "Healthcare Information System",
    company: "National Center for Mental Health",
    description:
      "Three EMR applications built from scratch for the Outpatient, Inpatient and Emergency departments, developed by a three-developer Agile team.",
    responsibilities: [
      "Requirements gathering for hospital workflows",
      "Dynamic clinical forms and workflows",
      "PHP and CodeIgniter MVC backend",
      "MySQL database integration",
      "Docker-based development environment",
      "Manual functional testing and QA",
      "Stakeholder demos and feedback",
      "Peer code reviews and validation",
      "Agile sprint planning",
    ],
    stack: ["PHP", "CodeIgniter", "MySQL", "Docker", "MVC Architecture"],
  },
  {
    // Dec 2018 – May 2019
    title: "TindaPOS",
    type: "Android Point-of-Sale Application",
    company: "Abztrak Inc.",
    description:
      "An Android adaptation of an existing POS system for tablets and POS terminals, covering sales, inventory and receipt printing, with local data in Room Database.",
    responsibilities: [
      "POS system adaptation for Android",
      "Java Android app development",
      "Point-of-sale transactions",
      "Inventory management",
      "Receipt printing",
      "Room Database entities and DAOs",
      "SQLite local data access and queries",
      "UI enhancements and new features",
      "Device testing across Android 4.4–7.1",
    ],
    stack: ["Java", "Android SDK", "Android Studio", "Room Database", "SQLite"],
  },
];
