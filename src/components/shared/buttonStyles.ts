import { twMerge } from "tailwind-merge";

export type ButtonVariant = "primary" | "secondary";

const variants: Record<ButtonVariant, string> = {
  primary:
    "gradient-accent-strong text-white shadow-sm shadow-accent-950/10 hover:brightness-105 hover:shadow-md dark:shadow-black/30",
  secondary:
    "border border-base-400 bg-base-50/80 text-base-700 hover:border-accent-500 hover:bg-accent-100 hover:text-accent-800 dark:border-base-800 dark:bg-base-900 dark:text-base-300 dark:hover:border-accent-500 dark:hover:bg-accent-900 dark:hover:text-accent-200",
};

interface ButtonClassNameOptions {
  variant?: ButtonVariant;
  hasText?: boolean;
  className?: string;
}

export function buttonClassName({
  variant = "primary",
  hasText = true,
  className = "",
}: ButtonClassNameOptions) {
  return twMerge(
    `paragraph-3 focus-visible:outline-accent-600 font-medium cursor-pointer inline-flex h-10 shrink-0 items-center justify-center gap-icon-text whitespace-nowrap rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] sm:h-11 dark:focus-visible:outline-accent-400 ${
      variants[variant]
    } ${hasText ? "px-button-x" : "aspect-square"}`,
    className,
  );
}
