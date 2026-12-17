import { type LucideIcon } from "lucide-react";

import html5 from "../assets/icons/html5.svg";
import css3 from "../assets/icons/css.svg";
import js from "../assets/icons/javascript.svg";
import react from "../assets/icons/react.svg";
import tailwindcss from "../assets/icons/tailwind.svg";
import ts from "../assets/icons/typescript.svg";
import next from "../assets/icons/nextdotjs.svg";

import vsCode from "../assets/icons/visual-studio-code.svg";
import figma from "../assets/icons/figma.svg";
import claude from "../assets/icons/claude.svg";
import git from "../assets/icons/git.svg";
import gitHub from "../assets/icons/github.svg";
import sonar from "../assets/icons/sonarqube-server.svg";
import postMan from "../assets/icons/postman.svg";

import reactRouter from "../assets/icons/react-router.svg";
import tanstackQuery from "../assets/icons/tanstack.svg";
import zustand from "../assets/icons/zustand.svg";
import vitest from "../assets/icons/vitest.svg";
import testingLibrary from "../assets/icons/testing-library.svg";
import zod from "../assets/icons/zod.svg";
import hookForm from "../assets/icons/react-hook-form.svg";
import supabase from "../assets/icons/supabase.svg";
import framer from "../assets/icons/framer.svg";
import sanity from "../assets/icons/sanity.svg";
import i18n from "../assets/icons/i18next.svg";
import playWright from "../assets/icons/playwright.svg";

import nodeJs from "../assets/icons/nodejs.svg";
import expressJs from "../assets/icons/express.svg";
import postgrees from "../assets/icons/postgresql.svg";

type Tab = "frontEnd" | "tools" | "libraries" | "backEnd" | "uiUx";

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
      { name: "Next.js", icon: next },
    ],
  },
  {
    title: "Back-End",
    tab: "backEnd",
    skills: [
      { name: "Node.js", icon: nodeJs },
      { name: "Express", icon: expressJs },
      { name: "PostgreSQL", icon: postgrees },
    ],
  },
  {
    title: "Ferramentas",
    tab: "tools",
    skills: [
      { name: "Git", icon: git },
      { name: "GitHub", icon: gitHub },
      { name: "Figma", icon: figma },
      { name: "VS Code", icon: vsCode },
      { name: "Claude Code", icon: claude },
      { name: "SonarQube", icon: sonar },
      { name: "Postman", icon: postMan },
    ],
  },
  {
    title: "Bibliotecas e tecnologias",
    tab: "libraries",
    skills: [
      { name: "React Router", icon: reactRouter },
      { name: "TanStack Query", icon: tanstackQuery },
      { name: "Zustand", icon: zustand },
      { name: "Vitest", icon: vitest },
      { name: "React Testing Library", icon: testingLibrary },
      { name: "Zod", icon: zod },
      { name: "React Hook Form", icon: hookForm },
      { name: "Supabase", icon: supabase },
      { name: "Framer Motion", icon: framer },
      { name: "Sanity CMS", icon: sanity },
      { name: "i18next", icon: i18n },
      { name: "Playwright", icon: playWright },
    ],
  },
];

export { SKILLSETS, type Tab, type Skill, type SkillSet };
