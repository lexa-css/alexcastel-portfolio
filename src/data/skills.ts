
export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: readonly string[];
}

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description:
      "Building modular, maintainable applications.",
    skills: [
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Hooks",
      "Reusable Components",
      "Vite",
      "Angular",
    ],
  },
  {
    id: "backend",
    title: "Data & Backend",
    description:
      "Connecting interfaces with data and application logic.",
    skills: [
      "REST APIs",
      "Fetch / Axios",
      "Firebase",
      "Firestore CRUD",
      "SQL",
      "MySQL",
      "PHP",
    ],
  },
  {
    id: "design",
    title: "Design & Experience",
    description:
      "Translating ideas into intuitive digital interfaces.",
    skills: [
      "Design Systems",
      "Responsive Design",
      "Web Accessibility",
      "Modern CSS",
      "CSS Grid",
      "Flexbox",
      "Figma",
    ],
  },
  {
    id: "workflow",
    title: "Development Workflow",
    description:
      "Building, debugging, refining, and deploying.",
    skills: [
      "Git",
      "GitHub",
      "npm",
      "VS Code",
      "Chrome DevTools",
      "Vercel",
      "SEO",
    ],
  },
];

export const currentExplorations = [
  "Python",
  "FastAPI",
  "Flask",
  "Backend Patterns",
  "Full-stack Architecture",
] as const;
