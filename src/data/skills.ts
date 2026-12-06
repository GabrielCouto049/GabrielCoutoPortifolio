import {
  Palette,
  FileCode2,
  GitBranch,
  Smartphone,
  Monitor,
  Database,
  Terminal,
  Boxes,
  Globe,
  Zap,
  type LucideIcon,
} from "lucide-react";

import html5 from "../assets/icons/html5.svg"
import css3 from "../assets/icons/css.svg"
import js from "../assets/icons/js.svg"
import react from "../assets/icons/react.svg"
import tailwindcss from "../assets/icons/tailwind.svg"
import ts from "../assets/icons/typescript.svg"

type Tab = "frontEnd" | "tools" | "libraries" | "uiUx";

interface Skill {
  name: string;
  icon: LucideIcon | string | null;
}

interface SkillSet {
  title: string;
  tab: Tab;
  skills: Skill[];
}

const SKILLSETS: SkillSet[] = [
  {
    title: "Front-End",
    tab: "frontEnd",
    skills: [
      { name: "HTML5", icon: html5 },
      { name: "CSS3", icon: css3 },
      { name: "JavaScript", icon: js },
      { name: "TypeScript", icon: ts },
      { name: "React", icon: react },
      { name: "Tailwind CSS", icon: tailwindcss },
      { name: "Next.js", icon: Globe },
      { name: "Vite", icon: Zap },
    ],
  },
  {
    title: "Ferramentas",
    tab: "tools",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: null },
      { name: "Figma", icon: null },
      { name: "VS Code", icon: Monitor },
      { name: "Claude Code", icon: Terminal },
      { name: "SonarQuobe", icon: Terminal },
    ],
  },
  {
    title: "Bibliotecas",
    tab: "libraries",
    skills: [
      { name: "React Router", icon: Globe },
      { name: "TanStack Query", icon: Database },
      { name: "Zustand", icon: Boxes },
      { name: "Vitest", icon: Database },
      { name: "React Testing Library", icon: Database },
      { name: "Zod", icon: FileCode2 },
      { name: "React Hook Form", icon: FileCode2 },
      { name: "Supabase", icon: FileCode2 },
      { name: "Framer Motion", icon: FileCode2 },
      { name: "Sanity CMS", icon: FileCode2 },
    ],
  },
  {
    title: "UI/UX Design",
    tab: "uiUx",
    skills: [
      { name: "Responsive Design", icon: Smartphone },
      { name: "UI Design", icon: Palette },
      { name: "Accessibility", icon: Globe },
      { name: "Prototyping", icon: null },
    ],
  },
];

export { SKILLSETS, type Tab, type Skill, type SkillSet };
