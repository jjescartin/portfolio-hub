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
      "React Native and Expo mobile application development",
      "TypeScript-based feature implementation",
      "Supabase Edge Function and PostgreSQL RPC development",
      "End-to-end paid feature implementation across backend, mobile, and admin portal",
      "PostgreSQL database migrations and query optimization",
      "Supabase Auth, JWT validation, RLS, and role-based access controls",
      "Mobile onboarding, UI improvements, and bug fixes",
      "Unit, database, and end-to-end testing",
      "AI-native Spec-Driven Development using OpenSpec and Claude Code",
      "Test-Driven Development (TDD)",
      "UI/UX design recommendations and interaction flow refinement",
      "Local development environment setup using Docker, WSL2, and Supabase",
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
      "React.js and TypeScript frontend development",
      "Laravel backend API development",
      "Third-party game provider API integration and token exchange",
      "User-facing gaming platform development",
      "Administrative dashboard development",
      "User management CRUD operations",
      "Game management CRUD operations",
      "User transaction monitoring",
      "MySQL database management and query optimization",
      "SQL Common Table Expressions (CTEs) for complex data retrieval",
      "Admin-side data management and monitoring",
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
      "PHP and CodeIgniter application development",
      "MVC-based backend development",
      "MySQL database integration",
      "Dynamic form development and workflow implementation",
      "Docker-based development environment",
      "Manual functional testing and quality assurance",
      "Hospital workflow requirements gathering and feature implementation",
      "Application demonstrations and stakeholder feedback",
      "Agile sprint planning and development",
      "Peer code reviews and implementation validation",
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
      "Java-based Android application development",
      "Existing POS functionality adaptation for Android",
      "Point-of-Sale transaction implementation",
      "Inventory management functionality",
      "Receipt printing functionality",
      "Room Database entity and DAO implementation",
      "SQLite local data access and query implementation",
      "UI enhancements and feature development",
      "Bug diagnosis and resolution",
      "Physical Android device testing",
      "Android 4.4–7.1 compatibility testing",
    ],
    stack: ["Java", "Android SDK", "Android Studio", "Room Database", "SQLite"],
  },
];
