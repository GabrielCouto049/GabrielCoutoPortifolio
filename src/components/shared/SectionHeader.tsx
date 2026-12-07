import { twMerge } from "tailwind-merge";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  index?: string;
  id?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  index,
  id,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={twMerge("max-w-2xl", className)}>
      <p className="subheading mb-1 flex items-center gap-icon-text">
        {index && (
          <>
            <span className="section-index" aria-hidden="true">
              {index}
            </span>
            <span className="eyebrow-rule" aria-hidden="true" />
          </>
        )}
        <span className="brand-dot" aria-hidden="true" />
        <span className="text-gradient-accent-strong">{eyebrow}</span>
      </p>
      <h2 className="heading-2 text-base-950 dark:text-base-200" id={id}>
        {title}
      </h2>
    </header>
  );
}
