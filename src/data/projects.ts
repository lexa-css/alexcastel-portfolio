export interface Project {
  id: string;
  title: string;
  role: string;
  tags: string[];
  description: string;
  year: string;
  link?: string;
}

export const projects: Project[] = [
{
  id: "third-avenue-pharmacy",
  title: "Third Avenue Pharmacy",
  year: "2026",
  role: "Frontend Developer / Web Designer",
  description:
    "Designed and developed a modern business website for an independent pharmacy focused on trust, accessibility, and local SEO. Built with React and Vite, optimized for responsive performance and clear patient-first messaging.",
  tags: [
    "React",
    "Vite",
    "Responsive Design",
    "SEO",
    "UI Design",
    "Vercel"
  ],
  link: "https://thirdavenuepharmacy.com"
},
  {
    id: "sunset-archive",
    title: "Sunset Cult Fashion Archive",
    role: "React · Firebase · UI/UX",
    tags: ["Fashion-Tech", "CRUD App", "Archive"],
    description:
      "A digital archive system for cataloging garments, fabrics, and looks with searchable filters and custom fields for designers.",
    year: "2024",
  },
  {
    id: "sunset-blog",
    title: "Sunset Cult Travel & Studio Blog",
    role: "WordPress · Custom Theme",
    tags: ["Editorial", "WordPress", "Storytelling"],
    description:
      "A custom blog experience to document sunsets, travel stories, and process diaries from the studio.",
    year: "2024",
  },
  {
    id: "natural-care-book",
    title: "Natural-Care Recipe Book",
    role: "Angular · CRUD",
    tags: ["Web App", "Wellness"],
    description:
      "A recipe manager for natural-care formulas and ingredients.",
    year: "2023",
  },
];
