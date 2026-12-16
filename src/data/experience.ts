export type ExperienceProject = {
  name: string;
  summary: string;
  dates: string;
  team?: string;
  stack: string[];
  responsibilities: string[];
};

export type ExperienceItem = {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  kind: "work" | "education";
  projects: ExperienceProject[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "navitech",
    period: "May 2025 – September 2026",
    role: "Front-End Developer",
    company: "NAVITECH AI",
    location: "Ho Chi Minh City",
    kind: "work",
    projects: [
      {
        name: "FxNexus",
        summary: "Forex and crypto trading platform",
        dates: "February 2026 – August 2026",
        team: "Team of 10",
        stack: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Ant Design",
          "TanStack Query",
          "GSAP",
          "i18next",
          "Sass",
        ],
        responsibilities: [
          "Built real-time market dashboards, a copy-trading marketplace, and a seller dashboard.",
          "Built reusable UI such as metric cards, data tables, and responsive grids used across features.",
          "Added English, Vietnamese, and Japanese with i18next.",
          "Fixed UI bugs tracked in Jira during Agile sprints.",
        ],
      },
      {
        name: "Nexa Exchange",
        summary: "Stock trading platform",
        dates: "September 2025 – February 2026",
        team: "Team of 10",
        stack: ["React", "TypeScript", "Ant Design", "Tailwind CSS", "REST API"],
        responsibilities: [
          "Built market data, portfolio, and transaction screens from API integration through the interface.",
          "Built a reusable form-validation layer for order entry, KYC, and withdrawal, with real-time error feedback.",
          "Standardized data-fetching patterns to avoid repeating the same network requests.",
        ],
      },
      {
        name: "Navitech Corporate Site",
        summary: "Company marketing site",
        dates: "June 2025 – September 2025",
        team: "Team of 8",
        stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "ESLint"],
        responsibilities: [
          "Built a multilingual marketing site with Next.js and TypeScript.",
          "Added GSAP scroll-triggered animation on the landing page.",
        ],
      },
    ],
  },
  {
    id: "fpt-software",
    period: "December 2024 – March 2025",
    role: "Intern Front-End Developer",
    company: "FPT Software",
    location: "Ho Chi Minh City",
    kind: "work",
    projects: [
      {
        name: "Smart Business Rule",
        summary: "Insurance decision automation",
        dates: "December 2024 – March 2025",
        team: "Team of 14",
        stack: ["React", "TypeScript", "Ant Design", "REST API"],
        responsibilities: [
          "Built frontend features for rule-management screens backed by REST APIs.",
          "Took part in daily stand-ups, sprint reviews, and pair programming.",
        ],
      },
    ],
  },
  {
    id: "fpt-education",
    period: "August 2022 – April 2025",
    role: "Associate's Degree, Software Development",
    company: "FPT Education",
    location: "Ho Chi Minh City",
    kind: "education",
    projects: [
      {
        name: "GPA 3.15 / 4.0",
        summary: "Software Development",
        dates: "August 2022 – April 2025",
        stack: [],
        responsibilities: [
          "Completed an Associate's Degree in Software Development with a GPA of 3.15 / 4.0.",
          "Coursework included data structures, algorithms, software engineering, web development, and databases.",
        ],
      },
    ],
  },
];
