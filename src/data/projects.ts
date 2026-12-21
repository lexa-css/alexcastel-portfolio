

import pharmacyDesktop from "../assets/projects/pharmacy-desktop.webp";

export type ProjectStatus =
  | "live"
  | "in-development"
  | "archived";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  year: string;
  tags: string[];

  category: string;
  status: ProjectStatus;
  featured: boolean;

  link?: string;
  image?: ProjectImage;
}

export const projects: Project[] = [

{
  id: "third-avenue-pharmacy",
  title: "Third Avenue Pharmacy",
  category: "Healthcare",
  year: "2026",
  role: "Frontend Developer / Web Designer",
  description:
    "A responsive digital experience for an independent pharmacy, focused on patient trust, accessibility and local search visibility.",
  tags: [
    "React",
    "TypeScript",
    "Vite",
    "Responsive Design",
    "SEO",
    "Vercel",
  ],
  status: "live",
  featured: true,
  link: "https://thirdavenuepharmacy.com",
  
image: {
  src: pharmacyDesktop,
  alt: "Third Avenue Pharmacy homepage with a dark interface and patient contact panel.",
  width: 2880,
  height: 1970,
},
},


  {
    id: "sunset-cult",
    title: "Sunset Cult",
    category: "Creative Project",
    year: "2026",
    role: "Web Development",
    description:
      "An upcoming digital experience currently in development.",
    tags: [],
    status: "in-development",
    featured: true,
  },

  {
    id: "drone-sar-alliance",
    title: "Drone SAR Alliance",
    category: "Search & Rescue",
    year: "2026",
    role: "Web Development",
    description:
      "An upcoming website for a drone search-and-rescue organization.",
    tags: [],
    status: "in-development",
    featured: true,
  },

  {
    id: "sunset-archive",
    title: "Sunset Cult Fashion Archive",
    category: "Fashion Technology",
    year: "2024",
    role: "React / Firebase / UI Design",
    description:
      "A digital archive system for cataloging garments, fabrics and looks with searchable filters.",
    tags: ["React", "Firebase", "CRUD"],
    status: "archived",
    featured: false,
  },

  {
    id: "sunset-blog",
    title: "Sunset Cult Travel & Studio Blog",
    category: "Editorial",
    year: "2024",
    role: "WordPress / Custom Theme",
    description:
      "A custom blog documenting travel stories and creative studio processes.",
    tags: ["WordPress", "Editorial"],
    status: "archived",
    featured: false,
  },

  {
    id: "natural-care-book",
    title: "Natural-Care Recipe Book",
    category: "Web Application",
    year: "2023",
    role: "Angular / CRUD",
    description:
      "A recipe manager for natural-care formulas and ingredients.",
    tags: ["Angular", "CRUD"],
    status: "archived",
    featured: false,
  },
];
