import { twMerge } from "tailwind-merge";

const cardBase =
  "border-line bg-card rounded-2xl border shadow-sm shadow-shade transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-focus hover:shadow-md";

export function cardClassName(className = "") {
  return twMerge(cardBase, className);
}
