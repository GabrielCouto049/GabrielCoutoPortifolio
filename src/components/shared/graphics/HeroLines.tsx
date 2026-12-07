import { twMerge } from "tailwind-merge";

interface HeroLinesProps {
  className?: string;
}

export default function HeroLines({ className = "" }: HeroLinesProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 520"
      fill="none"
      className={twMerge("pointer-events-none", className)}
    >
      <g stroke="currentColor" strokeWidth={1}>
        <circle cx="430" cy="150" r="130" opacity="0.35" />
        <circle cx="430" cy="150" r="200" opacity="0.22" />
        <circle cx="430" cy="150" r="270" opacity="0.12" />
        <path d="M40 500 430 150" opacity="0.12" />
      </g>
      <g fill="currentColor">
        <circle cx="300" cy="150" r="3" opacity="0.5" />
        <circle cx="430" cy="420" r="3" opacity="0.4" />
        <circle cx="168" cy="332" r="2.5" opacity="0.35" />
      </g>
    </svg>
  );
}
