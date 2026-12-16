export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  kind: "company" | "personal";
  category: string;
  organization: string;
  period: string;
  description: string;
  responsibilities: string[];
  stack: string[];
  image?: ProjectImage;
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    name: "FxNexus",
    kind: "company",
    category: "Company project",
    organization: "NAVITECH AI",
    period: "February 2026 – August 2026",
    description:
      "Forex and crypto trading platform with market dashboards, a copy-trading marketplace, and a seller dashboard.",
    responsibilities: [
      "Built market dashboards, copy-trading screens, and a seller dashboard.",
      "Built reusable interface pieces such as metric cards, data tables, and responsive grids.",
      "Added English, Vietnamese, and Japanese with i18next.",
      "Fixed interface bugs tracked in Jira during Agile sprints on a team of 10.",
    ],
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
  },
  {
    name: "Nexa Exchange",
    kind: "company",
    category: "Company project",
    organization: "NAVITECH AI",
    period: "September 2025 – February 2026",
    description:
      "Stock trading platform with market data, a portfolio overview, and transaction workflows.",
    responsibilities: [
      "Built market, portfolio, and transaction screens and connected them to REST APIs.",
      "Built a shared form-validation layer for order entry, KYC, and withdrawal, with immediate error feedback.",
      "Standardized data-fetching so screens were less likely to request the same data more than once.",
    ],
    stack: ["React", "TypeScript", "Ant Design", "Tailwind CSS", "REST API"],
  },
  {
    name: "Navitech Corporate Site",
    kind: "company",
    category: "Company project",
    organization: "NAVITECH AI",
    period: "June 2025 – September 2025",
    description: "Multilingual marketing site for NAVITECH AI.",
    responsibilities: [
      "Built the marketing site with Next.js, TypeScript, and Tailwind CSS.",
      "Added scroll-triggered animation on the landing page with GSAP.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "ESLint"],
  },
  {
    name: "Smart Business Rule",
    kind: "company",
    category: "Company project",
    organization: "FPT Software",
    period: "December 2024 – March 2025",
    description:
      "Insurance decision-automation product. I contributed frontend features during an internship.",
    responsibilities: [
      "Built rule-management screens in React and TypeScript from REST APIs.",
      "Joined stand-ups, sprint reviews, and pair programming on a team of 14.",
    ],
    stack: ["React", "TypeScript", "Ant Design", "REST API"],
  },
  {
    name: "Portfolio Website",
    kind: "personal",
    category: "Personal project",
    organization: "Personal",
    period: "",
    description:
      "Personal site presenting frontend experience, projects, and contact details on one page.",
    responsibilities: [
      "Built the page structure, responsive layout, and section navigation.",
      "Wrote the content in clear English for recruiters reviewing frontend work.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];
