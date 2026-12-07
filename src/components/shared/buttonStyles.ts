import { twMerge } from "tailwind-merge";

export type ButtonVariant = "primary" | "secondary";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-linear-to-b from-accent-600 to-accent-700 text-white shadow-sm shadow-shade hover:brightness-105 hover:shadow-md",
  secondary:
    "border border-line-strong bg-card/80 text-muted hover:border-brand-focus hover:bg-brand-surface hover:text-brand-hover",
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
    `paragraph-3 focus-visible:outline-brand-icon font-medium cursor-pointer inline-flex h-10 shrink-0 items-center justify-center gap-icon-text whitespace-nowrap rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] sm:h-11 ${
      variants[variant]
    } ${hasText ? "px-button-x" : "aspect-square"}`,
    className,
  );
}
