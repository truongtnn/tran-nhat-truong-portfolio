export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Development",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "i18next"],
  },
  {
    title: "State Management",
    items: ["TanStack Query", "Zustand"],
  },
  {
    title: "API Integration",
    items: ["REST API", "WebSocket", "Axios"],
  },
  {
    title: "Styling and UI",
    items: ["Tailwind CSS", "Ant Design", "Sass", "GSAP", "Framer Motion"],
  },
  {
    title: "Development Tools",
    items: ["Git", "GitHub", "Postman", "Figma", "Jira", "ESLint", "VS Code"],
  },
];
